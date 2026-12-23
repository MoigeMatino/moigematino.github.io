# 30: `train agatha`

Date: 2026-12-23. Status: in review (pull request). Closes #39.

## In plain words

A new hidden terminal command, `train agatha`, runs a pretend one-round "training run" and ends on
a joke from a tweet Agatha liked: "unfortunately for the machines, i was also trained on the
internet unsupervised", credited to the person who posted it.

## Plan

From #39. The line is someone else's joke, so it's credited (@basedsaraconnor on X, the account
Agatha named) and quoted as posted, lowercase and all. A command of its own rather than a `fortune`
entry: `fortune` is for famous lines with known sources, and this one works best as a punchline.

## What was done

- `train agatha`: "Epoch 1/1 [##########] done", filling like a training run, then the line and
  "— @basedsaraconnor, on X".
- It's egg 20 in the hunt (hint: "what they do to models").

## How it was checked

Headless Chrome with no finds saved: the bar fills, the line and credit print, "Easter egg found
(1/20)".

![train agatha](images/30-train-agatha.png)

## Learnings

1. **Quote as posted.** Tidying a credited line's capitals and commas changes someone else's words;
   the first draft did, and was put back.

## Questions you could be asked

- **Why credit a tweet on a personal site?** Using someone's joke without their name passes it off
  as your own.
