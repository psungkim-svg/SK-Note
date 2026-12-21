#!/usr/bin/env python3
"""SoonNote — minified single-file deploy build.

Reads index.html (the readable, annotated original) and writes index.min.html:
  * CSS is minified with esbuild
  * the inline JS is minified with terser (-c -m --keep-fnames)
  * source and minified-page CSP hashes are checked separately
  * the Settings update timestamp is stamped in America/New_York time
  * source CSP metadata and host-header copies are repaired before building
Only the release timestamp and CSP metadata are changed in index.html; app logic is not rewritten.
The build refuses to run if it finds an inline event handler in the markup.

Usage:  python3 tools/build.py
Requires: node with esbuild + terser (npm install esbuild terser)
"""
import base64, hashlib, re, shutil, subprocess, sys
from datetime import datetime
from pathlib import Path
from zoneinfo import ZoneInfo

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

def stamp_update_time() -> str:
    """Stamp the visible release time in Philadelphia's local timezone."""
    text = SRC.read_text(encoding="utf-8")
    local = datetime.now(ZoneInfo("America/New_York"))
    stamp = local.strftime("%m/%d/%Y %H:%M:%S %Z") + " (필라델피아 기준)"
    updated, count = re.subn(
        r"const APP_UPDATED_AT=['\"]([^'\"]*)['\"]",
        lambda _m: "const APP_UPDATED_AT='" + stamp + "'",
        text,
        count=1,
    )
    if count != 1:
        sys.exit("FAILED: expected one APP_UPDATED_AT constant in index.html")
    SRC.write_text(updated, encoding="utf-8")
    return stamp

def csp_hash_for(path: Path) -> str:
    html = path.read_text(encoding="utf-8")
    blocks = re.findall(r"<script(?![^>]*\bsrc=)[^>]*>(.*?)</script>", html, re.S)
    if len(blocks) != 1:
        sys.exit(f"FAILED: expected exactly 1 inline script in {path.name}, found {len(blocks)}")
    digest = hashlib.sha256(blocks[0].encode("utf-8")).digest()
    return "sha256-" + base64.b64encode(digest).decode()

def declared_csp_hash(path: Path):
    text = path.read_text(encoding="utf-8")
    m = re.search(r"script-src 'self' '(sha256-[^']+)'", text)
    return m.group(1) if m else None

def verify_release_csp() -> None:
    for path in (SRC, OUT):
        actual, declared = csp_hash_for(path), declared_csp_hash(path)
        if actual != declared:
            sys.exit(f"FAILED: CSP hash mismatch in {path.name}: script={actual}, policy={declared}")
    source_hash = csp_hash_for(SRC)
    source_html = SRC.read_text(encoding="utf-8")
    app_version = re.search(r"const APP_VER=['\"]([^'\"]+)['\"]", source_html)
    sw_path = ROOT / "sw.js"
    if not sw_path.exists():
        sys.exit("FAILED: sw.js is required for a release build")
    sw_version = re.search(r"const VERSION\s*=\s*['\"]([^'\"]+)['\"]", sw_path.read_text(encoding="utf-8"))
    if not app_version or not sw_version or app_version.group(1) != sw_version.group(1):
        sys.exit("FAILED: APP_VER in index.html and VERSION in sw.js must match")
    for name in ("_headers", "DEPLOYMENT_HEADERS.txt"):
        path = ROOT / name
        if path.exists():
            declared = declared_csp_hash(path)
            if declared and declared != source_hash:
                sys.exit(f"FAILED: CSP hash mismatch in {name}: index.html={source_hash}, policy={declared}")

def main() -> int:
    # Generate the Settings timestamp in the user's requested Philadelphia timezone.
    release_time = stamp_update_time()
    print(f"Philadelphia update timestamp: {release_time}")
    # Never emit a release from stale CSP metadata. Update the source page and
    # host-header policies first; this is the hash gate that the 8.8.6 release
    # previously missed. build.py then writes a separate hash for index.min.html.
    patcher = ROOT / "tools" / "patch_index.py"
    if not patcher.exists():
        sys.exit("FAILED: tools/patch_index.py is required before building")
    subprocess.run([sys.executable, str(patcher), "--write"], check=True)
    html = SRC.read_text(encoding="utf-8")

    # safety: no inline event handlers in MARKUP (they are incompatible with minified bindings).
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
    verify_release_csp()
    print("CSP gate: source, minified page, and host headers are consistent")

    def kb(p): return f"{len(p.read_text(encoding='utf-8').encode('utf-8'))/1024:.0f} KB"
    print(f"CSS  {len(css)/1024:.0f} KB -> {len(css_min)/1024:.0f} KB")
    print(f"JS   {len(js)/1024:.0f} KB -> {len(js_min)/1024:.0f} KB")
    print(f"file {kb(SRC)} -> {kb(OUT)}")
    print(f"CSP  {old_hash[:20]}... -> {new_hash[:20]}...")
    return 0

if __name__ == "__main__":
    sys.exit(main())
