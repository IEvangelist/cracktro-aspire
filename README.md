# cracktro-aspire

An interactive talk introducing [Aspire](https://aspire.dev): replace startup scripts, hardcoded ports and long setup READMEs with one AppHost, one command and one dashboard.

**Live:** https://ievangelist.github.io/cracktro-aspire/

## Presenting

- Left/Right or Space steps through a slide; Cmd/Alt+Left/Right changes slides.
- G opens the slide map, / searches.
- Link to any slide with `#<id>`. Slide ids and speaker notes are in [`site/slides.md`](site/slides.md).

## Run locally

Serve the `site` folder with any static server, for example:

```sh
npx serve site
```

Pushing to `main` deploys to GitHub Pages.

Built with the [cracktro](https://github.com/github/gh-aw/tree/main/.github/skills/cracktro) skill.

The OpenGraph card source is [`og/og.html`](og/og.html); it renders to `site/og.png` at 1200x630.
