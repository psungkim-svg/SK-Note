#!/usr/bin/env python3
"""SoonNote — SHA256SUMS.txt generator (excludes itself and the README)."""
import hashlib
from pathlib import Path
ROOT = Path(__file__).resolve().parent.parent
SKIP = {"SHA256SUMS.txt", "README_RELEASE.md"}
rows = []
for f in sorted(p for p in ROOT.rglob("*") if p.is_file()):
    rel = f.relative_to(ROOT)
    if str(rel) in SKIP or "__pycache__" in str(rel):
        continue
    rows.append(f"{hashlib.sha256(f.read_bytes()).hexdigest()}  {rel}")
(ROOT / "SHA256SUMS.txt").write_text("\n".join(rows) + "\n", encoding="utf-8")
print(f"wrote {len(rows)} entries")
