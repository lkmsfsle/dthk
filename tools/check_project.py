#!/usr/bin/env python3
"""Static no-network project consistency checks for LớpBài."""
from __future__ import annotations

import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
ERRORS: list[str] = []


def require(condition: bool, message: str) -> None:
    if not condition:
        ERRORS.append(message)


def check_required_files() -> None:
    required = [
        "AGENTS.md",
        "README.md",
        "PROMPT_ONE_SHOT.md",
        "START_HERE_VI.md",
        "docs/01-kien-truc.md",
        "docs/14-appwrite-setup.md",
        "docs/15-auth-lifecycle.md",
        "docs/16-security-permissions-privacy.md",
        "docs/17-operations-backup-deployment.md",
        "appwrite/DATA_MODEL.md",
        "appwrite/PERMISSIONS_MATRIX.md",
        "appwrite/AUTH_FLOWS.md",
        "appwrite/ENVIRONMENT.md",
        "appwrite/QUOTA_BUDGET.md",
        "appwrite/IMPLEMENTATION_STATUS.md",
        "database/schema.sql",
    ]
    for rel in required:
        require((ROOT / rel).is_file(), f"Missing required file: {rel}")


def check_internal_markdown_links() -> None:
    pattern = re.compile(r"\[[^\]]*\]\(([^)]+)\)")
    for md in ROOT.rglob("*.md"):
        if any(part in {".git", "node_modules"} for part in md.parts):
            continue
        content = md.read_text(encoding="utf-8")
        for target in pattern.findall(content):
            target = target.strip().strip("<>")
            if not target or target.startswith(("https://", "http://", "mailto:", "#", "tel:")):
                continue
            target = target.split("#", 1)[0].split("?", 1)[0]
            if not target:
                continue
            candidate = (md.parent / target).resolve()
            try:
                candidate.relative_to(ROOT.resolve())
            except ValueError:
                ERRORS.append(f"Link escapes repository: {md.relative_to(ROOT)} -> {target}")
                continue
            require(candidate.exists(), f"Broken local link: {md.relative_to(ROOT)} -> {target}")


def check_auth_boundary() -> None:
    schema = (ROOT / "database/schema.sql").read_text(encoding="utf-8").lower()
    forbidden = ["pass_hash", "password_hash", "salt text", "create table sessions"]
    for token in forbidden:
        require(token not in schema, f"Auth-owned credential/session data found in SQLite profile schema: {token}")
    require("join_code_hash" in schema, "Class join code should be stored as a hash")
    require("secret_hash" in schema, "Assignment secret should be stored as a hash")
    require("device_token_hash" in schema, "Device token should be stored as a hash")
    require("storage_file_id" in schema, "Attempt files should use provider-neutral storage IDs")

    env_example = (ROOT / "apps/web/.env.example").read_text(encoding="utf-8")
    require("VITE_APPWRITE_API_KEY" not in env_example, "Appwrite API key must never be exposed as VITE env")
    require("VITE_TURNSTILE_SECRET" not in env_example, "Turnstile secret must never be exposed to browser")
    require("VITE_SMTP" not in env_example, "SMTP credentials must never be exposed to browser")


def check_architecture_alignment() -> None:
    architecture = (ROOT / "docs/01-kien-truc.md").read_text(encoding="utf-8").lower()
    readme = (ROOT / "README.md").read_text(encoding="utf-8").lower()
    require("appwrite cloud free" in architecture, "Architecture must declare Appwrite Cloud as primary backend")
    require("cloudflare pages" in architecture, "Architecture must declare static hosting target")
    require("chưa có" in readme and "auth screens" in readme, "README must disclose that cloud Auth/UI is not implemented yet")


def main() -> int:
    check_required_files()
    check_internal_markdown_links()
    check_auth_boundary()
    check_architecture_alignment()
    if ERRORS:
        for error in ERRORS:
            print(f"[FAIL] {error}")
        print(f"Project consistency: {len(ERRORS)} failure(s)")
        return 1
    print("[PASS] Project consistency — required docs, local links, auth boundary, env exposure and architecture alignment")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
