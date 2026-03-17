from __future__ import annotations

import json
import csv
from pathlib import Path


BASE_DIR = Path(__file__).resolve().parent
DRAFTS_DIR = BASE_DIR / "drafts"
CSV_PATH = DRAFTS_DIR / "drafts.csv"


def ensure_storage_dirs() -> None:
    DRAFTS_DIR.mkdir(parents=True, exist_ok=True)


def save_draft(payload: dict) -> Path:
    ensure_storage_dirs()
    stem = f"{payload['date']}_{payload['slot_type']}"
    json_path = DRAFTS_DIR / f"{stem}.json"
    prompt_path = DRAFTS_DIR / f"{stem}_prompt.txt"
    draft_path = DRAFTS_DIR / f"{stem}_draft.txt"

    json_path.write_text(json.dumps(payload, indent=2, ensure_ascii=False), encoding="utf-8")
    prompt_path.write_text(payload["prompt_text"], encoding="utf-8")
    if payload.get("final_draft"):
        draft_path.write_text(payload["final_draft"], encoding="utf-8")

    append_draft_csv(payload, json_path)
    return json_path


def append_draft_csv(payload: dict, json_path: Path) -> None:
    ensure_storage_dirs()
    exists = CSV_PATH.exists()
    with CSV_PATH.open("a", newline="", encoding="utf-8") as handle:
        writer = csv.writer(handle)
        if not exists:
            writer.writerow(
                [
                    "date",
                    "slot_type",
                    "weekly_theme",
                    "topic_hint",
                    "generation_mode",
                    "headline_preview",
                    "json_path",
                    "saved_at",
                ]
            )
        writer.writerow(
            [
                payload["date"],
                payload["slot_type"],
                payload["weekly_theme"],
                payload["topic_hint"],
                payload["generation_mode"],
                first_line(payload.get("final_draft") or payload["prompt_text"]),
                str(json_path),
                payload["saved_at"],
            ]
        )


def first_line(value: str) -> str:
    return value.strip().splitlines()[0][:160] if value.strip() else ""
