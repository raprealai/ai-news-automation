function callVertexAiJson_(prompt) {
  var projectId = getScriptProperty_('GOOGLE_CLOUD_PROJECT_ID', PROJECT_DEFAULTS.googleCloudProjectId);
  var location = getScriptProperty_('VERTEX_LOCATION', PROJECT_DEFAULTS.vertexLocation);
  var model = getScriptProperty_('GEMINI_MODEL', PROJECT_DEFAULTS.geminiModel);
  var endpoint = buildVertexAiEndpoint_(projectId, location, model);
  var payload = {
    contents: [
      {
        role: 'user',
        parts: [
          {
            text: prompt
          }
        ]
      }
    ],
    generationConfig: {
      temperature: 0.3,
      responseMimeType: 'application/json'
    }
  };

  var response = UrlFetchApp.fetch(endpoint, {
    method: 'post',
    contentType: 'application/json',
    headers: {
      Authorization: 'Bearer ' + ScriptApp.getOAuthToken()
    },
    payload: JSON.stringify(payload),
    muteHttpExceptions: true
  });

  var status = response.getResponseCode();
  var body = response.getContentText();
  if (status >= 400) {
    logError_('vertex_ai', 'Vertex AI request failed', body);
    throw new Error('Vertex AI request failed: ' + status);
  }

  var parsed = JSON.parse(body);
  var text = extractVertexAiText_(parsed);
  return JSON.parse(text);
}

function buildVertexAiEndpoint_(projectId, location, model) {
  if (location === 'global') {
    return 'https://aiplatform.googleapis.com/v1/projects/' + projectId + '/locations/global/publishers/google/models/' + model + ':generateContent';
  }
  return 'https://' + location + '-aiplatform.googleapis.com/v1/projects/' + projectId + '/locations/' + location + '/publishers/google/models/' + model + ':generateContent';
}

function extractVertexAiText_(responseJson) {
  var candidates = responseJson.candidates || [];
  if (!candidates.length || !candidates[0].content || !candidates[0].content.parts || !candidates[0].content.parts.length) {
    throw new Error('Vertex AI response missing content');
  }
  return candidates[0].content.parts[0].text;
}
