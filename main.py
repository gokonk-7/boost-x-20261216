#!/usr/bin/env python3
"""Same entry as main.ts, as a Python program (standard library only).

Writes entry.txt first, validates POSTS.json (1 to 4 distinct
@nurhamdani_96 post addresses, ids strictly increasing), copies it to the
output directory, reads the copy back and exits 0. No network.

Local run:
  MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out python3 main.py
"""
import json
import os
import re
import shutil
import sys

SLUG = "boost-x-daily-20261216-2000"
bot_dir = os.environ.get("MAKEFUN_BOT_DIR", "/bot")
output_dir = os.environ.get("MAKEFUN_OUTPUT_DIR", "/output")

os.makedirs(output_dir, exist_ok=True)
with open(os.path.join(output_dir, "entry.txt"), "w") as f:
    f.write(SLUG + "\n")

with open(os.path.join(bot_dir, "POSTS.json")) as f:
    posts = json.load(f).get("posts", [])
address = re.compile(r"^https://(x|twitter)\.com/nurhamdani_96/status/\d+$")
if (
    not 1 <= len(posts) <= 4
    or len(set(posts)) != len(posts)
    or not all(isinstance(p, str) and address.match(p) for p in posts)
):
    print("POSTS.json must list 1 to 4 distinct post addresses", file=sys.stderr)
    sys.exit(1)

post_ids = [int(p.split("/status/")[1]) for p in posts]
if len(set(post_ids)) != len(post_ids) or post_ids != sorted(post_ids):
    print("POSTS.json ids must be distinct and oldest first", file=sys.stderr)
    sys.exit(1)

shutil.copyfile(
    os.path.join(bot_dir, "POSTS.json"), os.path.join(output_dir, "POSTS.json")
)
with open(os.path.join(output_dir, "POSTS.json")) as f:
    if json.load(f).get("posts") != posts:
        print("the copied POSTS.json does not match", file=sys.stderr)
        sys.exit(1)
with open(os.path.join(output_dir, "entry.txt")) as f:
    if f.read() != SLUG + "\n":
        print("entry.txt does not hold the bounty slug", file=sys.stderr)
        sys.exit(1)
print(f"POSTS.json: {len(posts)} post(s) validated and copied")
