function setupSpreadsheet() {
  var spreadsheet = getSpreadsheet_();

  ensureSheet_(
    spreadsheet,
    CONFIG.sheetNames.calendar,
    [
      'date',
      'day_name',
      'slot_type',
      'weekly_theme',
      'topic_hint',
      'hook',
      'closing_line',
      'active'
    ]
  );

  ensureSheet_(
    spreadsheet,
    CONFIG.sheetNames.rawEmails,
    [
      'message_id',
      'thread_id',
      'received_at',
      'sender',
      'subject',
      'newsletter_source',
      'gmail_labels',
      'body_text',
      'processed_at'
    ]
  );

  ensureSheet_(
    spreadsheet,
    CONFIG.sheetNames.candidates,
    [
      'candidate_id',
      'message_id',
      'candidate_date',
      'newsletter_source',
      'headline',
      'summary',
      'why_real_change',
      'new_options',
      'theme_fit',
      'category',
      'capability_change_score',
      'everyday_relevance_score',
      'hype_risk_score',
      'selection_score',
      'source_urls',
      'dedupe_key',
      'selected_for_date',
      'selected_reason'
    ]
  );

  ensureSheet_(
    spreadsheet,
    CONFIG.sheetNames.drafts,
    [
      'draft_id',
      'draft_date',
      'slot_type',
      'weekly_theme',
      'topic_hint',
      'source_candidate_ids',
      'headline',
      'facebook_caption',
      'thumbnail_headline',
      'thumbnail_date',
      'reel_script',
      'approval_status',
      'editor_notes',
      'publish_status',
      'publish_url',
      'generated_at'
    ]
  );

  ensureSheet_(
    spreadsheet,
    CONFIG.sheetNames.logs,
    [
      'logged_at',
      'level',
      'step',
      'message',
      'details'
    ]
  );
}

function configureProjectDefaults() {
  logInfo_('setup', 'Project defaults are now embedded in code', 'No script properties required for base setup');
}

function seedMarch2026Calendar() {
  var rows = [
    ['2026-03-01', 'Sunday', 'optional', 'Where AI Is Moving', 'Major AI release/update', 'Another capability jump.', 'This opens new options.', 'TRUE'],
    ['2026-03-02', 'Monday', 'ai_news_bite', 'Where AI Is Moving', 'AI agents in real workflows', 'Agents are moving from demo to deployment.', 'Less manual oversight.', 'TRUE'],
    ['2026-03-03', 'Tuesday', 'ai_news_bite', 'Where AI Is Moving', 'AI model improvements', 'Context windows are expanding again.', 'Longer thinking, fewer resets.', 'TRUE'],
    ['2026-03-04', 'Wednesday', 'ai_news_bite', 'Where AI Is Moving', 'AI integration in mainstream tools', 'AI is becoming default, not optional.', 'This changes expectations.', 'TRUE'],
    ['2026-03-05', 'Thursday', 'reflection', 'Where AI Is Moving', 'automation + coordination', 'This week’s AI updates had one theme.', 'Worth keeping an eye on.', 'TRUE'],
    ['2026-03-06', 'Friday', 'explainer', 'Where AI Is Moving', 'What AI agents actually mean', 'Understanding this matters.', 'Early, but direction is clear.', 'TRUE'],
    ['2026-03-07', 'Saturday', 'optional', 'Where AI Is Moving', 'Optional short post or rest', '', '', 'TRUE'],
    ['2026-03-08', 'Sunday', 'optional', 'AI for Work & Output', 'AI productivity tool update', 'More output, same input.', 'This opens new options.', 'TRUE'],
    ['2026-03-09', 'Monday', 'ai_news_bite', 'AI for Work & Output', 'AI writing / documentation', 'AI is getting better at long-form work.', 'Worth keeping an eye on.', 'TRUE'],
    ['2026-03-10', 'Tuesday', 'ai_news_bite', 'AI for Work & Output', 'AI for solo workers', 'One person can now coordinate more.', 'This opens new options.', 'TRUE'],
    ['2026-03-11', 'Wednesday', 'ai_news_bite', 'AI for Work & Output', 'AI + scheduling / planning', 'Less back-and-forth.', 'Worth keeping an eye on.', 'TRUE'],
    ['2026-03-12', 'Thursday', 'reflection', 'AI for Work & Output', 'AI is reducing friction', 'This week’s AI updates had one theme.', 'Early, but direction is clear.', 'TRUE'],
    ['2026-03-13', 'Friday', 'explainer', 'AI for Work & Output', 'What automation vs delegation means', 'Understanding this matters.', 'Worth keeping an eye on.', 'TRUE'],
    ['2026-03-14', 'Saturday', 'optional', 'AI for Work & Output', 'Optional short news', '', '', 'TRUE'],
    ['2026-03-15', 'Sunday', 'optional', 'Access & Barriers', 'AI tools becoming free / cheaper', 'Entry barriers are dropping.', 'This opens new options.', 'TRUE'],
    ['2026-03-16', 'Monday', 'ai_news_bite', 'Access & Barriers', 'AI for learning', 'Learning loops are getting shorter.', 'Worth keeping an eye on.', 'TRUE'],
    ['2026-03-17', 'Tuesday', 'ai_news_bite', 'Access & Barriers', 'AI multimodal tools', 'Text, image, and audio are blending.', 'This changes expectations.', 'TRUE'],
    ['2026-03-18', 'Wednesday', 'ai_news_bite', 'Access & Barriers', 'AI + decision support', 'AI is influencing thinking, not just output.', 'Worth keeping an eye on.', 'TRUE'],
    ['2026-03-19', 'Thursday', 'reflection', 'Access & Barriers', 'Ease of use is accelerating', 'This week’s AI updates had one theme.', 'Early, but direction is clear.', 'TRUE'],
    ['2026-03-20', 'Friday', 'explainer', 'Access & Barriers', 'What makes AI reliable vs unreliable', 'Understanding this matters.', 'Worth keeping an eye on.', 'TRUE'],
    ['2026-03-21', 'Saturday', 'optional', 'Access & Barriers', 'Optional post', '', '', 'TRUE'],
    ['2026-03-22', 'Sunday', 'optional', 'Guardrails & Direction', 'AI safety update', 'Speed vs control.', 'Worth keeping an eye on.', 'TRUE'],
    ['2026-03-23', 'Monday', 'ai_news_bite', 'Guardrails & Direction', 'Policy / regulation news', 'Rules are catching up.', 'Worth keeping an eye on.', 'TRUE'],
    ['2026-03-24', 'Tuesday', 'ai_news_bite', 'Guardrails & Direction', 'AI hallucinations / limits', 'AI still has boundaries.', 'Early, but direction is clear.', 'TRUE'],
    ['2026-03-25', 'Wednesday', 'ai_news_bite', 'Guardrails & Direction', 'AI in enterprise', 'Adoption is quiet but steady.', 'Worth keeping an eye on.', 'TRUE'],
    ['2026-03-26', 'Thursday', 'reflection', 'Guardrails & Direction', 'AI is infrastructure now', 'This week’s AI updates had one theme.', 'Early, but direction is clear.', 'TRUE'],
    ['2026-03-27', 'Friday', 'explainer', 'Guardrails & Direction', 'What AI alignment means', 'Understanding this matters.', 'Worth keeping an eye on.', 'TRUE'],
    ['2026-03-28', 'Saturday', 'optional', 'Guardrails & Direction', 'Strongest news item', '', '', 'TRUE'],
    ['2026-03-29', 'Sunday', 'optional', 'Guardrails & Direction', 'Strongest news item', '', '', 'TRUE'],
    ['2026-03-30', 'Monday', 'ai_news_bite', 'Guardrails & Direction', 'Strongest news item', 'This changes expectations.', 'Worth keeping an eye on.', 'TRUE'],
    ['2026-03-31', 'Tuesday', 'reflection', 'Guardrails & Direction', 'After two months of tracking AI daily', 'After two months of tracking AI daily…', 'Worth keeping an eye on.', 'TRUE']
  ];

  replaceSheetData_(
    getSpreadsheet_(),
    CONFIG.sheetNames.calendar,
    [
      'date',
      'day_name',
      'slot_type',
      'weekly_theme',
      'topic_hint',
      'hook',
      'closing_line',
      'active'
    ],
    rows
  );
}

function installDailyTrigger() {
  var existing = ScriptApp.getProjectTriggers().filter(function(trigger) {
    return trigger.getHandlerFunction() === 'runDailyPipeline';
  });

  for (var i = 0; i < existing.length; i += 1) {
    ScriptApp.deleteTrigger(existing[i]);
  }

  ScriptApp.newTrigger('runDailyPipeline')
    .timeBased()
    .everyDays(1)
    .atHour(8)
    .create();
}

function onOpen() {
  SpreadsheetApp.getUi()
    .createMenu('AI News Automation')
    .addItem('Run Daily Pipeline', 'runDailyPipeline')
    .addItem('Setup Spreadsheet', 'setupSpreadsheet')
    .addItem('Seed March 2026 Calendar', 'seedMarch2026Calendar')
    .addItem('Install Daily Trigger', 'installDailyTrigger')
    .addToUi();
}
