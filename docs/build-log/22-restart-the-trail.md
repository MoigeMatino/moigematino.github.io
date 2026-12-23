# 22: Starting the trail again

Date: 2026-12-23. Status: in review (pull request). Closes #20.

## In plain words

The terminal's seven-step trail could only be continued. Now a visitor can see where they are and
start again: coming back offers "pick up where you left off" or "start over", the end of the trail
offers to walk it again, and the seven leaves that show progress shrink and grow back when it
restarts.

## Plan

From #20 (the owner's request): apart from picking up where you left off, an option to restart, by
button when coming back and at the end, and by typing. A restart clears the trail only, not what was
earned along the way.

## What was done

- **`trail`** (listed by `help` as `trail [--restart]`): the seven steps, `✓` for done, `→` for the
  next one, `·` for the rest, then "3 of 7 done. Carry on: **ls writing** · or start over:
  **trail --restart**".
- **`trail --restart`** (also `trail restart`): the progress resets, the leaves shrink and grow back
  one after another (70 ms apart), and the story starts over: "Fresh start. Every story starts with a
  name. Who's behind this prompt? **whoami**".
- **Coming back** (the drawer opens with progress saved for the visit):
  - part way: "Welcome back. You're 3/7 along. Pick up where you left off: **ls writing** · or
    start over: **trail --restart**";
  - finished: "Welcome back. You've walked the whole trail. The gale is yours: **rustle** · or walk
    it again: **trail --restart**".
- **The ending** adds "· or walk it again: **trail --restart**" after **rustle**.
- **What a restart keeps:** cups of coffee (and, once they exist, the barista badge, `tea` and the
  easter eggs found). Only the trail's own progress is reset.

The buttons show the real commands (`trail --restart`), not labels like "start over", so a visitor
who clicks learns what they could type.

## How it was checked

In headless Chrome, with progress saved before the page loads, as a returning visitor would have it:

| Situation | Result |
|---|---|
| 3 steps done, open | "You're 3/7 along", buttons **ls writing** and **trail --restart** |
| click **trail --restart** | 0/7, leaves empty, cups still 3, "Fresh start", **whoami** |
| `trail` | ✓ ✓ ✓ → · · · and "3 of 7 done" |
| all done, open | **rustle** and **trail --restart** |
| finish with `sudo hire agatha` | ending offers **rustle** and **trail --restart** |
| `trail --restart`, then Enter | the trail starts at `whoami` |
| `help` | lists `trail [--restart]` |

## Learnings

1. **A button can teach.** Showing the command (`trail --restart`) instead of "Start over" means a
   click also shows what could have been typed.

## Questions you could be asked

- **Why keep the coffee count on a restart?** It's earned, not progress. Taking it away would punish
  curiosity.
- **Why does the trail only last a visit?** It's a short story for one sitting; easter eggs found
  are kept longer because collecting them is the point (#22).
