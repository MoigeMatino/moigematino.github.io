# 23: The easter-egg hunt

Date: 2026-12-23. Status: in review (pull request). Closes #22.

## In plain words

The terminal already had hidden commands, but nobody would know to look for them. Now finding them is
a game: a hint at the end of `help` points to a hidden file, the file shows how many eggs have been
found out of how many, with a clue for each missing one, and every new find is announced. Finds are
remembered on later visits.

## Plan

From #22: a hunt counter, as the foundation for the eggs to come (#21, #23–#25). `ls -a` reveals
`.easter-eggs`; `cat .easter-eggs` shows the count, found eggs by name and the rest as `???` with a
hint; each first find is announced; finds last across visits and survive a trail restart.

## What was done

- **The clue:** `help` ends with "A few commands are hidden. So are some files."
- **`ls -a`** (also `-la`, `-al`): the folders plus `.easter-eggs`, which is a button that runs
  `cat .easter-eggs`. Buttons can now show a label other than their command.
- **`cat .easter-eggs`:** "# easter eggs: 3 of 7 found", then each egg: `✓ vim`, or
  `??? (an editor nobody can leave)`. Any other file: "cat: notes.txt: no such file or directory".
- **Finding one:** "🥚 Easter egg found (4/7) Keep looking: .easter-eggs", only the first time.
  Finding the last: "That's all of them, for now. You've seen everything."
- **Kept across visits** in `localStorage` (`eggsFound`), separate from the trail, so
  `trail --restart` keeps them.
- **The eggs today (7):** `rustle`, `vim`, `sudo rm -rf /`, `sudo` (alone or with anything that
  isn't `hire agatha`), `hire agatha`, `pwd`, `hello` (or `hi`). The list is `EGGS` in
  `terminal.ts`; each egg pull request adds its own, so the total is always the real number. (#22
  imagined 19 once every planned egg exists; showing 19 now would promise eggs that aren't there.)
- **Hints never name the command**: they're riddles ("what wind does to leaves").

## How it was checked

In headless Chrome, starting with no finds: the `help` clue; `ls -a` and its button; the card at 0 of
7; `vim` announced as 1/7 and silent the second time; `hi` counting as `hello`; `sudo make tea`
counting as `sudo`; the 7th find's message; the card at 7 of 7; `cat notes.txt`; finds still 7
after `trail --restart`. Then a returning visitor with two finds saved: the card shows them, and
`vim` isn't announced again.

![The hunt](images/23-egg-hunt.png)

## Learnings

1. **A hidden feature needs one visible thread.** The eggs existed; one dim line in `help` is what
   makes them a game.

## Questions you could be asked

- **Why localStorage for eggs but sessionStorage for the trail?** The trail is a story for one
  sitting; a collection is worth keeping.
- **Why not show the full planned total?** The count has to be true: it grows as eggs ship.
