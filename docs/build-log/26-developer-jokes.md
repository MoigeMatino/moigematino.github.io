# 26: Developer jokes

Date: 2026-12-23. Status: in review (pull request). Closes #24. Builds on #31 (merge that first).

## In plain words

Seven more hidden terminal commands, each a joke that developers will recognise: blaming yourself in
git, Python's hidden poem, the famous "sudo make me a sandwich" comic, the steam train you get for
mistyping `ls`, pinging Agatha, and fortune-cookie advice. The easter-egg hunt reaches nineteen.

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
- **`ping agatha`**: three ping lines, "64 bytes from agatha: icmp_seq=1 ttl=64 time=within a day
  (fastest on LinkedIn)", the statistics, then "Say hello: LinkedIn". `ping` alone shows the usage;
  `ping google` says "unknown host".
- **`fortune`**: a random line from eight drafts (below).
- `import this` and `fortune` never repeat the line they just showed.
- **The hunt** now has 19 eggs, the total #22 imagined.

## Waiting on Agatha

- **The `fortune` list** (drafts written for her; she picks, rewords or adds):
  1. There are two hard problems in computer science: cache invalidation, naming things, and
     off-by-one errors.
  2. It works on my machine. Then we ship the machine.
  3. The best code is the code you never had to write.
  4. Read the error message. Then read it again. It usually told you.
  5. Every log line you skipped is the one you will need at 2 a.m.
  6. An AI that says "I don't know" is worth more than one that guesses well.
  7. Measure twice, deploy once.
  8. A test you never saw fail is a test you can't trust.
- **"time=within a day (fastest on LinkedIn)"** is a promise about how fast she replies; it stays
  only if it's true.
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
