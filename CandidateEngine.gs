function buildDailyCandidates_(dateString, calendarRow) {
  var rawRows = getRawEmailsForLookback_(dateString, CONFIG.defaults.emailLookbackDays);
  var candidateSheet = getSheetByName_(CONFIG.sheetNames.candidates);
  var existingCandidateIds = getColumnValuesAsSet_(candidateSheet, 'candidate_id');
  var newlyExtracted = [];

  for (var i = 0; i < rawRows.length; i += 1) {
    var rawRow = rawRows[i];
    if (rawRow.processed_at) {
      continue;
    }

    var extracted = extractCandidatesFromEmail_(rawRow, calendarRow);
    for (var j = 0; j < extracted.length; j += 1) {
      var candidate = extracted[j];
      if (existingCandidateIds[candidate.candidate_id]) {
        continue;
      }
      newlyExtracted.push(candidate);
    }

    markRawEmailProcessed_(rawRow.message_id);
  }

  if (newlyExtracted.length) {
    appendCandidateRows_(newlyExtracted);
  }

  var candidates = getCandidatesForLookback_(dateString, 2);
  var deduped = dedupeCandidates_(candidates);
  var scored = rankCandidates_(deduped, calendarRow);

  return scored;
}

function extractCandidatesFromEmail_(rawRow, calendarRow) {
  var prompt = buildCandidateExtractionPrompt_(rawRow, calendarRow);
  var response = callVertexAiJson_(prompt);
  var items = response.items || [];
  var candidates = [];

  for (var i = 0; i < items.length; i += 1) {
    var item = items[i];
    candidates.push({
      candidate_id: buildStableId_([rawRow.message_id, item.headline || ('item-' + i)]),
      message_id: rawRow.message_id,
      candidate_date: formatDate_(new Date(rawRow.received_at)),
      newsletter_source: rawRow.newsletter_source,
      headline: item.headline || '',
      summary: item.summary || '',
      why_real_change: item.why_real_change || '',
      new_options: (item.new_options || []).join(' | '),
      theme_fit: item.theme_fit || '',
      category: item.category || '',
      capability_change_score: toNumber_(item.capability_change_score),
      everyday_relevance_score: toNumber_(item.everyday_relevance_score),
      hype_risk_score: toNumber_(item.hype_risk_score),
      selection_score: toNumber_(item.selection_score),
      source_urls: (item.source_urls || []).join(' | '),
      dedupe_key: normalizeHeadline_(item.headline || ''),
      selected_for_date: '',
      selected_reason: ''
    });
  }

  return candidates;
}

function dedupeCandidates_(candidates) {
  var seen = {};
  var deduped = [];

  for (var i = 0; i < candidates.length; i += 1) {
    var candidate = candidates[i];
    var key = candidate.dedupe_key || normalizeHeadline_(candidate.headline);
    if (!seen[key]) {
      seen[key] = candidate;
      deduped.push(candidate);
      continue;
    }

    if (candidate.selection_score > seen[key].selection_score) {
      seen[key] = candidate;
    }
  }

  return deduped.map(function(candidate) {
    return seen[candidate.dedupe_key || normalizeHeadline_(candidate.headline)];
  }).filter(uniqueById_('candidate_id'));
}

function rankCandidates_(candidates, calendarRow) {
  return candidates
    .map(function(candidate) {
      var themeBonus = themeMatches_(candidate, calendarRow) ? 1.0 : 0;
      candidate.final_score = roundNumber_(candidate.selection_score + themeBonus, 2);
      return candidate;
    })
    .sort(function(a, b) {
      return b.final_score - a.final_score;
    });
}

function pickTopCandidate_(candidates, minimumScore) {
  for (var i = 0; i < candidates.length; i += 1) {
    if (candidates[i].final_score >= minimumScore && !candidates[i].selected_for_date) {
      return candidates[i];
    }
  }
  return null;
}
