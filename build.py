#!/usr/bin/env python3
"""SoonNote — minified single-file deploy build.

Reads index.html (the readable, annotated original) and writes index.min.html:
  * CSS is minified with esbuild
  * the inline JS is minified with terser (-c -m --toplevel --keep-fnames)
  * the CSP sha256 is recomputed for the minified inline script
The original index.html is never modified. The build refuses to run if it finds an
inline event handler in the markup.

Usage:  python3 tools/build.py
Requires: node with esbuild + terser (npm install esbuild terser)
"""
import base64, hashlib, re, subprocess, sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SRC = ROOT / "index.html"
OUT = ROOT / "index.min.html"
NODE_MODULES = Path("/home/user/node_modules")

def run(cmd, data):
    p = subprocess.run(cmd, input=data.encode("utf-8"), capture_output=True)
    if p.returncode != 0:
        sys.exit(f"FAILED: {' '.join(cmd)}\n{p.stderr.decode('utf-8', 'ignore')[:2000]}")
    return p.stdout.decode("utf-8")

def main() -> int:
    html = SRC.read_text(encoding="utf-8")

    # safety: no inline event handlers in MARKUP (terser --toplevel would break them).
    # Comments and JS string literals are ignored — only real HTML attributes count.
    markup = re.sub(r"<!--.*?-->", "", html, flags=re.S)
    markup = re.sub(r"<script>.*?</script>", "", markup, flags=re.S)
    markup = re.sub(r"<style>.*?</style>", "", markup, flags=re.S)
    if re.search(r"\son(click|change|input|load|error|submit)\s*=", markup):
        sys.exit("ABORT: inline event handler found — --toplevel is unsafe")

    # CSS
    css_m = re.search(r"<style>(.*?)</style>", html, re.S)
    css = css_m.group(1)
    css_min = run([str(NODE_MODULES / ".bin/esbuild"), "--loader=css", "--minify"], css)

    # inline JS blocks — v8.7.6-r2 부터 2개(먹통 자동복구 + 본 앱). 각각 따로 최소화한다.
    js_blocks = re.findall(r"<script>(.*?)</script>", html, re.S)
    # NOTE: --toplevel is deliberately NOT used: the app is a single inline script whose
    # top-level names are its API (APP_VER, render(), save(), L() ...). Terser mangles the
    # inner scope instead, which is safe and keeps the public names intact.
    js_mins = []
    for blk in js_blocks:
        js_mins.append(run(["node", str(NODE_MODULES / "terser/bin/terser"),
                            "-c", "-m", "--keep-fnames"], blk))
    js = "\n".join(js_blocks)
    js_min = "\n".join(js_mins)

    out = html
    out = out[:css_m.start(1)] + css_min + out[css_m.end(1):]
    # 각 인라인 스크립트를 '모두 찾아' 순서대로 치환 (한 번에 처리)
    matches = list(re.finditer(r"<script>(.*?)</script>", out, re.S))
    assert len(matches) == len(js_mins), f"script count mismatch {len(matches)} vs {len(js_mins)}"
    parts, last = [], 0
    for m, mn in zip(matches, js_mins):
        parts.append(out[last:m.start(1)]); parts.append(mn); last = m.end(1)
    parts.append(out[last:])
    out = "".join(parts)

    # CSP hashes for ALL minified inline scripts
    new_hashes = []
    for mn in js_mins:
        digest = hashlib.sha256(mn.encode("utf-8")).digest()
        new_hashes.append("sha256-" + base64.b64encode(digest).decode())
    new_hash = " ".join("'" + h + "'" for h in new_hashes)
    m_old = re.search(r"script-src 'self' ((?:'sha256-[^']+'\s*)+)", out)
    old_hash = m_old.group(1).strip()
    out = out.replace(old_hash, new_hash)
    OUT.write_text(out, encoding="utf-8")

    def kb(p): return f"{len(p.read_text(encoding='utf-8').encode('utf-8'))/1024:.0f} KB"
    print(f"CSS  {len(css)/1024:.0f} KB -> {len(css_min)/1024:.0f} KB")
    print(f"JS   {len(js)/1024:.0f} KB -> {len(js_min)/1024:.0f} KB")
    print(f"file {kb(SRC)} -> {kb(OUT)}")
    print(f"CSP  {old_hash[:20]}... -> {new_hash[:20]}...")
    return 0

if __name__ == "__main__":
    sys.exit(main())
