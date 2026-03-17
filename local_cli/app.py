from __future__ import annotations

from dataclasses import replace
from datetime import date, datetime

from content_calendar import get_calendar_entry
from prompts import build_generation_prompt, build_prompt
from ai_client import generate_with_openai, has_openai_config
from storage import save_draft


def main() -> None:
    print("AI for Everyday Pinoys")
    print("Local terminal workflow")
    print()

    target_date = prompt_for_date()
    entry = get_calendar_entry(target_date)
    entry = prompt_for_slot_override(entry)

    print(f"Date: {target_date.isoformat()}")
    print(f"Post type: {humanize_slot(entry.slot_type)}")
    print(f"Theme: {entry.weekly_theme}")
    print(f"Topic hint: {entry.topic_hint}")
    print()

    source_text = prompt_multiline(
        "Paste your newsletter text below. When finished, type a single line with END."
    )

    prompt_text = build_prompt(entry, target_date.isoformat(), source_text)
    generation_prompt = build_generation_prompt(entry, target_date.isoformat(), source_text)

    print()
    print("Generated prompt")
    print("-" * 60)
    print(prompt_text)
    print("-" * 60)
    print()
    print("Copy the prompt above into ChatGPT, Gemini, or NotebookLM.")
    print()

    generation_mode = prompt_for_generation_mode()
    final_draft = ""
    if generation_mode == "openai":
        print("Generating draft with OpenAI...")
        final_draft = generate_with_openai(generation_prompt)
        print()
        print("Generated draft")
        print("-" * 60)
        print(final_draft)
        print("-" * 60)
        print()
        if not prompt_yes_no("Save this generated draft? [Y/n]: ", default=True):
            final_draft = ""
    else:
        final_draft = prompt_multiline_or_skip(
            "Paste the final AI-generated draft here. Type SKIP to skip saving a draft. Type END when finished."
        )

    payload = {
        "date": target_date.isoformat(),
        "slot_type": entry.slot_type,
        "weekly_theme": entry.weekly_theme,
        "topic_hint": entry.topic_hint,
        "hook": entry.hook,
        "closing_line": entry.closing_line,
        "source_text": source_text,
        "prompt_text": prompt_text,
        "generation_prompt": generation_prompt,
        "generation_mode": generation_mode,
        "final_draft": final_draft,
        "saved_at": datetime.now().isoformat(timespec="seconds"),
    }

    saved_path = save_draft(payload)
    print(f"Saved: {saved_path}")
    print("Prompt file saved beside the JSON draft in the drafts folder.")


def prompt_for_date() -> date:
    raw = input("Enter date (YYYY-MM-DD) or press Enter for today: ").strip()
    if not raw:
        return date.today()
    return datetime.strptime(raw, "%Y-%m-%d").date()


def prompt_for_slot_override(entry):
    print("Choose post type")
    print(f"1. Use calendar recommendation ({humanize_slot(entry.slot_type)})")
    print("2. AI News Bite")
    print("3. Reflection")
    print("4. Explainer")
    print("5. Optional")
    raw = input("Select option [1]: ").strip() or "1"
    mapping = {
        "1": entry.slot_type,
        "2": "ai_news_bite",
        "3": "reflection",
        "4": "explainer",
        "5": "optional",
    }
    chosen = mapping.get(raw, entry.slot_type)
    if chosen == entry.slot_type:
        return entry
    return replace(entry, slot_type=chosen)


def prompt_for_generation_mode() -> str:
    if not has_openai_config():
        print("Generation mode: manual prompt only")
        return "manual"
    print("Generation mode")
    print("1. Manual")
    print("2. OpenAI API")
    raw = input("Select option [1]: ").strip() or "1"
    return "openai" if raw == "2" else "manual"


def prompt_multiline(message: str) -> str:
    print(message)
    lines: list[str] = []
    while True:
        line = input()
        if line == "END":
            break
        lines.append(line)
    return "\n".join(lines).strip()


def prompt_multiline_or_skip(message: str) -> str:
    print(message)
    lines: list[str] = []
    while True:
        line = input()
        if not lines and line.strip().upper() == "SKIP":
            return ""
        if line == "END":
            break
        lines.append(line)
    return "\n".join(lines).strip()


def humanize_slot(slot_type: str) -> str:
    labels = {
        "ai_news_bite": "AI News Bite",
        "reflection": "Reflection",
        "explainer": "Explainer",
        "optional": "Optional",
    }
    return labels.get(slot_type, slot_type)


def prompt_yes_no(message: str, default: bool) -> bool:
    raw = input(message).strip().lower()
    if not raw:
        return default
    return raw in {"y", "yes"}


if __name__ == "__main__":
    main()
