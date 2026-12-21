# 07: The genie minimise

Date: 2026-12-21. Status: done on the laptop; not published.

## In plain words

When you press the yellow dot, the window no longer just fades. It bends into a funnel and gets
sucked down into a small "restore window" button at the bottom of the screen, the way a Mac
minimises a window into its dock. Pressing the button pours it back out the same way.

## Plan

Agreed in 05/06: a CSS-and-script imitation of the macOS genie effect, aimed at the "restore
window" button as the dock. The real Mac effect bends the window's contents as well as its outline;
on the web that needs heavy graphics code, so this version shapes the outline and squashes the
contents instead.

## What was done

- **Two movements, frame by frame** (`Header.astro`), using the browser's built-in animation API:
  - **The funnel:** the window's outline is a clip path of 58 points, recalculated for 37 frames.
    Each horizontal row of the window narrows and slides towards the button, the bottom row first,
    with the pinch travelling up the window (smoothstep curves give the bent sides).
  - **The suck:** the window is squashed vertically towards the button's centre (`scaleY` from 1 to
    0.015, accelerating), so the contents visibly compress into the funnel.
  - It fades only in the last 18%, once it's already inside the button.
- **Aimed at the real button:** the button is shown first and measured, so the funnel points at it
  wherever it is, on any screen size.
- **Only the visible part takes part:** a long page is taller than the screen, so the shape uses
  just the slice of the window that's on screen.
- **The dock reacts:** the button fades in with a small bounce as the window lands in it.
- **Restore:** the same frames played backwards, with a decelerating curve, so the window pours out
  of the button. The animation starts before the window is un-hidden, so there's no flash.
- **Ends clean:** when each animation finishes, it's removed and the page is left in a plain state:
  hidden with focus on "restore window", or visible with focus back on the yellow dot. Double clicks
  finish the running animation first.
- **"Reduce motion":** a 0.2s fade instead.
- The old CSS slide-and-fade was removed; CSS now only describes the minimised end state.
- 300ms each way (see the follow-ups below).

## Why

- **Familiar motion explains itself.** People know what the genie means: the window has gone
  somewhere and can come back from there. It ties the yellow dot to the restore button visually.
- **Outline-and-squash over a true mesh warp.** Bending the text itself would mean redrawing the page
  as an image with WebGL: a large dependency and slow on phones. The clip-and-squash version reads as
  the genie at full speed and stays crisp.

## How it was checked

- `npm run build`: no errors; no packages added.
- **Frozen frames:** in headless Chrome, the animation was paused at 180, 320, 440 and 540ms and
  screenshotted, plus a frame mid-restore: funnel forming, window draining into the button, button
  appearing, and pouring back out.
- **End states read from the page** after a full minimise and restore: class, visibility, clip path,
  transform, opacity, the button's state, focus, and leftover animations (none).

## Learnings

1. **Animate first, then change state.** Restoring starts the animation (fully inside the button)
   before un-hiding the window; the other order flashes the whole window for a frame.
2. **A clip path can be a shape-changer.** Animating a polygon with the same number of points every
   frame gives smooth bends without any graphics library.
3. **Pausing an animation at a set time makes motion testable.** Screenshots of frozen frames show
   what a quick glance can't.

## Follow-up: tighter timing

The owner found the first version slow. It was 620ms with a slow-starting curve, and the squash grew
with the square of progress, so almost nothing happened in the first third: it read as a pause.
Now: 420ms to minimise with a quick-start curve; the squash starts at once (progress to the power
1.4); restore is 400ms, leaving the dock fast and settling gently; the dock's bounce is shorter and
earlier to match.

**Then 0.3 seconds:** at the owner's request, both directions are now 300ms, with the dock's bounce
starting at 210ms and lasting 220ms.

**Learning:** perceived speed is mostly about the *start*. A slow first 100ms makes the whole
animation feel sluggish, however short it is.

## Open items

- About page and intro in the owner's words; LinkedIn address; publishing.

## Questions you could be asked

- **How does the genie effect work?** Two things at once: the window's outline is reshaped every
  frame into a funnel pointing at the button, and the window is squashed down into it. The browser's
  animation API plays the frames; restoring plays them backwards.
- **Why not bend the text like a real Mac?** That needs the page redrawn as a 3D-textured image,
  which means a big graphics library and slow phones. This version looks right at speed and keeps
  the text sharp.
- **What about people who get motion sick?** With "reduce motion" on, it's a short fade.
- **How did you test an animation?** Paused it at set moments and took screenshots, then checked the
  page's state after it finished: nothing left clipped, and keyboard focus in the right place.
