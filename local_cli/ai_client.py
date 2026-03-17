from __future__ import annotations

import json
import os
import urllib.error
import urllib.request


def has_openai_config() -> bool:
    return bool(os.getenv("OPENAI_API_KEY"))


def generate_with_openai(prompt_text: str) -> str:
    api_key = os.getenv("OPENAI_API_KEY")
    if not api_key:
        raise RuntimeError("OPENAI_API_KEY is not set")

    model = os.getenv("OPENAI_MODEL", "gpt-4.1-mini")
    payload = {
        "model": model,
        "messages": [
            {
                "role": "system",
                "content": (
                    "You write calm, newsroom-style social posts for AI for Everyday Pinoys. "
                    "Return the final post text only."
                ),
            },
            {
                "role": "user",
                "content": prompt_text,
            },
        ],
        "temperature": 0.4,
    }
    request = urllib.request.Request(
        "https://api.openai.com/v1/chat/completions",
        data=json.dumps(payload).encode("utf-8"),
        headers={
            "Authorization": f"Bearer {api_key}",
            "Content-Type": "application/json",
        },
        method="POST",
    )

    try:
        with urllib.request.urlopen(request, timeout=60) as response:
            raw = response.read().decode("utf-8")
    except urllib.error.HTTPError as exc:
        body = exc.read().decode("utf-8", errors="replace")
        raise RuntimeError(f"OpenAI request failed: {exc.code} {body}") from exc
    except urllib.error.URLError as exc:
        raise RuntimeError(f"OpenAI request failed: {exc.reason}") from exc

    parsed = json.loads(raw)
    return parsed["choices"][0]["message"]["content"].strip()
