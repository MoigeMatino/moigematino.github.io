# 24: Coffee, a confession, and tea

Date: 2026-12-23. Status: in review (pull request). Closes #21.

## In plain words

The terminal's `coffee` command now tells a small joke over seven cups. The first cup whispers that
coffee isn't really her drink; each cup offers a refill; the seventh admits coffee never kept her
awake, awards a "barista badge" and unlocks a hidden `tea` command: hibiscus first, then yerba mate,
the drinks that are actually her. It's a true detail about Agatha, told as a game.

## Plan

From #21 and the owner's words: "i am a programmer who doesn't like coffee that much, like i drink
it but it doesn't keep me up, a hibiscus tea is more like me, a yaba matte" (read as yerba mate).
Nudge visitors to refill, escalate the jokes, reveal the twist at cup 7, unlock `tea` as an easter
egg, and keep the reveal for later visits.

## What was done

- **The refill nudge:** every cup ends with a **☕ refill?** button, next to the trail's next step
  (or "back to the trail" when coffee is a rerun). The trail's counter shows **☕×n**.
- **The cups:**
  1. "Focus +20%. (Between us: coffee isn't really my drink. Keep refilling.)"
  2. "Debugging at full speed."
  3. "Hands slightly shaking. Maybe switch to water?"
  4. "The coffee machine has filed a complaint."
  5. "The machine has formed a union. Demands: weekends."
  6. "Someone swapped the beans for decaf. Trust no one."
  7. "Confession: coffee doesn't actually keep me up. Never has. I've been holding this cup for
     show." Then "☕ Barista badge unlocked." and "The real fuel is something else. Try: **tea**".
- **`tea`** (hidden; before the badge: "Not yet. Finish your coffee first."):
  - 1st: "Hibiscus. Deep red, a little tart. Now this is more like me."
  - 2nd: "Yerba mate. The actual fuel. Ask me about it."
  - then alternating: "Hibiscus, cup #3. Good choice."
- **`tea` is egg 8** in the hunt (hint: "the real fuel"). Trying it while locked doesn't count.
- **After the badge**, `uptime`'s load average reads "hibiscus 0.71" instead of "coffee 0.71", and
  later coffees say "You know my secret now." with a **tea** button.
- **Kept across visits:** the badge (localStorage `barista`). Cups count per visit.
- **Typos:** a swap of two neighbouring letters now counts as one edit, so `tae` offers `tea` and
  `stakc` offers `stack`. `tea` is only offered as a correction once unlocked.

## Waiting on Agatha

The lines are drafts until she approves them, especially:
- "Yerba mate. The actual fuel. **Ask me about it.**" (keep the invitation, or drop it);
- "I've been holding this cup for show."

## How it was checked

Headless Chrome, part way through the trail: `tea` locked; cups 1 to 7 by clicking **☕ refill?**
each time, with the counter at ☕×7 and the badge stored; `tea` three times (hibiscus, yerba mate,
hibiscus), egg 1/8 announced once; `uptime` shows hibiscus; a later visit with the badge gets "You
know my secret now." and a **tea** button. Typos: `tae`→`tea`, `stakc`→`stack`, `whaomi`→`whoami`;
`rustke` (trail unfinished), `cs` and `vin` still get no guess.

![The confession](images/24-coffee-confession.png)

## Learnings

1. **A running joke needs an exit.** Endless cups were a gag; a seventh cup that confesses turns it
   into a story with a reward.

## Questions you could be asked

- **Why seven cups?** Long enough that only the curious get there; the trail itself is seven steps.
- **Why keep the badge but not the cups?** The secret should only be revealed once; the cup count is
  part of a visit's fun.
