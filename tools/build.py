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
import base64, hashlib, re, shutil, subprocess, sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SRC = ROOT / "index.html"
OUT = ROOT / "index.min.html"
# Find tools installed beside the release, one folder above it, or on PATH.
# This avoids relying on a hard-coded path from the original author's computer.
_candidates = [p / "node_modules" for p in (ROOT, *ROOT.parents)]
NODE_MODULES = next((p for p in _candidates if (p / ".bin" / "esbuild").exists() and (p / "terser" / "bin" / "terser").exists()), None)
ESBUILD = str(NODE_MODULES / ".bin" / "esbuild") if NODE_MODULES else shutil.which("esbuild")
TERSER = str(NODE_MODULES / "terser" / "bin" / "terser") if NODE_MODULES else shutil.which("terser")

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

    if not ESBUILD or not TERSER:
        sys.exit("FAILED: install Node.js packages first: npm install esbuild terser")

    # CSS
    css_m = re.search(r"<style>(.*?)</style>", html, re.S)
    css = css_m.group(1)
    css_min = run([ESBUILD, "--loader=css", "--minify"], css)

    # inline JS (there is exactly one inline <script>)
    js_m = re.search(r"<script>(.*?)</script>", html, re.S)
    js = js_m.group(1)
    # NOTE: --toplevel is deliberately NOT used: the app is a single inline script whose
    # top-level names are its API (APP_VER, render(), save(), L() ...). Terser mangles the
    # inner scope instead, which is safe and keeps the public names intact.
    js_min = run(["node", TERSER, "-c", "-m", "--keep-fnames"], js)

    out = html
    out = out[:css_m.start(1)] + css_min + out[css_m.end(1):]
    # re-find script span (offsets shifted)
    js_m2 = re.search(r"<script>(.*?)</script>", out, re.S)
    out = out[:js_m2.start(1)] + js_min + out[js_m2.end(1):]

    # CSP hash for the minified script
    digest = hashlib.sha256(js_min.encode("utf-8")).digest()
    new_hash = "sha256-" + base64.b64encode(digest).decode()
    old_hash = re.search(r"script-src 'self' '(sha256-[^']+)'", out).group(1)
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
