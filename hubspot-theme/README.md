# Skillwell 2027 — HubSpot theme

Real HubL source for the 2027 site rebuild, converted from the single-file
HTML mockup at `public/2027-website-staging/`. **Homepage only, v1** — the
other ~16 pages (use cases, platform pages, resources/blog) haven't been
converted yet.

## Status

- `templates/layouts/base.html` — base layout: nav, footer, font/CSS/JS
  includes. Nav and footer are inlined here rather than split into their own
  editable modules — fast to ship, but if marketing wants to edit menu items
  without a developer, pull them into modules next.
- `templates/home.html` — the homepage, extends the base layout.
- `modules/stat-strip.module/` — one real custom module (field-driven, with
  `fields.json`/`meta.json`), proving out the module-authoring pattern. The
  rest of the homepage is inline HubL rather than further modularized, since
  most of it is genuinely one-off homepage content, not reused elsewhere yet.
- `css/main.css`, `js/main.js` — full site stylesheet and homepage-scoped JS,
  ported from the mockup. Fonts (Lora/Krub/JetBrains Mono) load from Google
  Fonts instead of the mockup's inlined base64 `@font-face` blocks — that
  inlining was only needed for the single-file-artifact constraint.
- `images/` — real image files (logos, team headshots, GIFs), decoded/copied
  out of the mockup's base64 assets. HubSpot assets should be real files, not
  inlined base64.
- **Not converted**: the customer-stories/case-study section. The source has
  ~20 inlined base64 customer photos that need to become real uploaded image
  assets before it's a real module — flagged in `templates/home.html` as a
  comment rather than guessed at.
- **Placeholders, by design**: the "Book a demo" HubSpot Meetings embed in the
  demo section is a dashed-border placeholder box, same pattern as the Demio
  and podcast/Spotify embeds in the Resources mockup. Swap in the real embed
  code once those are built in HubSpot.

## Why there's no "push and HubL just appears" yet

HubL only renders inside HubSpot's own CMS engine — it can't be served as
plain files by GitHub Pages. `scripts/flatten_hubl_preview.py` (run
automatically by `.github/workflows/deploy.yml` on every push) resolves the
small set of HubL tags this theme actually uses and writes a static preview
to `public/hubl-preview/home/`, so it rides along with the existing GitHub
Pages deploy for quick visual review.

That flattener is **not a real HubL interpreter** — it's a handful of regex
substitutions tailored to exactly the tags used here (`extends`/`block`,
`get_asset_url`, one `module` call, `page_meta.*`, the two
`standard_*_includes` vars). It'll break the moment the theme uses a HubL
feature it doesn't know about. Treat its output as "does this look right,"
not "does this actually work" — module field wiring, the real dynamic blog
loop, and real form/embed behavior can only be verified in an actual
HubSpot CMS environment.

## Before a real HubSpot deploy

1. Create a free HubSpot CMS developer test account at developers.hubspot.com
   (no paid CMS Hub tier needed for a sandbox).
2. Install `@hubspot/cli`, run `hs init` to generate `hubspot.config.yml` with
   a Personal Access Key for that portal, `hs auth` to connect it.
3. `hs upload hubspot-theme skillwell_2027` to push this theme folder up and
   see it render for real — this is the only way to catch real HubL bugs.
4. Once that's validated, add a GitHub Actions job that runs `hs upload` on
   push (same shape as the existing `deploy` job in `deploy.yml`), authenticated
   via a Personal Access Key stored as a repo secret. Worth running two: a
   `staging` branch targeting a sandbox/test portal, `main` targeting
   production — mirroring the Staging?/Live? push ritual used elsewhere.
5. Validate `theme.json` and the module `meta.json`/`fields.json` schemas
   against HubSpot's current developer docs before relying on them — these
   were written from general knowledge of the format and haven't been checked
   against a live portal.
