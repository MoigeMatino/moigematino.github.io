# 34: Outside the stack

Date: 2026-12-23. Status: in review (pull request). Closes #11.

## In plain words

The About page now has a short section about Agatha away from the keyboard: she bakes (her carrot
cake is the standout) and she hikes (Kijabe, the Eburru forest trail, Kimakia Falls). It's written
in a relaxed voice, and every detail is hers.

## Plan

From #11: one line each for her interests, with a specific detail, sounding like her. Agatha gave
the details and chose what to leave out: no road trips; open source stays on the Projects page.

## What was done

- **The section**, above "Get in touch":
  - "I bake, and honestly, all my cakes are good. My carrot cake, though, is something else. I can
    make cinnamon rolls too; they just deserve more attention than I give them."
  - "And I hike. Give me a good trail and I'm happy. So far: Kijabe, the Eburru forest trail, and
    Kimakia Falls in Gatanga, a two-tiered waterfall that's worth every step."
- **First draft** was more formal; Agatha asked for it "a bit more lax".
- **A correction to the `bake` easter egg** (#23 said cinnamon rolls were new to her; she knows how
  to make them, they just get less of her attention):
  - `bake bread` → "I bake cakes (a mean carrot cake) and cinnamon rolls. Try: bake cake or bake
    cinnamon rolls"
  - cinnamon rolls → "🌀 Cinnamon rolls. I know how; they just need more of my attention. These ones
    got it."
  - cakes are now the carrot cake half the time ("🥕 Carrot cake's out. The mean one."), and always
    for `bake carrot cake`.
- A `$ ls ~/outside` line above the heading was tried and dropped: it floated far from the heading,
  and "Get in touch" has none.

## How it was checked

A screenshot of the About page; headless Chrome for `bake bread`, `bake cinnamon rolls`,
`bake carrot cake`, and ten `bake cake`s (both cakes appeared).

![About](images/34-outside-the-stack.png)

## Learnings

1. **A detail corrects a guess.** "Cinnamon rolls are newer for her" was a fair reading of what she
   said, and still wrong; asking for one specific detail surfaced it.
