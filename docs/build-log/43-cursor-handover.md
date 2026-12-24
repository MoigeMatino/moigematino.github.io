# 43: One cursor at a time

Date: 2026-12-24. Status: in review (pull request). Closes #59. Builds on #58.

## In plain words

On a first visit to the home page, a cursor types "whoami" and "Hi, I'm Agatha.". Meanwhile the
cursor in the title bar, after `agatha@makori:~$`, was already blinking: two cursors at once.
Agatha's idea: hand over. Now the title-bar cursor waits until the greeting's cursor has blinked
and faded, then starts, as if one person finished typing one line and moved to the next.

## What was done

- The greeting's script (it runs before the first paint) marks the page `hello-typing` when it
  starts typing, and removes the mark when its cursor has faded.
- While the mark is there, the title-bar cursor is hidden, and the faded suggestion and the
  "← try typing here" hint have their fade-in paused, so they follow the hand-over instead of
  appearing in the middle of the greeting.
- When the greeting doesn't type (a second visit in the same session, or "reduce motion"), nothing
  is marked, and the title bar behaves as before.

## How it was checked

Headless Chrome, sampling the page: on a first visit the title-bar cursor is hidden while the
greeting types (checked at 0, 1 and 2.5 s), visible from the hand-over at about 4 s, blinking
afterwards (sampled every 250 ms: 1101100110), with the suggestion fading in about 2 s later. On a
repeat visit the title-bar cursor shows straight away.

## Learnings

1. **A merge can pass the build and still break CSS.** Resolving a conflict with the final pass
   (#55) joined two rules that had shared one closing brace; the build accepted it. Reading the
   merged lines caught it, and both features were re-checked in the browser afterwards.

## Questions you could be asked

- **Why a class on the page rather than an event?** The class works whichever script runs first,
  and CSS reads it directly: hide while it's there, show when it's gone. Nothing has to be
  listening at the right moment.
