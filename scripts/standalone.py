"""Package a single offline copy of NeuroMAP using only Python's standard library."""
import base64
import json
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
OUTPUT = Path(sys.argv[1]) if len(sys.argv) > 1 else ROOT / "NeuroMAP.html"
MIME = {".woff2": "font/woff2", ".svg": "image/svg+xml", ".webp": "image/webp"}


def uri(file):
    encoded = base64.b64encode(file.read_bytes()).decode("ascii")
    return f"data:{MIME[file.suffix]};base64,{encoded}"


def build():
    assets = ROOT / "assets"
    media = {path.relative_to(assets).as_posix(): uri(path)
             for path in sorted(assets.rglob("*")) if path.suffix in (".svg", ".webp")}
    page = (ROOT / "index.html").read_text(encoding="utf-8")
    css = (ROOT / "style.css").read_text(encoding="utf-8")
    for font in (assets / "fonts").glob("*.woff2"):
        css = css.replace(f"assets/fonts/{font.name}", uri(font))
    page = re.sub(r'<link rel="stylesheet" href="style\.css(?:\?[^"]*)?">', lambda _: f"<style>{css}</style>", page)
    page = re.sub(r'  <link rel="preload".*\n', "", page)
    page = re.sub(r'href="assets/(brand/[^"]+\.svg)"', lambda m: f'href="{media[m[1]]}"', page)
    licenses = "\n".join(p.read_text(encoding="utf-8") for p in sorted(assets.rglob("*LICENSE.txt")))
    page = page.replace("</head>", "<!--\n" + licenses.replace("--", "—") + "\n-->\n</head>")
    page = page.replace("<body>", "<body>\n<script>window.embedded=" + json.dumps(media) + "</script>")
    def inline(match):
        code = (ROOT / match.group(1).split("?")[0]).read_text(encoding="utf-8")
        assert "</script" not in code.lower()
        return f"<script>\n{code}\n</script>"
    page = re.sub(r'<script src="([^"]+)"></script>', inline, page)
    assert 'rel="stylesheet"' not in page and '<script src=' not in page and 'href="assets/' not in page
    OUTPUT.write_text(page, encoding="utf-8")
    print(f"Wrote {OUTPUT} with {len(media)} images and logos.")


if __name__ == "__main__":
    build()
