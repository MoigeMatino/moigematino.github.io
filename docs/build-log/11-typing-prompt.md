# 11: The prompt types each move (and `cd ../` removed)

Date: 2026-12-21. Status: done on the laptop; not published.

## In plain words

When you go to another page, the title bar acts as if someone typed the command to get there. It
starts at the folder you were in, types something like `cd projects`, and then shows the new
folder, with a cursor that blinks three times and goes away. The `$ cd ../` links added in 10 are
gone again.

## Plan

The owner asked to remove `$ cd ../`, and suggested putting the blinking cursor after
`agatha@makori:~$`, so moving between sections looks typed. In 03 a blinking cursor was removed
because it looked like a place to type. The difference here: it lives in the prompt, it types a
command that matches what you just did, and then it stops. It shows the site moving, not a text box
waiting for you.

## What was done

- **Removed `$ cd ../`:** the `CdUp` component and both links on article pages. The article layout
  is back as before 10 (keeping the "with RSS" space fix). The prompt breadcrumbs stay.
- **The typing prompt** (`Header.astro`): the prompt carries the current folder (`data-path`), and
  a small inline script right after it:
  - remembers the folder for this visit (session storage) and compares it with the last one;
  - if the folder changed, shows the old path and types the real command for the move:
    `cd writing` (from home), `cd ../projects` (from one folder to another), `cd ~` (back home);
    32ms a character, then a short pause for "enter", and the real path appears;
  - then the cursor blinks (a 1-second CSS animation; first three blinks, later changed to
    continuous, see the follow-up);
  - if the folder is the same (the list to an article, which both live in `~/writing`), it only
    blinks.
- **Set up before drawing:** the script is inline and runs as the title bar is parsed, so the new
  path doesn't flash before the typing starts.
- **No cursor at all** without JavaScript or with "reduce motion": the plain final prompt.
- The typed command and cursor are hidden from screen readers; the breadcrumb links read normally.

## Why

- **It tells the truth about what happened.** The commands are the ones a terminal would need for
  the move you just made, so the animation is a small story, not decoration.
- **It ends.** A cursor that blinks forever invites typing; three blinks and gone says "done".
- **Short.** The longest, `cd ../projects`, finishes in about 0.7 seconds, and the page content is
  readable the whole time: only the title bar animates.

## How it was checked

- `npm run build`: no errors.
- Headless Chrome moving from home to Projects, captured at 0.33s (`cd proj`), 0.52s
  (`cd projects`), 0.9s (`~/projects$` with the cursor) and 4.6s (cursor gone).
- Projects to an article in dark mode: types `cd ../writing`, settles on `~/writing$`.

## Follow-up: the cursor keeps blinking

After trying the three-blinks version, the owner chose a cursor that keeps blinking after the
prompt has typed, like an idle terminal. It stays in the title bar only, never in the page content,
and "reduce motion" still shows no cursor. The trade-off accepted: a constant blink at the edge of
the page, in exchange for a title bar that feels alive.

## Learnings

1. **The same element can mislead or inform, depending on context.** A cursor in the content waiting
   forever implied input; in the prompt, typing what you just did and then stopping, it narrates.
2. **Inline scripts beside their element avoid flashes.** A script that runs later would show the
   final path first, then rewind it.

## Questions you could be asked

- **Didn't you remove the cursor before?** Yes: it blinked forever in the page and looked like a
  place to type. This one types the command for the move you made and then stops.
- **How does it know where you came from?** The browser's session storage keeps the last folder
  for this visit; nothing leaves the browser.
- **What about people who don't like motion?** With "reduce motion" there's no typing and no cursor.
