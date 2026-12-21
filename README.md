# moigematino.github.io

My personal site: articles first, then the things I've built. Plain, fast, free to run.

Built with [Astro](https://astro.build) from its blog starter; hosted (once published) on GitHub
Pages at https://moigematino.github.io. See [PLAN.md](PLAN.md) for the plan and
[docs/build-log/](docs/build-log/) for how it was built.

## Run it on your laptop

Needs Node 24 (pinned in `.node-version`; `fnm use` picks it up).

```sh
npm install
npm run dev       # live preview at http://localhost:4321, reloads as you edit
npm run build     # builds the site into dist/
npm run preview   # serves the built site, to check it as visitors will see it
```

## Where things are

| To change… | Edit |
|---|---|
| An article, or add one | `src/content/blog/<slug>.md` (images in `src/content/blog/images/`) |
| The Projects page | `src/data/projects.ts` |
| The intro on the home page | `src/pages/index.astro` |
| The About page | `src/pages/about.astro` |
| Your name, description, GitHub and LinkedIn links | `src/consts.ts` |
| Colours, font, spacing | `src/styles/global.css` |

### An article's front matter

```yaml
---
title: "The title"
description: "One sentence for the list on the home page and for link previews."
pubDate: 2026-12-22
tags: [ai, rag]
image: ./images/chart.png       # optional: the picture shown when the link is shared
draft: true                     # shows a "Draft" label; remove when published
canonicalURL: https://dev.to/…  # optional: only if the article first appeared elsewhere
---
```

The article's URL is `/blog/<file name without .md>/`.

## Look and feel

Quiet, with warmth: one column about 70 characters wide, Figtree for everything, black on white
with one deep-teal accent (`#0f6e68`; `#5cc8bd` in dark mode). Dark mode follows the reader's
device. No tracking, no JavaScript sent to the browser.

The Figtree font is under the SIL Open Font License (`public/fonts/Figtree-OFL.txt`).
