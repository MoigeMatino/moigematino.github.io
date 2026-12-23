# 28: Fairy lights

Date: 2026-12-23. Status: in review (pull request). Closes #35.

## In plain words

For the holidays, a string of little lights hangs above the terminal window. Move the mouse across
them and the bulbs swing, then slowly settle; tap them on a phone and they flick. They appear on 1
December and are packed away after 6 January.

## Plan

From #35: Agatha saw pixel-glow lights in a terminal app whose bulbs move on hover. The site gets
its own version: a dotted wire in scallops above the window, a bulb at each low point with a
dotted glow, pendulum swings on hover or tap, the whole string swinging on `rustle`; seasonal;
still for reduced motion; decoration only.

## What was done

- **`FairyLights.astro`**, a canvas lined up with the window's top edge, in the 40 px gap above it
  (on phones, where the window sits 12 px from the top, the gap grows to 44 px in season). The
  season check also runs in the page's head, so the phone layout doesn't jump.
- **Drawing**: everything in 2 px squares, like the reference: the wire as dots, each bulb a round
  of pixels with two lighter ones for a highlight, and a glow of 48 dots that fade with distance.
  Five colours (red, amber, green, blue, pink), spread so neighbours differ.
- **Swinging**: each bulb is a pendulum. The mouse passing over one pushes it the way the mouse
  was going, harder the faster; a tap on a phone flicks it either way. It swings back and slows
  (damping 3.5% a frame) until it hangs straight, and then the loop stops, so a still string costs
  nothing.
- **`rustle`** pushes every bulb rightwards, left to right over 0.7 s, like a gust.
- **Hidden** while the window is minimised or flying to and from the dock; redrawn on light/dark.
- **Accessibility**: `aria-hidden`, `pointer-events: none` (it never blocks a click), and no
  swinging for "reduce motion".

## How it was checked

Headless Chrome, comparing snapshots of the canvas: a pointer sweep changes it; it's still moving
0.3 s later; after about ten seconds it has stopped and matches the resting picture exactly;
`rustle` sets it moving again. Screenshots in light, dark and at phone width.

![Light](images/28-lights-light.png)
![Dark](images/28-lights-dark.png)
![Phone](images/28-lights-phone.png)

## Learnings

1. **Measure motion with snapshots.** Hashing the canvas before, during and after shows that
   something moved and that it came back to rest, without guessing from screenshots.
2. **At 2 px, round needs care.** The first bulbs were drawn as plus signs: the pixel circle's
   radius test was a little too tight.

## Questions you could be asked

- **Why only in season?** Lights all year stop being a delight and become furniture.
- **Why a canvas, not DOM elements?** Dozens of glow dots per bulb, redrawn each frame while
  swinging, are cheap on a canvas and stay pixel-crisp.
