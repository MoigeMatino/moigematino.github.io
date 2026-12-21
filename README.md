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

A terminal, made for reading. Everything is set in JetBrains Mono, about 70 characters a line. The
header is a shell prompt (`agatha@makori:~/projects$`), each page opens with the command that
"shows" it (`$ whoami`, `$ ls -t writing/`, `$ cat writing/<slug>.md`), article headings keep their
`##`, lists use `-`, and labels sit in brackets (`[draft]`, `[merged]`).

Colours come from the Dracula theme in dark mode and Alucard, Dracula's official light theme, in
light mode; the reader's device setting picks. They follow Dracula's own roles: green for the user
in the prompt, purple for the path and headings, pink for `$`, `#` and `##`, cyan for links, orange
for statuses. Dracula's grey-blue "comment" colour is too faint for text (3.0:1 against the
background), so it's used only for decorative lines; dates and summaries use a lighter tint
(`#a1abcf`, 6.3:1). Code blocks use Shiki's `dracula` theme in dark mode and `github-light` in
light mode (Shiki has no Alucard theme). No tracking, no JavaScript sent to the browser.

The shell command lines are decoration: screen readers skip them, because the heading or text after
each one says the same thing in words.

JetBrains Mono is under the SIL Open Font License (`public/fonts/JetBrainsMono-OFL.txt`).
