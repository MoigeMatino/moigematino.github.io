# 06: The retrieval field, clearer glass and lit edges

Date: 2026-12-21. Status: done on the laptop; not published.

## In plain words

The background now reacts to you. It's covered in faint dots, and wherever you point, the eight
closest dots light up and connect to the pointer. That's a picture of how my tariff assistant works:
your question finds the eight most relevant pieces of the bank's guide. Click anywhere on the
background and a ring ripples out, like a network "ping". The window is also more see-through now,
so the colours behind it show, and it has a thin lit edge like glass on an iPhone.

## Plan

The owner asked for an interactive background that's techy and says something about her, and chose
two of four ideas: the "retrieval field" and the "ping". She also found the glass too opaque to look
like glass, and asked for iOS-style glass edges. The genie-style minimise was discussed and is not
in this step.

## What was done

- **Retrieval field** (`src/components/RetrievalField.astro`): one canvas behind the window holding
  a jittered grid of dots (about 1,000 on a laptop screen, the same layout every visit from a fixed
  seed). On each frame it finds the 8 nearest dots within 230px of the pointer (`TOP_K = 8`, as in
  the tariff assistant), lights them and draws lines whose brightness and thickness follow the
  closeness score. Dots drift slightly round their home spot on a spring.
- **Ping:** a click or tap on the wallpaper (never on the window, links or buttons) starts a ring
  that grows and fades; dots near its edge get pushed outwards and spring back.
- **Layering:** the field is at 60% strength behind the window, 35% in reading mode, and 100% when
  minimised.
- **Respectful:** decorative (`aria-hidden`); with "reduce motion" the dots stay still, there's no
  ping, and the lines only redraw when the pointer moves; the animation stops while the tab is
  hidden. Touch screens get the ping and a tap shows the matches there.
- **Clearer glass:** dark from 78% to 60% tint, light from 80% to 62%; blur 22px with 170%
  saturation so the colours behind come through rich rather than grey.
- **iOS-style edges:** a 1px rim drawn with a gradient masked to the border: bright at the top left,
  fading round the window. Also an inner top highlight, a faint inner glow and a diagonal sheen. The
  "restore window" button has the same rim.
- **Wallpaper adjusted:** the brightest blue glow was toned down (see Why).

## Why

- **A background that explains the work.** Generic "particle network" backgrounds mean nothing.
  This one is retrieval made visible: question, nearest matches, and empty space where nothing
  matches. It gives a visitor an easy question to ask, and the owner a one-sentence answer.
- **Clearer glass costs contrast.** Over the brightest blue glow, 40% see-through glass dropped blue
  headings to 3.9:1. Rather than keep the glass opaque, the glow was dimmed so every text colour stays
  at least 4.5:1 in the worst spot:

  | | Glass tint | Lowest text contrast, worst spot |
  |---|---|---|
  | Dark, before the wallpaper change | 60% | 3.9:1 (headings) |
  | Dark, after | 60% | 4.6:1 (headings) |
  | Light | 62% | 5.0:1 (statuses) |

## How it was checked

- `npm run build`: no errors. No packages added. (`astro check` would have installed one, so it
  wasn't run.)
- **Screenshots of real behaviour:** headless Chrome, driven through its debugging protocol, with
  simulated pointer moves and a click, in dark and light, window open and minimised.
- **A false alarm worth noting:** the first shots looked solid because reading mode was still on
  from an earlier test (the test browser remembered it). Fresh browser profile, glass as intended.

## Learnings

1. **See-through and readable pull in opposite directions.** The fix was in the background, not the
   glass: cap the brightest thing that can sit behind text.
2. **Saved settings follow you into tests.** A remembered preference made a correct page look broken.
   Tests should start from a clean profile.
3. **Decoration with a meaning is easier to defend.** The field's numbers (8 matches, a reach limit)
   come straight from the project it represents.

## Follow-up: smoother motion

The owner asked for sleeker motion of the connected dots. The first version snapped: the lines
jumped with the cursor, and a dot leaving the top 8 lost its line instantly, so the cluster
flickered as the cursor moved. Changes:

- **A gliding "question":** the lines start from a hub that eases part of the way to the cursor
  each frame, so it trails slightly, like a magnet on a string.
- **Light up fast, let go slowly:** a match brightens at 0.14 a frame and fades at 0.05, so dots
  hand over to each other instead of flickering, and leave a short fading trail behind a moving
  cursor.
- **Stable choices:** matches are picked by each dot's home position, not where it's drifting, so
  the 8th and 9th nearest don't swap back and forth.
- **Tapered lines:** each line is a gradient, faint at the cursor and bright at the dot.
- **Lean and glow:** matched dots drift up to 7px towards the cursor and get a soft halo; the hub
  has its own glow; the whole cluster fades in when the cursor arrives and out when it leaves.
- "Reduce motion" still gets no easing or drift: everything appears and disappears immediately.

**Second pass: too draggy.** The owner found it slow to follow a fast cursor. Tightened: the hub now
closes half the gap each frame (was a fifth), matches light at 0.35 and fade at 0.12 a frame (were
0.14 and 0.05, so trails last about a quarter of a second, not a second), and the lean is 4px, not 7.
Easing is now scaled by the real time between frames, so it feels the same on 60Hz and 120Hz
screens (before, it was twice as fast on a 120Hz screen).

**Learning:** smoothness mostly comes from *easing* (moving part of the way each frame) and from
*asymmetric fades* (quick to appear, slow to disappear), not from more animation.

## Open items

- The genie-style minimise (discussed, not built).
- About page and intro in the owner's words; LinkedIn address; publishing.

## Questions you could be asked

- **What's the dot background?** A picture of retrieval: the pointer is a question, the 8 closest
  dots are the best-matching pieces of a document, and if nothing is near enough, nothing lights up:
  that's the "I don't know".
- **How did you make the motion feel smooth?** Easing instead of jumping: the point the lines start
  from moves part of the way to the cursor each frame, and matches appear fast but fade slowly.
- **Doesn't it slow the page?** One canvas and about 1,000 dots, which a browser draws easily; it
  stops when the tab is hidden and doesn't animate for people who ask for reduced motion.
- **How did you keep text readable on clearer glass?** Measured contrast over the brightest part of
  the wallpaper, and dimmed that part until every text colour passed 4.5:1.
- **What makes it look like iOS glass?** Mostly the edge: a thin rim that catches light on one side
  and fades on the other, plus strong blur and saturation of what's behind.
