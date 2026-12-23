# 26: Developer jokes

Date: 2026-12-23. Status: in review (pull request). Closes #24 and #33.

## In plain words

Seven more hidden terminal commands, each a joke that developers will recognise: blaming yourself in
git, Python's hidden poem, the famous "sudo make me a sandwich" comic, the steam train you get for
mistyping `ls`, pinging Agatha, and fortune-cookie advice. The easter-egg hunt reaches eighteen.

## Plan

From #24: the seven commands in the issue's table, each counting in the hunt, with `sl` respecting
"reduce motion", and the `fortune` list approved by Agatha before it ships.

## What was done

- **`git blame`**: "It was me. It's always me."
- **`import this`**: one line of the Zen of Python (PEP 20, credited to Tim Peters), different each
  time.
- **`make sandwich`**: "What? Make it yourself." **`sudo make sandwich`**: "Okay. 🥪" (after the
  xkcd comic "Sandwich").
- **`sl`**: a small steam train (drawn for this site, not copied from the real `sl`) crosses the
  drawer, then "Choo choo. You meant **ls**, didn't you?". With reduced motion the train is shown
  standing still.
- **`ping agatha`**: three ping lines whose times are jokes, not promises: "time=soon-ish", "time=after
  this cake comes out of the oven", "time=worth the wait"; then the statistics, then "Say hello: LinkedIn". `ping` alone shows the usage;
  `ping google` says "unknown host".
- **`fortune`**: a famous line from computing, with who said it and when: Linus Torvalds ("Talk is
  cheap. Show me the code."), Steve Jobs ("Real artists ship."), Knuth, Dijkstra, Kernighan, Fowler,
  Grace Hopper, Alan Kay, and Ada Lovelace's loom that "weaves flowers and leaves". Thirteen in
  `FORTUNES`. "Given enough eyeballs, all bugs are shallow" is credited to Eric S. Raymond, who
  named it Linus's Law; famous quotes are often misattributed, so only ones with a known source are
  in the list.
- `import this` and `fortune` never repeat the line they just showed.
- **The hunt** now has 18 eggs.
- **`roadtrip` removed** (#33): Agatha decided it doesn't belong.

## Waiting on Agatha

- The first `fortune` list (engineering one-liners written for her) was replaced at her request
  with famous quotes.
- The first `ping` times promised a reply "within a day"; Agatha asked to soften it, so the times
  became jokes.
- **"It was me. It's always me."**

## How it was checked

Headless Chrome: each command once, with its find announced (1/19 to 8/19, `sudo make tea` counting
as the `sudo` egg); `ping`, `ping google`; the train mid-crossing and the line after it; 15 runs each
of `import this` and `fortune` with no line repeated back to back.

![sl](images/26-sl.png)

## Learnings

1. **Random needs a memory.** A random pick that repeats right after "run it again for another line"
   looks broken, even though it's chance.

## Questions you could be asked

- **Why draw a new train rather than use the real `sl` art?** The joke is the behaviour; the drawing
  should be the site's own.
