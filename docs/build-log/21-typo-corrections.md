# 21: Typos ask before they run

Date: 2026-12-23. Status: in review (pull request). Closes #8.

## In plain words

Typing a misspelled command, such as `rustke`, could end up setting off the falling-leaves gale. Now a
typo gets a polite question, the way real terminals ask: "correct 'rustke' to 'rustle'? [y/N]". It
only runs the corrected command if you say yes. Pressing Enter on an empty line can no longer start
the gale either.

## The bug, and finding its cause

**Reported (#8):** typing `rustke` runs `rustle`. The owner was on a computer.

**What didn't reproduce it:** typing `rustke` and pressing Enter, with real key presses in headless
Chrome, in eight ways: after `/`, after clicking the prompt, on a fresh page, after finishing the
trail, after clicking the **rustle** button, while the story line was still typing, after closing and
reopening the drawer. Every time: "command not found: rustke", and no gale.

**The likely route:** after "command not found", the prompt line is empty and its faded suggestion is
`rustle` (once the trail is finished). The terminal ran the suggestion when Enter was pressed on an
empty line. So `rustke`, Enter, and then Enter again (a natural reaction to an error) set off the
gale. "Typing `rustke` runs `rustle`" is exactly how that feels.

**A second problem found on the way:** "Did you mean" only knew the commands `help` lists, so
`rustke` got "Try help" rather than `rustle`. And `sudo hire agata` (one letter short) never got a
correction at all: the hidden `sudo` joke matched it first, because the line starts with "sudo".

## What changed

- **Enter on an empty line never runs `rustle`.** It still runs the other suggestions (the trail's
  next step, or `help` on a first visit); with nothing safe to run, it does nothing.
- **Typos get a correction question, as zsh does:** `correct 'stak' to 'stack'? [y/N]`, with **y**
  and **n** buttons for phones. No is the default, so a stray Enter runs nothing. Typing a different
  command instead just runs that one.
  - It allows one wrong letter for commands of four letters or fewer and two for longer ones, and
    only guesses when one command is clearly closest (`cs` is as close to `cd` as to `ls`, so no
    guess).
  - Whole lines are compared with multi-word commands (`sudo hire agata`), and the first word with
    one-word commands, keeping what follows (`lss writing` → `ls writing`).
  - It suggests the commands `help` lists, plus `rustle` once the trail has announced it. Other
    hidden commands are never suggested, so a typo doesn't give them away (`vin` isn't corrected
    to `vim`).
- **Commands match exactly unless they take arguments** (`cd`, `ls`, `theme`). A command typed
  with extra words (`whoami please`) still runs, as a shell would. `sudo` followed by anything else
  gets the sudoers joke.
- **`autocorrect="off"`** on the prompt line, so a phone or Mac keyboard can't rewrite a command
  before the terminal sees it.

## How it was checked

In headless Chrome, with the trail unfinished and finished:

| Typed | Result |
|---|---|
| `rustke` (trail unfinished) | command not found; `rustle` not suggested |
| `rustke`, then Enter (trail finished) | correction asked; "Okay, I'll leave it."; no gale |
| `rustke`, then `y` | gale |
| Enter on an empty line (trail finished) | nothing runs |
| `stak` → `y` / the **y** button | `stack` runs |
| `whoamii` → **y** | `whoami` runs |
| `sudo hire agata` → `y` | the hiring checks run |
| `lss writing` → `y` | `ls writing` runs |
| `stak`, then `help` | `help` runs |
| `cs about` | no guess (ambiguous) |
| `vin` | not corrected to the hidden `vim` |
| `whoami please` | `whoami` runs |
| `sudo make tea` | the sudoers joke |

![The correction question](images/21-correction.png)

## Learnings

1. **When a bug won't reproduce, look for the path that feels the same.** The code never read
   `rustke` as `rustle`; a convenience (Enter runs the suggestion) did it one keypress later.
2. **A shortcut should never trigger the biggest effect.** Enter on an empty line is fine for small
   steps, not for the gale.

## Questions you could be asked

- **Why ask rather than auto-correct?** Running something the visitor didn't type is the bug that
  started this. Asking, with no as the default, can't surprise anyone.
- **Why not suggest hidden commands?** They're easter eggs; a typo shouldn't spoil them.
