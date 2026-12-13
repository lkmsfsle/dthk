#!/usr/bin/env python3
"""Local, no-network preflight for LớpBài. Requires Python 3 and Node.js 22+ for core tests."""
from __future__ import annotations

import glob
import os
import shutil
import sqlite3
import subprocess
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
RESULTS: list[tuple[str, str, str]] = []


def report(name: str, status: str, detail: str = "") -> None:
    RESULTS.append((name, status, detail))
    suffix = f" — {detail}" if detail else ""
    print(f"[{status}] {name}{suffix}")


def run_command(name: str, command: list[str]) -> bool:
    try:
        result = subprocess.run(command, cwd=ROOT, text=True, check=False)
    except OSError as exc:
        report(name, "FAIL", str(exc))
        return False
    if result.returncode == 0:
        report(name, "PASS")
        return True
    report(name, "FAIL", f"exit code {result.returncode}")
    return False


def main() -> int:
    os.chdir(ROOT)
    print("LớpBài local preflight — không gọi mạng, không cần API key/credit")
    print(f"Root: {ROOT}\n")

    node = shutil.which("node")
    test_files = sorted(glob.glob(str(ROOT / "packages/core/test/*.test.ts")))
    if not node:
        report("Core tests", "SKIP", "Node.js chưa được cài; cần Node.js 22+")
    elif not test_files:
        report("Core tests", "SKIP", "Chưa có file test core")
    else:
        version = subprocess.run([node, "--version"], cwd=ROOT, capture_output=True, text=True)
        raw_version = version.stdout.strip().lstrip("v").split(".")[0]
        try:
            major = int(raw_version)
        except ValueError:
            major = 0
        if major < 22:
            report("Core tests", "FAIL", f"Node {version.stdout.strip() or 'unknown'}; yêu cầu Node 22+")
        else:
            run_command("Core tests", [node, "--experimental-strip-types", "--test", *test_files])

    schema_path = ROOT / "database/schema.sql"
    try:
        schema = schema_path.read_text(encoding="utf-8")
        with sqlite3.connect(":memory:") as db:
            db.executescript(schema)
        report("SQLite schema", "PASS", "schema chạy được trong database tạm")
    except Exception as exc:  # noqa: BLE001 - print safe local validation error
        report("SQLite schema", "FAIL", str(exc))

    python_files = sorted((ROOT / "tools").glob("*.py"))
    try:
        for file in python_files:
            source = file.read_text(encoding="utf-8")
            compile(source, str(file), "exec")
        report("Python syntax", "PASS", f"{len(python_files)} files")
    except Exception as exc:  # noqa: BLE001 - print safe local validation error
        report("Python syntax", "FAIL", str(exc))

    checker = ROOT / "tools/check_project.py"
    if checker.exists():
        run_command("Project consistency", [sys.executable, str(checker)])

    failed = sum(status == "FAIL" for _, status, _ in RESULTS)
    skipped = sum(status == "SKIP" for _, status, _ in RESULTS)
    passed = sum(status == "PASS" for _, status, _ in RESULTS)
    print(f"\nTổng kết: {passed} PASS · {failed} FAIL · {skipped} SKIP")
    print("Không kiểm tra frontend/browser thật vì repo hiện chưa có package manifest và app UI chạy được.")
    return 1 if failed else 0


if __name__ == "__main__":
    raise SystemExit(main())
