#!/usr/bin/env python3
"""SoonNote — inline-script CSP hash helper.

Whenever index.html's single inline <script> changes (any JS edit), the CSP
sha256 hash in the <meta> tag (and in _headers / DEPLOYMENT_HEADERS.txt) must be
recomputed. If it is not, hosts that send the CSP as an HTTP header will block
the app's only script and the screen stays blank/static.

Usage:
    python3 tools/patch_index.py            # checks and reports
    python3 tools/patch_index.py --write    # fixes the meta CSP + _headers + DEPLOYMENT_HEADERS.txt

Exit code 0 = consistent, 1 = mismatch (or mismatch found, when --write was not used).
"""
import base64
import hashlib
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
INDEX = ROOT / "index.html"


def inline_script_hash(html: str) -> str:
    blocks = re.findall(r"<script(?![^>]*\bsrc=)[^>]*>(.*?)</script>", html, re.S)
    if len(blocks) != 1:
        raise SystemExit(f"expected exactly 1 inline script, found {len(blocks)}")
    return "sha256-" + base64.b64encode(
        hashlib.sha256(blocks[0].encode("utf-8")).digest()
    ).decode()


def current_meta_hash(html: str):
    m = re.search(r"script-src 'self' '(sha256-[^']+)'", html)
    return m.group(1) if m else None


def main() -> int:
    write = "--write" in sys.argv[1:]
    html = INDEX.read_text(encoding="utf-8")
    want = inline_script_hash(html)
    have = current_meta_hash(html)

    print(f"computed : {want}")
    print(f"in <meta>: {have}")

    files = [INDEX]
    for name in ("_headers", "DEPLOYMENT_HEADERS.txt"):
        p = ROOT / name
        if p.exists():
            files.append(p)

    ok = have == want
    if not ok and write:
        for p in files:
            t = p.read_text(encoding="utf-8")
            if have and have in t:
                p.write_text(t.replace(have, want), encoding="utf-8")
                print(f"updated  : {p.relative_to(ROOT)}")
        html = INDEX.read_text(encoding="utf-8")
        have = current_meta_hash(html)
        ok = have == want

    print("RESULT   :", "OK" if ok else "MISMATCH — run: python3 tools/patch_index.py --write")
    return 0 if ok else 1


if __name__ == "__main__":
    raise SystemExit(main())
