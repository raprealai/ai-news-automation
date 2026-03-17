from __future__ import annotations

from content_calendar import CalendarEntry


def build_prompt(entry: CalendarEntry, date_string: str, source_text: str) -> str:
    if entry.slot_type == "ai_news_bite" or entry.slot_type == "optional":
        return build_news_bite_prompt(entry, date_string, source_text)
    if entry.slot_type == "reflection":
        return build_reflection_prompt(entry, date_string, source_text)
    if entry.slot_type == "explainer":
        return build_explainer_prompt(entry, date_string, source_text)
    raise ValueError(f"Unsupported slot type: {entry.slot_type}")


def build_generation_prompt(entry: CalendarEntry, date_string: str, source_text: str) -> str:
    base = build_prompt(entry, date_string, source_text).rstrip()
    return (
        f"{base}\n\n"
        "Return the final finished post only.\n"
        "Do not add notes, analysis, labels, or extra explanation outside the post."
    )


def build_news_bite_prompt(entry: CalendarEntry, date_string: str, source_text: str) -> str:
    return f"""You are my AI news editor for AI for Everyday Pinoys.

Today context:
- Date: {date_string}
- Weekly theme: {entry.weekly_theme}
- Topic hint: {entry.topic_hint}
- Hook guidance: {entry.hook}
- Closing line guidance: {entry.closing_line}

Pick ONE news item from the text below that:
- shows a real AI capability or access change
- opens new options
- is relevant to everyday, non-technical users
- is not hype

Then write a Facebook post in this format:

🧠 AI News Bite
[Headline]

What happened:
(1-2 factual sentences)

What it actually means:
(2-4 simple sentences)

Why this matters for everyday users:
(1 short paragraph focused on access, effort, or possibilities, not money)

End with one neutral closing line.
Include: #aiforeverydaypinoys

Tone:
- calm
- newsroom-style
- no hype
- no selling
- simple English, light Taglish only if natural

Text:
{source_text}
"""


def build_reflection_prompt(entry: CalendarEntry, date_string: str, source_text: str) -> str:
    return f"""You are writing for AI for Everyday Pinoys.

Today context:
- Date: {date_string}
- Weekly theme: {entry.weekly_theme}
- Pattern angle: {entry.topic_hint}
- Hook guidance: {entry.hook}
- Closing line guidance: {entry.closing_line}

Based on the news items below, write a short reflection post.

Style:
- observational
- calm
- no hype
- no strong conclusions

Structure:
- 1 opening observation
- 2-3 sentences describing the pattern
- 1 line on what this might change over time

Include: #aiforeverydaypinoys

News items:
{source_text}
"""


def build_explainer_prompt(entry: CalendarEntry, date_string: str, source_text: str) -> str:
    return f"""You are writing for AI for Everyday Pinoys.

Today context:
- Date: {date_string}
- Weekly theme: {entry.weekly_theme}
- Explainer topic: {entry.topic_hint}
- Hook guidance: {entry.hook}
- Closing line guidance: {entry.closing_line}

Write a calm, simple explainer post about this topic:
{entry.topic_hint}

Use the news below as context only.

Style:
- calm
- clear
- non-technical
- no hype
- no selling

Structure:
- simple opening
- explain the concept in plain language
- connect it lightly to recent AI news
- soft close
- include #aiforeverydaypinoys

News context:
{source_text}
"""
