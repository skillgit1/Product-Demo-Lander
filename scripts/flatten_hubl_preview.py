#!/usr/bin/env python3
"""
Flattens the HubL theme's homepage into a static HTML preview, since HubL
only renders inside HubSpot's own CMS engine — it can't be served as-is by
GitHub Pages. This is NOT a general HubL interpreter; it only understands the
small set of tags actually used in this theme (extends/block, get_asset_url,
one module call, two page_meta vars, the two standard_*_includes vars).

Treat the output as "does this look right," not "does this actually work" —
module field wiring, the real blog loop, and real form behavior can only be
verified in an actual HubSpot CMS test portal.

Usage: python3 scripts/flatten_hubl_preview.py
Writes: public/hubl-preview/home/index.html (+ copies css/js/images alongside)
"""
import re
import shutil
from pathlib import Path

REPO_ROOT = Path(__file__).resolve().parent.parent
THEME = REPO_ROOT / "hubspot-theme"
OUT_DIR = REPO_ROOT / "public" / "hubl-preview" / "home"

PLACEHOLDER_TITLE = "Skillwell: Verified skills training"
PLACEHOLDER_DESC = "Skillwell is the immersive, adaptive training platform that proves skills changed, not just that training happened."


def resolve_asset_urls(html: str) -> str:
    """get_asset_url('../images/x.png') -> relative path from the output dir."""
    def repl(m):
        rel = m.group(1)  # e.g. ../images/trust-logos/amazon.png
        # theme-relative path (strip the leading ../ since templates live one
        # level under hubspot-theme/, same depth our output dir mirrors)
        theme_rel = rel[3:] if rel.startswith("../") else rel
        return theme_rel
    return re.sub(r"\{\{\s*get_asset_url\('([^']+)'\)\s*\}\}", repl, html)


def render_stat_strip_module() -> str:
    module_html = (THEME / "modules" / "stat-strip.module" / "module.html").read_text()
    import json
    fields = json.loads((THEME / "modules" / "stat-strip.module" / "fields.json").read_text())
    tiles = fields[0]["default"]

    m = re.search(r"\{%\s*for tile in module\.tiles\s*%\}(.*?)\{%\s*endfor\s*%\}", module_html, re.S)
    row_tpl = m.group(1)
    rows = []
    for tile in tiles:
        row = row_tpl
        row = row.replace("{{ tile.accent_color.color }}", tile["accent_color"]["color"])
        row = row.replace("{{ tile.heading }}", tile["heading"])
        row = row.replace("{{ tile.number }}", str(tile["number"]))
        row = row.replace("{{ tile.suffix }}", tile["suffix"])
        row = row.replace("{{ tile.description }}", tile["description"])
        rows.append(row)
    return module_html[:m.start()] + "".join(rows) + module_html[m.end():]


def main():
    base = (THEME / "templates" / "layouts" / "base.html").read_text()
    home = (THEME / "templates" / "home.html").read_text()

    # strip the template-type front-matter comment + {% extends %} line
    home = re.sub(r"^<!--.*?-->\s*\{%\s*extends[^%]+%\}\s*", "", home, flags=re.S)

    m = re.search(r"\{%\s*block page_content\s*%\}(.*)\{%\s*endblock\s*%\}\s*$", home, re.S)
    page_content = m.group(1)

    # inline the stat-strip module call
    page_content = re.sub(
        r'\{%\s*module "stats" path="\.\./modules/stat-strip\.module"\s*%\}',
        render_stat_strip_module(),
        page_content,
    )

    out = re.sub(
        r"\{%\s*block page_content\s*%\}\{%\s*endblock\s*%\}",
        page_content,
        base,
    )

    out = out.replace("{{ page_meta.html_title }}", PLACEHOLDER_TITLE)
    out = out.replace("{{ page_meta.meta_description }}", PLACEHOLDER_DESC)
    out = out.replace(
        '<meta name="description"',
        '<meta name="robots" content="noindex, nofollow, noarchive">\n  <meta name="description"',
    )
    out = out.replace("{{ standard_header_includes }}", "<!-- standard_header_includes: HubSpot-injected, not previewable here -->")
    out = out.replace("{{ standard_footer_includes }}", "<!-- standard_footer_includes: HubSpot-injected, not previewable here -->")
    out = resolve_asset_urls(out)

    OUT_DIR.mkdir(parents=True, exist_ok=True)
    (OUT_DIR / "index.html").write_text(out)

    for folder in ("css", "js", "images"):
        dest = OUT_DIR / folder
        if dest.exists():
            shutil.rmtree(dest)
        shutil.copytree(THEME / folder, dest)

    print(f"Wrote flattened preview to {OUT_DIR / 'index.html'}")


if __name__ == "__main__":
    main()
