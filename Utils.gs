function getRequiredScriptProperty_(name) {
  var value = PropertiesService.getScriptProperties().getProperty(name);
  if (!value) {
    throw new Error('Missing script property: ' + name);
  }
  return value;
}

function getScriptProperty_(name, fallback) {
  var value = PropertiesService.getScriptProperties().getProperty(name);
  return value || fallback;
}

function parseCsvProperty_(name) {
  var value = getScriptProperty_(name, '');
  if (!value) {
    return [];
  }
  return value.split(',').map(function(item) {
    return item.trim();
  }).filter(Boolean);
}

function formatDate_(date) {
  return Utilities.formatDate(date, CONFIG.defaults.timezone, 'yyyy-MM-dd');
}

function formatDateTime_(date) {
  return Utilities.formatDate(date, CONFIG.defaults.timezone, "yyyy-MM-dd'T'HH:mm:ss");
}

function formatLongDate_(date) {
  return Utilities.formatDate(date, CONFIG.defaults.timezone, 'MMM d, yyyy');
}

function extractEmailAddress_(fromValue) {
  var match = fromValue.match(/<([^>]+)>/);
  return match ? match[1] : fromValue;
}

function buildStableId_(parts) {
  var raw = parts.join('|');
  var digest = Utilities.computeDigest(Utilities.DigestAlgorithm.MD5, raw);
  return digest.map(function(byte) {
    var value = (byte < 0 ? byte + 256 : byte).toString(16);
    return value.length === 1 ? '0' + value : value;
  }).join('');
}

function normalizeHeadline_(headline) {
  return String(headline || '')
    .toLowerCase()
    .replace(/[^a-z0-9 ]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function toNumber_(value) {
  var numeric = Number(value || 0);
  if (isNaN(numeric)) {
    return 0;
  }
  return roundNumber_(numeric, 2);
}

function roundNumber_(value, decimals) {
  var factor = Math.pow(10, decimals);
  return Math.round(value * factor) / factor;
}

function arraysEqual_(a, b) {
  if (a.length !== b.length) {
    return false;
  }
  for (var i = 0; i < a.length; i += 1) {
    if (a[i] !== b[i]) {
      return false;
    }
  }
  return true;
}

function uniqueById_(key) {
  var seen = {};
  return function(item) {
    var value = item[key];
    if (seen[value]) {
      return false;
    }
    seen[value] = true;
    return true;
  };
}

function themeMatches_(candidate, calendarRow) {
  var haystack = [
    candidate.theme_fit,
    candidate.category,
    candidate.headline,
    candidate.summary,
    calendarRow.topic_hint,
    calendarRow.weekly_theme
  ].join(' ').toLowerCase();

  return calendarRow.topic_hint && haystack.indexOf(String(calendarRow.topic_hint).toLowerCase()) !== -1;
}

function logInfo_(step, message, details) {
  appendLogRow_('INFO', step, message, details);
}

function logWarn_(step, message, details) {
  appendLogRow_('WARN', step, message, details);
}

function logError_(step, message, details) {
  appendLogRow_('ERROR', step, message, details);
}
