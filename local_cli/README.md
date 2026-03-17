# Local CLI Workflow

Terminal app for the semi-manual `AI for Everyday Pinoys` workflow.

You paste newsletter text from `Everyday AI` and `TLDR`, choose a date or use today, and the app:

- determines the correct post type from the March 2026 calendar
- lets you override the post type manually
- prepares the right prompt
- lets you generate a draft manually with your preferred AI tool
- optionally generates a draft directly with OpenAI if `OPENAI_API_KEY` is set
- saves the draft locally as JSON and appends a CSV log

## Run

```bash
cd /Users/ralphangeloreal/ai-news-automation/local_cli
python3 app.py
```

Optional API mode:

```bash
export OPENAI_API_KEY=your_key_here
export OPENAI_MODEL=gpt-4.1-mini
python3 app.py
```

## What it does

1. Loads the March 2026 content calendar
2. Selects the slot for today or a date you enter
3. Lets you keep or override the calendar post type
4. Prompts you to paste newsletter text
5. Builds the right generation prompt:
   - `AI News Bite`
   - `Reflection`
   - `Explainer`
   - `Optional`
6. Saves the session to `drafts/`

## Output

Each run creates a JSON file in `drafts/` with:

- date
- slot type
- weekly theme
- topic hint
- source text
- generated prompt
- generation mode
- optional final draft text if you paste it back in

It also appends a row to:

- `drafts/drafts.csv`

## Notes

- Without an API key, this is a manual prompt workflow
- With `OPENAI_API_KEY`, the app can generate the draft directly in terminal
- You can still paste the generated prompt into ChatGPT, Gemini, or NotebookLM
- It is designed to be simple and reliable in terminal
