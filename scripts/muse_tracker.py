#!/usr/bin/env python3
"""Muse AI Local Tracker — inspect and summarize content engine runs."""
import json
import os
import sys

TRACKER_PATH = os.environ.get("MUSE_TRACKER_PATH", r"C:\heyyanixx-ai\muse-tracker.jsonl")

def main():
    path = sys.argv[1] if len(sys.argv) > 1 else TRACKER_PATH
    if not os.path.exists(path):
        print(f"No tracker file yet at {path}. Run your n8n workflow first!")
        return
    jobs = []
    with open(path, "r", encoding="utf-8") as f:
        for line in f:
            line = line.strip()
            if line:
                try:
                    jobs.append(json.loads(line))
                except json.JSONDecodeError:
                    pass
    print(f"=== Muse AI Tracker ({len(jobs)} runs) ===")
    for j in jobs[-15:]:
        print(f"[{j.get('status', '?')}] {j.get('job_id', '-')} | {j.get('topic', '-')} | {j.get('time', '-')}")

if __name__ == "__main__":
    main()
