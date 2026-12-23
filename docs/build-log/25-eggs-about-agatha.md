# 25: Easter eggs about Agatha

Date: 2026-12-23. Status: in review (pull request). Closes #23.

## In plain words

Four hidden terminal commands are about Agatha rather than her work: baking, a hike she loved, road
trips, and her introduction written as a Unix manual page. They show personality the project list
can't, and each counts in the easter-egg hunt, which now has twelve.

## Plan

From #23. Every detail comes from Agatha: she loves baking cakes, and cinnamon rolls are newer for
her; she hiked Kimakia Falls in Gatanga, a two-tiered cascade; the manual page's BUGS line is the
coffee joke. Nothing else (distances, heights, recipes) is added.

## What was done

- **`bake`**: an oven preheats on a progress bar, then usually a cake ("Cake's out. Tip: if it
  sinks, someone opened the oven too early. Same with deploys."), and about one time in four
  cinnamon rolls ("Still perfecting these; the swirl gets better every batch."). `bake cake` and
  `bake cinnamon rolls` choose; anything else ("bake bread") points to the two.
- **`hike`**: a two-tiered waterfall drawn line by line, top down, as if climbing past it, then
  "Kimakia Falls, Gatanga. A two-tiered cascade, and worth every step."
- **`roadtrip`**: 🚗💨 drives across the line (it just appears under reduced motion), and the
  question grows more impatient each run in a visit: "Are we there yet?", "Are we there YET?",
  "ARE. WE. THERE. YET?", then "We're here. (We were never going anywhere. It's a website.)"
- **`man agatha`**: NAME, SYNOPSIS (**sudo hire agatha**), DESCRIPTION (the same two lines as
  `whoami`, now shared in one place), BUGS, and SEE ALSO **projects(1)**, **writing(1)** as buttons.
  BUGS before the coffee confession: "Documentation claims a coffee dependency. Under investigation
  (see **coffee**)."; after it: "Claims to run on coffee. Actually runs on hibiscus tea and yerba
  mate." `man` alone suggests `man agatha`; `man ls` says "No manual entry for ls".
- **The hunt** grows to 12, with hints "something warm from the oven", "a walk to the water", "a
  long drive, and a question" and "read the manual".

## Later

The `bake` lines were corrected in #11: Agatha knows how to make cinnamon rolls (they need more of her
attention, not practice), and her signature is a carrot cake.


`roadtrip` was removed in #33: Agatha decided the command doesn't belong.

## Waiting on Agatha

Every line above is a draft until she approves it, in particular the cake tip, the cinnamon rolls
line, "worth every step", and whether `roadtrip` belongs (she decided it doesn't; see Later).

## How it was checked

Headless Chrome: `bake cake`, `bake cinnamon rolls`, `bake bread`; `hike`; `roadtrip` four times;
`man`, `man ls`, `man agatha` before and after the barista badge; twelve plain `bake`s gave 3
cinnamon rolls; the hunt card showed 4 of 12 with the four new eggs ticked.

![hike](images/25-hike.png)

## Learnings

1. **Personal details are content, not code.** Keeping every line traceable to something she said
   keeps the eggs charming and true.

## Questions you could be asked

- **Why is the manual page's description the same as `whoami`?** One approved introduction, used in
  both places, can't drift out of step.
