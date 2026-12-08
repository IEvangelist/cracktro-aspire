---
deck: site
slides: site/slides.md
serve: site
url: https://ievangelist.github.io/cracktro-aspire/
people: mascots
engines: workflow
visualization: editorial
---

# Cracktro deck layout

Deck layout for the cracktro skill (`.agents/skills/cracktro/setup.md`); update when deployment changes.

## Docs system

None. `site/` is a static folder deployed as is.

## Deployment

`.github/workflows/pages.yml` uploads `site/` to GitHub Pages on pushes to `main`.

## Preview

`python -m http.server 4329 --bind 127.0.0.1 --directory site`, then open `http://127.0.0.1:4329/`.

## People

`people: mascots`: every person in the deck is the mona or ducky mascot; no GitHub logins or avatars.

## Integrations

- Captions, JSON-LD and the slide index: not wired (no build step).
- Voice track, tests and data refresh: not available.

## Before publishing

Merge to `main`; the Pages workflow deploys. Canonical, Open Graph and Twitter URLs in `site/index.html` must
match `url` above.
