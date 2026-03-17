function generateNewsBiteDraft_(dateString, calendarRow, candidates) {
  var candidate = pickTopCandidate_(candidates, CONFIG.defaults.minSelectionScore);
  if (!candidate) {
    return null;
  }

  markCandidateSelected_(candidate.candidate_id, dateString, 'Selected for AI News Bite');

  var prompt = buildNewsBitePrompt_(dateString, calendarRow, candidate);
  var response = callVertexAiJson_(prompt);

  return makeDraftRecord_(
    dateString,
    calendarRow,
    [candidate.candidate_id],
    response
  );
}

function generateReflectionDraft_(dateString, calendarRow) {
  var candidates = getCandidatesForLookback_(dateString, CONFIG.defaults.lookbackDays).slice(0, 8);
  if (!candidates.length) {
    return null;
  }

  var prompt = buildReflectionPrompt_(dateString, calendarRow, candidates);
  var response = callVertexAiJson_(prompt);

  return makeDraftRecord_(
    dateString,
    calendarRow,
    candidates.map(function(candidate) { return candidate.candidate_id; }),
    response
  );
}

function generateExplainerDraft_(dateString, calendarRow) {
  var contextItems = getCandidatesForLookback_(dateString, CONFIG.defaults.lookbackDays).slice(0, 6);
  var prompt = buildExplainerPrompt_(dateString, calendarRow, contextItems);
  var response = callVertexAiJson_(prompt);

  return makeDraftRecord_(
    dateString,
    calendarRow,
    contextItems.map(function(candidate) { return candidate.candidate_id; }),
    response
  );
}

function generateOptionalDraft_(dateString, calendarRow, candidates) {
  var candidate = pickTopCandidate_(candidates, CONFIG.defaults.optionalPostScore);
  if (!candidate) {
    logInfo_('draft', 'Optional slot skipped due to low score', dateString);
    return null;
  }

  markCandidateSelected_(candidate.candidate_id, dateString, 'Selected for optional post');

  var prompt = buildNewsBitePrompt_(dateString, calendarRow, candidate);
  var response = callVertexAiJson_(prompt);

  return makeDraftRecord_(
    dateString,
    calendarRow,
    [candidate.candidate_id],
    response
  );
}

function makeDraftRecord_(dateString, calendarRow, sourceCandidateIds, response) {
  return {
    draft_id: buildStableId_([dateString, calendarRow.slot_type, sourceCandidateIds.join('|')]),
    draft_date: dateString,
    slot_type: calendarRow.slot_type,
    weekly_theme: calendarRow.weekly_theme,
    topic_hint: calendarRow.topic_hint,
    source_candidate_ids: sourceCandidateIds.join(' | '),
    headline: response.headline || '',
    facebook_caption: response.facebook_caption || response.post || '',
    thumbnail_headline: response.thumbnail_headline || response.headline || '',
    thumbnail_date: response.thumbnail_date || formatLongDate_(new Date(dateString)),
    reel_script: response.reel_script || '',
    approval_status: 'draft',
    editor_notes: '',
    publish_status: 'pending',
    publish_url: '',
    generated_at: formatDateTime_(new Date())
  };
}

function validateDraft_(draft) {
  var issues = [];
  var caption = String(draft.facebook_caption || '');
  var headline = String(draft.thumbnail_headline || draft.headline || '');
  var bannedPhrases = [
    'you won’t believe',
    'this will change everything',
    'must see',
    'you need this',
    'follow me'
  ];

  if (!caption) {
    issues.push('Missing caption');
  }

  if (caption && caption.toLowerCase().indexOf('#aiforeverydaypinoys') === -1) {
    issues.push('Missing required hashtag');
  }

  if (headline && headline === headline.toUpperCase() && /[A-Z]/.test(headline)) {
    issues.push('Headline is all caps');
  }

  for (var i = 0; i < bannedPhrases.length; i += 1) {
    if (caption.toLowerCase().indexOf(bannedPhrases[i]) !== -1 || headline.toLowerCase().indexOf(bannedPhrases[i]) !== -1) {
      issues.push('Contains banned phrase: ' + bannedPhrases[i]);
    }
  }

  return {
    is_valid: issues.length === 0,
    issues: issues
  };
}
