# 02: A terminal look

Date: 2026-12-21. Status: done on the laptop; not published.

## In plain words

The site now looks like a computer terminal, the black window programmers type commands into, but
made for reading. Every letter is in a typewriter-style font, the top of each page looks like a
command prompt, and small touches (a `$` before each section, a blinking cursor) carry the theme.
The text itself is kept plain and comfortable to read. Dark-mode devices get a classic black
terminal; light-mode devices get a cream "paper" version.

## Plan

The owner liked how simple the first version was and asked for it to be reimagined as a
terminal-style site, especially the font. The plan was to change the font and add a few terminal
habits around the text, while keeping the articles themselves free of decoration so long reading
stays easy.

## What was done

- **Font:** JetBrains Mono (free, SIL Open Font License) replaces Figtree, stored with the site
  like Figtree was. Ligatures are off, so text reads as typed.
- **Header:** a prompt, `agatha@makori:~$`, whose path changes with the page (`~/projects`,
  `~/writing`). The sections are `writing/ projects/ about/`, with `>` beside the current one.
- **Command lines:** `$ whoami` above the introduction, `$ ls -t writing/` above the articles,
  `$ cat writing/<slug>.md` above an article, `$ ls projects/`, `$ cat about.md`, and
  `$ ls ~/links` in the footer.
- **Articles:** headings show `##` and `###`; lists use `-`; tags read `#ai #rag`; the contents box
  is a dashed outline headed `# Contents`; previous and next read `<- previous` and `next ->`.
- **Home:** dates in `2026-12-22` form beside each title, like `ls -l`; a blinking block cursor at
  the end.
- **Projects:** groups as `# featured`, statuses and links in brackets (`[merged]`, `[source]`).
- **Colours:** dark is a classic terminal (near-black, teal, an amber prompt); light is "paper"
  (cream, deep teal, darker amber). Dashed dividers instead of solid ones.
- **Icon:** a `>_` prompt in teal and amber.

## Why

- **Terminal style around the text, not in it:** monospace is slower to read than a proportional
  font, so the line length is capped at about 70 characters, line spacing is generous, and the
  article body has no decoration beyond the heading marks.
- **The command lines are hidden from screen readers:** a listener would otherwise hear "dollar
  whoami" before every section; the headings already say what each part is.
- **The cursor respects "reduce motion":** people who turn off animation on their device get a
  still cursor.
- **The font files are copied in rather than loaded from a package:** the site keeps the same short
  list of dependencies, and the font has a fixed address the browser can start loading early.

## How it was checked

- `npm run build`: no errors.
- Screenshots: home in dark and light, an article in dark, Projects in light.
- **Found and fixed:** on the article page, `[draft]` touched the end of the title ("tried.[draft]");
  a space now separates them.
- The rounded bar at the bottom of the screenshots is Astro's developer toolbar, shown only by the
  local preview.

## Learnings

1. **A theme is mostly the font and a few habits.** The layout barely changed; the font, the
   prompt and a handful of `::before` marks did most of the work.
2. **Decoration has an audio cost.** Anything added for looks, like `$ whoami`, needs hiding from
   screen readers, or it becomes noise for people who listen to the page.
3. **Monospace needs a shorter line.** Measuring the column in `ch` (character widths) makes the
   line length exact in a monospace font.

## Open items

- Still from 01: the About page and intro in the owner's words; her LinkedIn address.
- Publishing to GitHub Pages.

## Questions you could be asked

- **Isn't a monospace font harder to read?** A little, for long text. That's why the column is
  capped at about 70 characters with generous line spacing, and why the article text itself has no
  terminal decoration.
- **How does it work for people using screen readers?** The decorative command lines are marked
  hidden from assistive technology; each section has a real heading, so the page structure is the
  same as before.
- **Did the theme add JavaScript?** No. The prompt, cursor and marks are HTML and CSS only; the
  site still sends no JavaScript.
