# 18: The greeting types itself

Date: 2026-12-23. Status: in review (pull request).

## In plain words

The first time someone opens the home page, it behaves like a terminal: `whoami` is typed in, and
the answer, "Hi, I'm Agatha.", appears letter by letter with a block cursor, which blinks and fades.
It takes under two seconds and happens once per visit.

## Plan

The owner's idea: animate "Hi, I'm Agatha." in like typed text in a terminal. To make it feel real
rather than decorative: type the command first, then its answer. Constraints: no layout shift, no
flash of the full heading, the heading readable by screen readers and search engines throughout,
nothing for "reduce motion", once per visit.

## What was done, and how

- **An inline script right after the intro** (`src/pages/index.astro`), so it runs while the page
  is parsed, before the first paint. A deferred script would show the full heading first and then
  hide it.
- **The heading is split into one span per letter,** hidden with `visibility` (not `display`), so
  each keeps its space and the line wraps exactly as it will at the end. The heading gets an
  `aria-label` with the full text, and the spans are `aria-hidden`; at the end the heading becomes
  plain text again and the label is removed.
- **The cursor takes no space**: a zero-width inline block whose `::after` draws the block, so
  letters never shift as it moves. It blinks twice and fades out, leaving the title bar's prompt as
  the only steady cursor.
- **Timing**: `whoami` at 55 ms a letter, a 260 ms pause, then the heading at 65 ms a letter, about
  1.7 seconds in all.
- **Once per visit** (`sessionStorage`, key `helloTyped`); skipped if storage is blocked, for
  "reduce motion", and without JavaScript.
- **README**: corrected an out-of-date paragraph (it still said "city-at-night wallpaper", "everything
  in JetBrains Mono", bracketed statuses, and "no JavaScript").

## How it was checked

Loaded the home page fresh in a frame and recorded it every few hundred milliseconds: `whoami`
complete by 0.5 s, the heading typing from 0.6 to 1.7 s, the cursor gone and the heading plain
text (no label) by 4 s.

![Mid-typing](images/18-hello-typing.png)

## Learnings

1. **Inline beats deferred for anything that changes first paint.** Otherwise the reader sees the
   end state, then the start.
2. **Animate visibility, not layout.** Hidden letters that keep their space mean nothing below ever
   moves.

## Questions you could be asked

- **Isn't it annoying?** It's under two seconds, once per visit, and the rest of the page is
  readable the whole time.
- **What about accessibility?** Screen readers get the full heading from the start; "reduce motion"
  turns it off.
