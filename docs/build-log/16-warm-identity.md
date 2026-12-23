# 16: Warm paper, green and orange, and a serif for titles

Date: 2026-12-23. Status: in review (pull request, stacked on the leaf wallpaper).

## In plain words

The site's colours now come from the leaf wallpaper instead of the Tokyo Night code theme: warm
paper and charcoal by day, charcoal and warm off-white by night, with green links and orange
touches. Page titles are now in a soft, slightly quirky serif, like a printed title on a terminal
page. Everything else stays in the monospace font.

## Plan

From the owner's enhancement brief, phase 1 ("refine the visual identity and typography"), with
her decisions: retire Tokyo Night, use the brief's palette (charcoal, warm off-white, a green
accent, soft orange), add an editorial serif for selected headings.

## What was done, and why

- **Palette** (`global.css`): light paper `#f2efe7`, charcoal text `#2e2d29`, deep green links
  `#245a2c`, burnt orange for the prompt's user `#86400f`, soft orange marks. Dark: charcoal
  `#141513`, off-white text `#e6e1d6`, muted lime links `#b6d77a`, soft orange user `#e3a066`.
  The brief's "electric green" is used only in dark mode as a muted lime; on light paper a bright
  lime can't pass contrast, so the light green is deep.
- **Measured, not eyeballed:** each text colour against the glass mixed over the paper and every
  leaf colour (and each leaf's lit half). The first draft failed three times in light mode (links
  4.46, the prompt's user 4.17, marks 2.63); each was darkened a step. Now: text 9.4 and 8.0,
  muted 5.2 and 4.7, links 5.6 and 6.5, all at least 4.5:1; decorative marks at least 3.3:1.
- **Serif:** Fraunces, an old-style serif with soft, slightly wonky details, for page titles (h1)
  only. Section headings keep their monospace `#` and `##` marks, so the terminal feel stays. The
  weight-only file (36 KB) is self-hosted like JetBrains Mono, with its SIL Open Font License; no
  package added.
- **Code blocks:** the dark theme moves from Tokyo Night to Vitesse Dark (warm charcoal and
  green), built into Shiki. Light stays GitHub Light, which keeps comments readable.

![Light](images/16-warm-light.png)
![Dark](images/16-warm-dark.png)

## Learnings

1. **A wallpaper sets the palette.** Once the background was leaves, blue links looked borrowed;
   taking the accents from the leaves made the page feel like one piece.
2. **"Electric" colours and light backgrounds don't mix** for text: keep the bright version for
   dark mode.

## Questions you could be asked

- **Why a serif on a terminal site?** One contrast point makes the page feel designed rather than
  generated: titles read like print, everything else like a terminal.
- **How do you know it's readable?** Every text colour was measured against the worst spot behind
  the glass, in both modes.
