function runDailyPipeline() {
  var today = formatDate_(new Date());
  var calendarRow = getCalendarRowByDate_(today);

  if (!calendarRow || calendarRow.active !== 'TRUE') {
    logInfo_('pipeline', 'No active calendar row for date', today);
    return;
  }

  logInfo_('pipeline', 'Starting run for date', today);

  if (draftExistsForDate_(today)) {
    logInfo_('pipeline', 'Draft already exists for date', today);
    return;
  }

  ingestNewsletterEmails_();

  var candidates = buildDailyCandidates_(today, calendarRow);
  var draft = null;

  if (calendarRow.slot_type === 'ai_news_bite') {
    draft = generateNewsBiteDraft_(today, calendarRow, candidates);
  } else if (calendarRow.slot_type === 'reflection') {
    draft = generateReflectionDraft_(today, calendarRow);
  } else if (calendarRow.slot_type === 'explainer') {
    draft = generateExplainerDraft_(today, calendarRow);
  } else if (calendarRow.slot_type === 'optional') {
    draft = generateOptionalDraft_(today, calendarRow, candidates);
  } else {
    logWarn_('pipeline', 'Unsupported slot type', calendarRow.slot_type);
    return;
  }

  if (!draft) {
    logWarn_('pipeline', 'No draft generated for date', today);
    return;
  }

  var validation = validateDraft_(draft);
  if (!validation.is_valid) {
    draft.approval_status = 'needs_revision';
    draft.editor_notes = validation.issues.join(' | ');
    logWarn_('pipeline', 'Draft validation flagged issues', validation.issues.join(' | '));
  }

  appendDraftRow_(draft);
  logInfo_('pipeline', 'Draft generated', draft.draft_id);
}
