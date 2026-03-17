function inspectNewsletterSenders() {
  var labelName = CONFIG.defaults.newsletterLabel;
  var label = GmailApp.getUserLabelByName(labelName);
  if (!label) {
    throw new Error('Missing Gmail label: ' + labelName);
  }

  var threads = label.getThreads(0, 20);
  var seen = {};
  var rows = [];

  for (var i = 0; i < threads.length; i += 1) {
    var messages = threads[i].getMessages();
    for (var j = 0; j < messages.length; j += 1) {
      var sender = extractEmailAddress_(messages[j].getFrom()).toLowerCase();
      if (seen[sender]) {
        continue;
      }
      seen[sender] = true;
      rows.push([
        formatDateTime_(messages[j].getDate()),
        sender,
        messages[j].getSubject()
      ]);
    }
  }

  var output = rows.map(function(row) {
    return row.join(' | ');
  }).join('\n');

  logInfo_('diagnostics', 'Newsletter sender inspection', output || 'No labeled emails found');
  return output;
}

function testVertexAiConnection() {
  var response = callVertexAiJson_([
    'Return JSON only:',
    '{',
    '  "status": "ok",',
    '  "message": "string"',
    '}'
  ].join('\n'));

  logInfo_('diagnostics', 'Vertex AI test succeeded', JSON.stringify(response));
  return response;
}
