function ingestNewsletterEmails_() {
  var labelName = CONFIG.defaults.newsletterLabel;
  var label = GmailApp.getUserLabelByName(labelName);

  if (!label) {
    throw new Error('Missing Gmail label: ' + labelName);
  }

  var threads = label.getThreads(0, 25);
  var allowedSenders = getAllAllowedSenders_();
  var rawSheet = getSheetByName_(CONFIG.sheetNames.rawEmails);
  var existingIds = getColumnValuesAsSet_(rawSheet, 'message_id');
  var rows = [];

  for (var i = 0; i < threads.length; i += 1) {
    var messages = threads[i].getMessages();
    for (var j = 0; j < messages.length; j += 1) {
      var message = messages[j];
      var messageId = message.getId();

      if (existingIds[messageId]) {
        continue;
      }

      var senderEmail = extractEmailAddress_(message.getFrom()).toLowerCase();
      if (allowedSenders.indexOf(senderEmail) === -1) {
        continue;
      }

      rows.push([
        messageId,
        threads[i].getId(),
        formatDateTime_(message.getDate()),
        senderEmail,
        message.getSubject(),
        getNewsletterSource_(senderEmail),
        labelName,
        cleanEmailText_(message.getPlainBody() || message.getBody()),
        ''
      ]);
    }
  }

  if (rows.length) {
    appendRows_(
      rawSheet,
      rows
    );
  }

  logInfo_('ingest', 'Stored raw newsletter emails', String(rows.length));
}

function backfillRecentEmails() {
  ingestNewsletterEmails_();
}

function getNewsletterSource_(senderEmail) {
  if (CONFIG.senders.everydayAi.indexOf(senderEmail) !== -1) {
    return 'Everyday AI';
  }
  if (CONFIG.senders.tldr.indexOf(senderEmail) !== -1) {
    return 'TLDR';
  }
  return 'Unknown';
}

function cleanEmailText_(text) {
  return text
    .replace(/<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/https?:\/\/\S+/g, ' ')
    .replace(/[ \t]+/g, ' ')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}
