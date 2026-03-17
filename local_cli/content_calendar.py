from __future__ import annotations

from dataclasses import dataclass
from datetime import date


@dataclass(frozen=True)
class CalendarEntry:
    day: str
    slot_type: str
    weekly_theme: str
    topic_hint: str
    hook: str
    closing_line: str


MARCH_2026 = {
    "2026-03-01": CalendarEntry("Sunday", "optional", "Where AI Is Moving", "Major AI release/update", "Another capability jump.", "This opens new options."),
    "2026-03-02": CalendarEntry("Monday", "ai_news_bite", "Where AI Is Moving", "AI agents in real workflows", "Agents are moving from demo to deployment.", "Less manual oversight."),
    "2026-03-03": CalendarEntry("Tuesday", "ai_news_bite", "Where AI Is Moving", "AI model improvements", "Context windows are expanding again.", "Longer thinking, fewer resets."),
    "2026-03-04": CalendarEntry("Wednesday", "ai_news_bite", "Where AI Is Moving", "AI integration in mainstream tools", "AI is becoming default, not optional.", "This changes expectations."),
    "2026-03-05": CalendarEntry("Thursday", "reflection", "Where AI Is Moving", "automation + coordination", "This week’s AI updates had one theme.", "Worth keeping an eye on."),
    "2026-03-06": CalendarEntry("Friday", "explainer", "Where AI Is Moving", "What AI agents actually mean", "Understanding this matters.", "Early, but direction is clear."),
    "2026-03-07": CalendarEntry("Saturday", "optional", "Where AI Is Moving", "Optional short post or rest", "", ""),
    "2026-03-08": CalendarEntry("Sunday", "optional", "AI for Work & Output", "AI productivity tool update", "More output, same input.", "This opens new options."),
    "2026-03-09": CalendarEntry("Monday", "ai_news_bite", "AI for Work & Output", "AI writing / documentation", "AI is getting better at long-form work.", "Worth keeping an eye on."),
    "2026-03-10": CalendarEntry("Tuesday", "ai_news_bite", "AI for Work & Output", "AI for solo workers", "One person can now coordinate more.", "This opens new options."),
    "2026-03-11": CalendarEntry("Wednesday", "ai_news_bite", "AI for Work & Output", "AI + scheduling / planning", "Less back-and-forth.", "Worth keeping an eye on."),
    "2026-03-12": CalendarEntry("Thursday", "reflection", "AI for Work & Output", "AI is reducing friction", "This week’s AI updates had one theme.", "Early, but direction is clear."),
    "2026-03-13": CalendarEntry("Friday", "explainer", "AI for Work & Output", "What automation vs delegation means", "Understanding this matters.", "Worth keeping an eye on."),
    "2026-03-14": CalendarEntry("Saturday", "optional", "AI for Work & Output", "Optional short news", "", ""),
    "2026-03-15": CalendarEntry("Sunday", "optional", "Access & Barriers", "AI tools becoming free / cheaper", "Entry barriers are dropping.", "This opens new options."),
    "2026-03-16": CalendarEntry("Monday", "ai_news_bite", "Access & Barriers", "AI for learning", "Learning loops are getting shorter.", "Worth keeping an eye on."),
    "2026-03-17": CalendarEntry("Tuesday", "ai_news_bite", "Access & Barriers", "AI multimodal tools", "Text, image, and audio are blending.", "This changes expectations."),
    "2026-03-18": CalendarEntry("Wednesday", "ai_news_bite", "Access & Barriers", "AI + decision support", "AI is influencing thinking, not just output.", "Worth keeping an eye on."),
    "2026-03-19": CalendarEntry("Thursday", "reflection", "Access & Barriers", "Ease of use is accelerating", "This week’s AI updates had one theme.", "Early, but direction is clear."),
    "2026-03-20": CalendarEntry("Friday", "explainer", "Access & Barriers", "What makes AI reliable vs unreliable", "Understanding this matters.", "Worth keeping an eye on."),
    "2026-03-21": CalendarEntry("Saturday", "optional", "Access & Barriers", "Optional post", "", ""),
    "2026-03-22": CalendarEntry("Sunday", "optional", "Guardrails & Direction", "AI safety update", "Speed vs control.", "Worth keeping an eye on."),
    "2026-03-23": CalendarEntry("Monday", "ai_news_bite", "Guardrails & Direction", "Policy / regulation news", "Rules are catching up.", "Worth keeping an eye on."),
    "2026-03-24": CalendarEntry("Tuesday", "ai_news_bite", "Guardrails & Direction", "AI hallucinations / limits", "AI still has boundaries.", "Early, but direction is clear."),
    "2026-03-25": CalendarEntry("Wednesday", "ai_news_bite", "Guardrails & Direction", "AI in enterprise", "Adoption is quiet but steady.", "Worth keeping an eye on."),
    "2026-03-26": CalendarEntry("Thursday", "reflection", "Guardrails & Direction", "AI is infrastructure now", "This week’s AI updates had one theme.", "Early, but direction is clear."),
    "2026-03-27": CalendarEntry("Friday", "explainer", "Guardrails & Direction", "What AI alignment means", "Understanding this matters.", "Worth keeping an eye on."),
    "2026-03-28": CalendarEntry("Saturday", "optional", "Guardrails & Direction", "Strongest news item", "", ""),
    "2026-03-29": CalendarEntry("Sunday", "optional", "Guardrails & Direction", "Strongest news item", "", ""),
    "2026-03-30": CalendarEntry("Monday", "ai_news_bite", "Guardrails & Direction", "Strongest news item", "This changes expectations.", "Worth keeping an eye on."),
    "2026-03-31": CalendarEntry("Tuesday", "reflection", "Guardrails & Direction", "After two months of tracking AI daily", "After two months of tracking AI daily…", "Worth keeping an eye on."),
}


def get_calendar_entry(target_date: date) -> CalendarEntry:
    key = target_date.isoformat()
    if key not in MARCH_2026:
        raise ValueError(f"No calendar entry configured for {key}")
    return MARCH_2026[key]
