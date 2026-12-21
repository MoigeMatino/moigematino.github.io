# 05: Working window controls and an aurora wallpaper

Date: 2026-12-21. Status: done on the laptop; not published. Shared for review through a temporary
public link (localhost.run).

## In plain words

The three coloured dots in the corner of the window now do something. Red takes you back to the
home page. Yellow tucks the window away so you can see the background picture, and a button brings
it back. Green switches to a reading mode that hides the background behind a solid page. The
background picture itself is new: instead of a simple drawing of a city, it's smooth, glowing
colours with soft bands of light and a fine grain, the style of a modern computer's desktop
picture.

## Plan

The owner asked to repurpose the red, yellow and green dots (left out in 04 because decorative
buttons that do nothing mislead), and found the city wallpaper too simple. She chose:

- Dots that behave like a Mac's window controls: close = home, minimise = show the wallpaper, zoom =
  reading mode.
- An abstract "aurora" wallpaper (option A of three: aurora in code, a refined city in code, or a
  licensed photograph).

## What was done

- **Red (close):** a plain link to the home page, so it works without JavaScript. On the home page
  it's a greyed-out dot, because there's nothing to close back to.
- **Yellow (minimise):** a button that fades and lowers the window out of the way. A glass "restore
  window" button appears at the bottom and takes focus; it, or the Esc key, brings the window back
  and returns focus to the yellow dot.
- **Green (zoom):** a toggle button (`aria-pressed`) for reading mode: the glass turns solid and the
  column widens from 74 to 82 characters. It's remembered in the browser's local storage, and a
  tiny script in the page head applies it before the page draws, so it doesn't flash between pages.
- **No fake buttons:** yellow and green start `hidden` and are shown by their script, so without
  JavaScript they never appear.
- **Accessible names and tooltips** on all three ("Close: back to home", "Minimise: show the
  wallpaper", "Zoom: reading mode"); × − + appear on hover or keyboard focus, like a Mac; each dot
  has a 26px hit area around its 14px circle.
- **Light-mode dot colours darkened** so each is at least 3.3:1 against the title bar (the standard
  for controls is 3:1); dark mode uses Tokyo Night's own red, yellow and green (6.3:1 and up).
- **Aurora wallpaper** (`scripts/wallpaper.mjs`): a deep base gradient; six large soft colour
  fields (radial gradients) in Tokyo Night's deep blue, blue, magenta, purple, cyan and a hint of
  red; two wide blurred ribbons of light with a thin highlight streak along each; a vignette. The
  day version uses pale Tokyo Night Day tints with white ribbons.
- **Film grain:** a 300-byte noise tile (`public/grain.svg`) laid over the wallpaper at 7 to 9%
  opacity, which is what makes the gradients look printed rather than flat.
- Motion respects "reduce motion": the minimise animation is skipped.

## Why

- **Controls that do what their colour promises.** Red, yellow and green dots in a window corner
  already mean close, minimise and zoom to most people. Giving them those jobs (adapted to a web
  page) means nobody clicks one and gets a surprise.
- **Progressive enhancement:** the one control that can work as a link (red) is a link; the two
  that need a script only exist once the script runs.
- **Abstract over illustration:** an abstract wallpaper looks deliberate and calm, never competes
  with text, and suits a professional site; a drawn city reads as clip art at large sizes.

## How it was checked

- `npm run build`: no errors.
- **Real clicks:** a small script drove headless Chrome through its debugging protocol to load
  pages, click the yellow and green dots, and screenshot the result in dark and light mode.
- **Found and fixed: hard edges in the wallpaper.** The ribbons' blur was clipped into straight
  horizontal lines. An SVG filter's drawing area defaults to the shape's own box plus 10%, and a
  46px blur spreads further than that. The blur filters now cover the whole canvas.
- **Contrast re-checked** over the aurora's brightest spot under the glass:

  | Colour | Dark, worst case | Light, worst case |
  |---|---|---|
  | Text | 7.8:1 | 9.1:1 |
  | Secondary text | 6.0:1 | 5.9:1 |
  | Links | 7.4:1 | 5.9:1 |
  | Headings | 5.0:1 | 5.6:1 |
  | Marks | 5.5:1 | 5.8:1 |
  | Statuses | 6.2:1 | 5.5:1 |

## Learnings

1. **SVG filters clip to a box.** A big blur needs its filter region set explicitly
   (`filterUnits="userSpaceOnUse"` with room to spare), or it's cut into straight edges.
2. **Grain is what makes a gradient look expensive.** A few hundred bytes of noise at low opacity
   turns a flat digital gradient into something that looks photographed or printed.
3. **Remembered settings need to apply before the page draws.** Reading mode is read from storage
   by a tiny inline script in the head; doing it later makes every page flash.
4. **Test interactions, not just pages.** Clicking the controls in a real browser was the only way
   to see the minimised view, where the wallpaper bug was most obvious.

## Open items

- Still from 01: the About page and intro in the owner's words; her LinkedIn address.
- Publishing to GitHub Pages (the review link is temporary and only works while the laptop is on).

## Questions you could be asked

- **What do the three dots do?** What they do on a Mac, adapted to a website: red goes home,
  yellow hides the window to show the wallpaper, green switches to a reading mode.
- **Why did the site add JavaScript?** Only for the two controls that need it, about 40 lines.
  Without JavaScript the site works fully: the red dot is a link, and the other two don't appear.
- **How is the wallpaper so small?** It's a vector image: a handful of gradients and two curves, about
  3.5 KB, sharp on any screen. The grain is a 300-byte texture that repeats.
- **How did you test the buttons?** A script controlled a real (headless) Chrome: it loaded the page,
  clicked each control, and took screenshots of the result in light and dark mode.
