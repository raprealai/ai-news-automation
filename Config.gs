var PROJECT_DEFAULTS = {
  spreadsheetId: '1dTkO2HxdRDd3Buhgf-PNNszCReGVcRrXxbvPUvRNyqk',
  googleCloudProjectId: 'command-center-487902',
  vertexLocation: 'global',
  geminiModel: 'gemini-2.0-flash',
  newsletterLabel: 'AI-Newsletters',
  timezone: 'Asia/Manila',
  minSelectionScore: 7.0,
  optionalPostScore: 8.5,
  emailLookbackDays: 3
};

var CONFIG = {
  sheetNames: {
    calendar: 'Calendar',
    rawEmails: 'RawEmails',
    candidates: 'Candidates',
    drafts: 'Drafts',
    logs: 'Logs'
  },
  defaults: {
    timezone: getScriptProperty_('DEFAULT_TIMEZONE', PROJECT_DEFAULTS.timezone),
    newsletterLabel: getScriptProperty_('NEWSLETTER_LABEL', PROJECT_DEFAULTS.newsletterLabel),
    minSelectionScore: parseFloat(getScriptProperty_('MIN_SELECTION_SCORE', String(PROJECT_DEFAULTS.minSelectionScore))),
    optionalPostScore: parseFloat(getScriptProperty_('OPTIONAL_POST_SCORE', String(PROJECT_DEFAULTS.optionalPostScore))),
    lookbackDays: 7,
    emailLookbackDays: parseInt(getScriptProperty_('EMAIL_LOOKBACK_DAYS', String(PROJECT_DEFAULTS.emailLookbackDays)), 10)
  },
  senders: {
    everydayAi: parseCsvProperty_('EVERYDAY_AI_SENDERS'),
    tldr: parseCsvProperty_('TLDR_SENDERS')
  }
};

function getSpreadsheet_() {
  var spreadsheetId = getScriptProperty_('SPREADSHEET_ID', PROJECT_DEFAULTS.spreadsheetId);
  return SpreadsheetApp.openById(spreadsheetId);
}

function getAllAllowedSenders_() {
  return CONFIG.senders.everydayAi.concat(CONFIG.senders.tldr).map(function(sender) {
    return sender.toLowerCase();
  });
}
