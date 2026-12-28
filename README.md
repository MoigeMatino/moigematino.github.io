# moigematino.github.io

My personal site: articles first, then the things I've built. Plain, fast, free to run.

Built with [Astro](https://astro.build) from its blog starter; hosted on GitHub Pages at
https://moigematino.github.io. See [PLAN.md](PLAN.md) for the plan and
[docs/build-log/](docs/build-log/) for how it was built.

## Contents

- [Run it on your laptop](#run-it-on-your-laptop)
- [Where things are](#where-things-are)
- [Look and feel](#look-and-feel)
- [Publishing](#publishing)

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

A terminal window made of frosted glass, floating over a leaf wallpaper. Text is set in JetBrains
Mono, about 70 characters a line; page titles in Fraunces, a soft serif. The window's title bar is a shell prompt
(`agatha@makori:~/projects$`), each page opens with the command that "shows" it (`$ whoami`,
`$ ls -t writing/`, `$ cat writing/<slug>.md`), article headings keep their `##`, lists use `-`, and
project statuses are small indicator lights (`● MERGED`, `● IN REVIEW`). The steady cursor is in
the title bar's prompt; the home page's typed greeting has its own, which fades once it's done.

**Window controls** (the three dots in the title bar) all do what their colour means on a Mac:

| Dot | Does | Without JavaScript |
|---|---|---|
| red, close | goes back to the home page (greyed out on the home page) | works: it's a plain link |
| yellow, minimise | the window is poured into the "restore window" button (a genie effect, like a Mac); the button or Esc pours it back out | hidden |
| green, zoom | reading mode: a solid, slightly wider window, remembered between pages | hidden |

Each has a label for screen readers and a tooltip; the symbols (× − +) show when you point at or
tab to them. Their colours are at least 3.3:1 against the title bar.

**Colours and type:** warm paper and charcoal by day (the default for everyone), charcoal and warm
off-white by night; the command in the title bar, `$ theme --dark` (or `$ theme --light`),
switches, and the choice is remembered in the browser. Without JavaScript the site stays light.
Restraint: neutrals plus two accents taken from the leaves. Green is for links (and the prompt's
path), orange for the prompt's user and the `$`, `#` and `##` marks; headings are the text colour,
a step deeper or brighter. Every text colour is at least 4.5:1 against the glass, measured over
the paper and every leaf colour (marks, which are decoration, at least 3:1). Text is JetBrains
Mono; page titles are Fraunces, a soft serif (both self-hosted, SIL Open Font License). Code
blocks use Shiki's `github-light` (light) and `vitesse-dark` (dark) themes.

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

**Fairy lights** (`src/components/FairyLights.astro`), from 1 December to 6 January: a dotted wire
hung inside the window under the folders, with pixel-glow bulbs that swing like pendulums when the
pointer passes over them (or a finger taps them), and all together on `rustle`. They hang still for
"reduce motion", and the animation only runs while a bulb is moving.

**Glass:** a 20% tint blurred 4px by day (the text colours are tuned so they pass over any leaf),
a 50% tint blurred 10px by night, both with extra saturation, with a faint
diagonal sheen and an iOS-style lit rim: a 1px edge that's bright at the top left and fades round
the window. Readers who turn on "reduce transparency", and browsers without backdrop blur, get a
solid panel.

**The prompt types each move:** arriving on a page, the title bar's prompt starts at the folder you
came from and types the real command (`cd writing`, `cd ../projects`, `cd ~`), "presses enter", and
the path updates; the cursor then keeps blinking, like an idle terminal. Within the same folder it only
blinks. No cursor without JavaScript or with "reduce motion". The path is also a breadcrumb: `~`
goes home and the folder after it goes to its section.

**The prompt opens a terminal:** click after the `$` (or press `/`) and a drawer opens under the
title bar, with its own prompt line and the cursor already in it. On a first visit the title bar
suggests `help` in faded text, with "← try typing here". Each command is one scene: the screen
clears, the answer arrives line by line, and a line of story types itself out, ending with the next
command as a button. That's **the trail**, seven steps (`whoami` → `stack` → `projects` →
`ls writing` → `uptime` → `coffee` → `sudo hire agatha`), shown as seven leaves that fill in;
clicking a filled leaf replays its scene. `trail` shows where you are; coming back, or at the end,
you can carry on or start over (`trail --restart`), which regrows the leaves and keeps whatever you
earned along the way. Hidden commands are an **easter-egg hunt**: `help` hints that some files
are hidden too, `ls -a` shows `.easter-eggs`, and `cat .easter-eggs` shows how many have been found,
with a hint for each one still missing. Finds are kept across visits; the list (and so the total)
is `EGGS` in `terminal.ts`. `coffee` is a running joke: each cup offers a **☕ refill?**, the
seventh is a confession (coffee doesn't keep Agatha up), earns a barista badge and unlocks `tea`,
which alternates hibiscus and yerba mate. The badge is kept across visits. Three eggs are about Agatha herself: `bake` (cakes, or
cinnamon rolls), `hike` (Kimakia Falls) and `man agatha`, whose BUGS section changes
once the coffee secret is out. Seven are for developers: `git blame`, `import this`,
`make sandwich` (and `sudo make sandwich`), `sl`, `ping agatha`, `fortune` (famous lines from computing, with their sources) and `train agatha`
(a line from a tweet by @basedsaraconnor). The last egg isn't in the terminal: the Konami
code (↑ ↑ ↓ ↓ ← → ← → B A), typed anywhere outside a text field, turns the wallpaper to autumn for a
minute, and finding every egg unlocks `theme --autumn` (off again with `theme --green`). Finishing it unlocks `rustle`: a gale that snaps the
leaves off and streams them across the whole screen, over the window too, before they grow back.
The prompt line suggests the next command in faded text: Tab or → takes it, Enter on an empty line
runs it (never `rustle`: the gale only runs when you mean it). A typo gets a correction, as zsh
does: `correct 'stak' to 'stack'? [y/N]`, where no is the default. `sudo hire agatha` ends by asking `Open LinkedIn in a new tab to say hello? [Y/n]`. ↑ and ↓
go through history, Esc closes. It's optional: every page is reachable by the normal links, and
without JavaScript none of it shows. Commands live in `src/scripts/terminal.ts`; the story is its
`TRAIL` list; the gale is in `LeafWallpaper.astro`.

**A 404 that answers like a shell:** `cd: no such file or directory: ~/the/address`, then `ls ~`
with the real folders. The footer ends with a different line on each page, like a shell's message
of the day; every one is true of the site.

**The greeting types itself:** the first time the home page opens in a visit, `whoami` is typed
after the `$`, then its answer, "Hi, I'm Agatha.", types out letter by letter with a block cursor,
which blinks twice and fades. About 1.7 seconds in all. Screen readers get the whole heading at
once, the hidden letters keep their space so nothing below moves, and it runs before the first
paint so the heading never flashes. Later visits to the home page in the same visit, "reduce
motion" and no JavaScript show it at once.

The shell command lines are decoration: screen readers skip them, because the heading or text after
each one says the same thing in words. No tracking, and only small scripts: the wallpaper, the
window controls, the theme command, the typing and the terminal.

JetBrains Mono is under the SIL Open Font License (`public/fonts/JetBrainsMono-OFL.txt`).

**Pull quotes** in articles: a sentence already in the article, set large like a newspaper's sound
bite. Put it on its own line in the Markdown, a couple of paragraphs after the sentence:

```html
<aside class="pull-quote" aria-hidden="true">The sentence, copied word for word.</aside>
```

`aria-hidden` stops screen readers reading it twice. One or two per article.

## Publishing

The site is live at https://moigematino.github.io. Every change starts as an issue, then goes
through a pull request:

1. **Open an issue** describing it: why, what's proposed, and when it's done. The "Change" issue
   template sets this out. Issues waiting on the owner are labelled `needs agatha`; issues waiting
   on something outside the site are labelled `blocked`.
2. **Make the change on a branch** named after the issue (`issue-8-rustle-typos`), push it, and
   open a pull request into `main` that says `Closes #8`.
3. **GitHub builds the site** for the pull request (the `build` check). It must pass before merging.
4. **Merging publishes it** and closes the issue: `.github/workflows/deploy.yml` builds `main` and
   deploys it to GitHub Pages in about a minute.

`main` is protected, so nothing reaches the live site without a pull request. Articles marked
`draft: true` show in `npm run dev` but are left out of the published site; remove the line to
publish one. **To schedule an article**, give it a future `pubDate` and no `draft` line: the
site rebuilds every morning at 06:00 Nairobi time and publishes it on that date.

**Cross-posting (#14).** New articles are published here first, and this site is the original:
an article with no `canonicalURL` tells search engines its own page is the one to rank. When
posting a copy elsewhere, point the copy back here, so the copies don't compete with the original:

- dev.to: `canonical_url: https://moigematino.github.io/blog/<slug>/` in the post's front matter.
- Hashnode: "Are you republishing?" → the original URL. Medium: Import a story from the URL (it
  sets the canonical link itself). LinkedIn and X: share the link, or post a summary that links to it.

Only the three 2024 articles work the other way round: Hashnode is their original, so they carry
`canonicalURL`.
