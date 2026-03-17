function ensureSheet_(spreadsheet, sheetName, headers) {
  var sheet = spreadsheet.getSheetByName(sheetName);
  if (!sheet) {
    sheet = spreadsheet.insertSheet(sheetName);
  }

  var existingHeaders = sheet.getLastColumn() ? sheet.getRange(1, 1, 1, sheet.getLastColumn()).getValues()[0] : [];
  if (!arraysEqual_(existingHeaders, headers)) {
    sheet.clearContents();
    sheet.getRange(1, 1, 1, headers.length).setValues([headers]);
  }
}

function replaceSheetData_(spreadsheet, sheetName, headers, rows) {
  ensureSheet_(spreadsheet, sheetName, headers);
  var sheet = spreadsheet.getSheetByName(sheetName);
  sheet.clearContents();
  sheet.getRange(1, 1, 1, headers.length).setValues([headers]);
  if (rows.length) {
    sheet.getRange(2, 1, rows.length, headers.length).setValues(rows);
  }
}

function getSheetByName_(sheetName) {
  return getSpreadsheet_().getSheetByName(sheetName);
}

function appendRows_(sheet, rows) {
  var startRow = sheet.getLastRow() + 1;
  sheet.getRange(startRow, 1, rows.length, rows[0].length).setValues(rows);
}

function getHeaderMap_(sheet) {
  var headers = sheet.getRange(1, 1, 1, sheet.getLastColumn()).getValues()[0];
  var map = {};
  for (var i = 0; i < headers.length; i += 1) {
    map[headers[i]] = i;
  }
  return map;
}

function getColumnValuesAsSet_(sheet, columnName) {
  var map = getHeaderMap_(sheet);
  var index = map[columnName];
  var set = {};
  if (index === undefined || sheet.getLastRow() < 2) {
    return set;
  }

  var values = sheet.getRange(2, index + 1, sheet.getLastRow() - 1, 1).getValues();
  for (var i = 0; i < values.length; i += 1) {
    if (values[i][0]) {
      set[String(values[i][0])] = true;
    }
  }
  return set;
}

function getRowsAsObjects_(sheet) {
  if (sheet.getLastRow() < 2) {
    return [];
  }

  var headers = sheet.getRange(1, 1, 1, sheet.getLastColumn()).getValues()[0];
  var values = sheet.getRange(2, 1, sheet.getLastRow() - 1, sheet.getLastColumn()).getValues();

  return values.map(function(row) {
    var obj = {};
    for (var i = 0; i < headers.length; i += 1) {
      obj[headers[i]] = row[i];
    }
    return obj;
  });
}

function getCalendarRowByDate_(dateString) {
  var rows = getRowsAsObjects_(getSheetByName_(CONFIG.sheetNames.calendar));
  for (var i = 0; i < rows.length; i += 1) {
    if (rows[i].date === dateString) {
      return rows[i];
    }
  }
  return null;
}

function getRawEmailsForDate_(dateString) {
  return getRowsAsObjects_(getSheetByName_(CONFIG.sheetNames.rawEmails)).filter(function(row) {
    return String(row.received_at).slice(0, 10) === dateString;
  });
}

function getRawEmailsForLookback_(dateString, days) {
  var startDate = new Date(dateString);
  startDate.setDate(startDate.getDate() - days);
  var startKey = formatDate_(startDate);

  return getRowsAsObjects_(getSheetByName_(CONFIG.sheetNames.rawEmails)).filter(function(row) {
    var receivedDate = String(row.received_at).slice(0, 10);
    return receivedDate >= startKey && receivedDate <= dateString;
  });
}

function markRawEmailProcessed_(messageId) {
  var sheet = getSheetByName_(CONFIG.sheetNames.rawEmails);
  var map = getHeaderMap_(sheet);
  var values = sheet.getRange(2, 1, sheet.getLastRow() - 1, sheet.getLastColumn()).getValues();
  for (var i = 0; i < values.length; i += 1) {
    if (values[i][map.message_id] === messageId) {
      sheet.getRange(i + 2, map.processed_at + 1).setValue(formatDateTime_(new Date()));
      return;
    }
  }
}

function appendCandidateRows_(candidates) {
  var sheet = getSheetByName_(CONFIG.sheetNames.candidates);
  var rows = candidates.map(function(candidate) {
    return [
      candidate.candidate_id,
      candidate.message_id,
      candidate.candidate_date,
      candidate.newsletter_source,
      candidate.headline,
      candidate.summary,
      candidate.why_real_change,
      candidate.new_options,
      candidate.theme_fit,
      candidate.category,
      candidate.capability_change_score,
      candidate.everyday_relevance_score,
      candidate.hype_risk_score,
      candidate.selection_score,
      candidate.source_urls,
      candidate.dedupe_key,
      candidate.selected_for_date,
      candidate.selected_reason
    ];
  });

  appendRows_(sheet, rows);
}

function getCandidatesForLookback_(dateString, days) {
  var startDate = new Date(dateString);
  startDate.setDate(startDate.getDate() - days);
  var startKey = formatDate_(startDate);

  return getRowsAsObjects_(getSheetByName_(CONFIG.sheetNames.candidates))
    .filter(function(row) {
      return row.candidate_date >= startKey && row.candidate_date <= dateString;
    })
    .sort(function(a, b) {
      return Number(b.selection_score || 0) - Number(a.selection_score || 0);
    });
}

function markCandidateSelected_(candidateId, dateString, reason) {
  var sheet = getSheetByName_(CONFIG.sheetNames.candidates);
  var map = getHeaderMap_(sheet);
  var values = sheet.getRange(2, 1, sheet.getLastRow() - 1, sheet.getLastColumn()).getValues();
  for (var i = 0; i < values.length; i += 1) {
    if (values[i][map.candidate_id] === candidateId) {
      sheet.getRange(i + 2, map.selected_for_date + 1).setValue(dateString);
      sheet.getRange(i + 2, map.selected_reason + 1).setValue(reason);
      return;
    }
  }
}

function appendDraftRow_(draft) {
  var sheet = getSheetByName_(CONFIG.sheetNames.drafts);
  appendRows_(sheet, [[
    draft.draft_id,
    draft.draft_date,
    draft.slot_type,
    draft.weekly_theme,
    draft.topic_hint,
    draft.source_candidate_ids,
    draft.headline,
    draft.facebook_caption,
    draft.thumbnail_headline,
    draft.thumbnail_date,
    draft.reel_script,
    draft.approval_status,
    draft.editor_notes,
    draft.publish_status,
    draft.publish_url,
    draft.generated_at
  ]]);
}

function draftExistsForDate_(dateString) {
  return getRowsAsObjects_(getSheetByName_(CONFIG.sheetNames.drafts)).some(function(row) {
    return row.draft_date === dateString;
  });
}

function appendLogRow_(level, step, message, details) {
  appendRows_(getSheetByName_(CONFIG.sheetNames.logs), [[
    formatDateTime_(new Date()),
    level,
    step,
    message,
    details || ''
  ]]);
}
