# Meeting Listener App

Local web app that:

- listens to a meeting from your browser microphone
- appends the transcript live on screen
- summarizes the meeting when you stop recording

## Requirements

- Python 3.11+

## Run

```bash
cd /Users/ralphangeloreal/ai-news-automation/meeting_app
python3 app.py
```

Then open:

```text
http://127.0.0.1:5001
```

## Notes

- The app uses your browser microphone
- Transcription uses the browser's built-in Web Speech API
- Summary is generated locally in the browser with a simple heuristic
- No API key is required
- Best support is typically in Chrome-based browsers
- Accuracy depends on browser speech recognition quality
