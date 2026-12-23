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
canonicalURL: https://dev.to/…  # optional: only if the article first appeared elsewhere;
                                 # the article then says "first published on DEV" and links there
---
```

The article's URL is `/blog/<file name without .md>/`.

## Look and feel

A terminal window made of frosted glass, floating over a city-at-night wallpaper. Everything is set
in JetBrains Mono, about 70 characters a line. The window's title bar is a shell prompt
(`agatha@makori:~/projects$`), each page opens with the command that "shows" it (`$ whoami`,
`$ ls -t writing/`, `$ cat writing/<slug>.md`), article headings keep their `##`, lists use `-`, and
labels sit in brackets (`[draft]`, `[merged]`). The only cursor is in the title bar's prompt,
never in the page content.

**Window controls** (the three dots in the title bar) all do what their colour means on a Mac:

| Dot | Does | Without JavaScript |
|---|---|---|
| red, close | goes back to the home page (greyed out on the home page) | works: it's a plain link |
| yellow, minimise | the window is poured into the "restore window" button (a genie effect, like a Mac); the button or Esc pours it back out | hidden |
| green, zoom | reading mode: a solid, slightly wider window, remembered between pages | hidden |

Each has a label for screen readers and a tooltip; the symbols (× − +) show when you point at or
tab to them. Their colours are at least 3.3:1 against the title bar.

**Colours:** Tokyo Night Day (light) is the default for everyone; the command in the title bar,
`$ theme --dark` (or `$ theme --light`), switches to Tokyo Night (dark), and the choice is remembered in the browser.
Without JavaScript the site stays light. Restraint: neutrals plus one accent. Blue is for links (and the prompt's path); headings are
the text colour, a step brighter or deeper; the `$`, `#` and `##` marks are a quiet grey-violet; the
green `agatha@makori` is the one signature splash. All text is at least 4.5:1 against the glass,
measured over every leaf colour of the wallpaper. Code blocks use Shiki's `tokyo-night` theme
(dark) and `github-light` (light).

**Window controls** (the three dots in the title bar) all do what their colour means on a Mac:

| Dot | Does | Without JavaScript |
|---|---|---|
| red, close | goes back to the home page (greyed out on the home page) | works: it's a plain link |
| yellow, minimise | the window is poured into the "restore window" button (a genie effect, like a Mac); the button or Esc pours it back out | hidden |
| green, zoom | reading mode: a solid, slightly wider window, remembered between pages | hidden |

Each has a label for screen readers and a tooltip; the symbols (× − +) show when you point at or
tab to them. Their colours are at least 3.3:1 against the title bar.

**Colours:** Tokyo Night Day (light) is the default for everyone; the command in the title bar,
`$ theme --dark` (or `$ theme --light`), switches to Tokyo Night (dark), and the choice is remembered in the browser.
Without JavaScript the site stays light. Roles follow the theme: green for the user in the prompt, blue for the path and headings,
magenta for `$`, `#` and `##`, cyan for links, orange for statuses. Tokyo Night Day's accents are
darkened (same hues), and each theme's "comment" grey is used only for decoration, so all text is
at least 4.5:1 against the glass, measured over every leaf colour. Code blocks use
Shiki's `tokyo-night` theme (dark) and `github-light` (light).

**Leaf wallpaper** (`src/components/LeafWallpaper.astro`): a botanical print drawn on a canvas.
Leafy stems grow in from every edge in two layers (pale leaves behind, crisper ones in front) on
a paper colour, with fine film grain over it (`public/grain.svg`, from `node scripts/grain.mjs`).
Sage and eucalyptus greens by day with the odd ochre or terracotta leaf; deep forest greens at
night. The same print every visit (a fixed seed), scaled to the screen.

- **Idle:** a slow breeze rolls across the leaves.
- **Pointer:** brushes the leaves: they swing away from it and are dragged the way it moves,
  harder the faster it goes.
- **Click or tap the wallpaper:** a gust ripples outwards, and the nearest leaf snaps off, tumbles
  down the screen and grows back seven seconds later. Now and then a leaf falls on its own.
- **Minimise or restore the window:** it pushes air as it lands in the dock or springs out, and a
  gust from the dock rustles the leaves in a wave up the screen.
- Still for "reduce motion"; it pauses when the tab is hidden and while the window's genie
  animation plays. The pale back layer and the stems are painted once and reused; only the front
  leaves are drawn each frame.

The leaf colours are chosen so every kind of text on the glass passes 4.5:1 even over the
darkest leaf (by day) or the lightest (by night).

**Glass:** 50% see-through in both modes, blurred 10px with extra saturation, with a faint
diagonal sheen and an iOS-style lit rim: a 1px edge that's bright at the top left and fades round
the window. Readers who turn on "reduce transparency", and browsers without backdrop blur, get a
solid panel.

**The prompt types each move:** arriving on a page, the title bar's prompt starts at the folder you
came from and types the real command (`cd writing`, `cd ../projects`, `cd ~`), "presses enter", and
the path updates; the cursor then keeps blinking, like an idle terminal. Within the same folder it only
blinks. No cursor without JavaScript or with "reduce motion". The path is also a breadcrumb: `~`
goes home and the folder after it goes to its section.

The shell command lines are decoration: screen readers skip them, because the heading or text after
each one says the same thing in words. No tracking, no JavaScript sent to the browser.

JetBrains Mono is under the SIL Open Font License (`public/fonts/JetBrainsMono-OFL.txt`).

## Publishing

The site is live at https://moigematino.github.io. Changes go through pull requests:

1. Make the change on a branch, push it, and open a pull request into `main`.
2. GitHub builds the site for the pull request (the `build` check). It must pass before merging.
3. Merging publishes it: `.github/workflows/deploy.yml` builds `main` and deploys it to GitHub
   Pages in about a minute.

`main` is protected, so nothing reaches the live site without a pull request. Articles marked
`draft: true` show in `npm run dev` but are left out of the published site; remove the line to
publish one.
