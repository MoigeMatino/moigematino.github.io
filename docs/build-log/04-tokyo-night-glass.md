# 04: Tokyo Night, frosted glass and a wallpaper

Date: 2026-12-21. Status: done on the laptop; not published.

## In plain words

The site is now a see-through "glass" window floating over a picture of a city at night, in the
colours of Tokyo Night, another popular code-editor theme. The glass blurs the city behind it, so
the background shows without getting in the way of the words. People whose devices are set to light
mode see the same city at dawn behind pale glass. The city picture was drawn by a small program, so
it's original and needs no permission to use.

## Plan

The owner felt the Dracula version wasn't using its theme well, and asked for Tokyo Night instead,
with a glass (glassmorphism) background over a Tokyo Night "wallpaper". Plan:

- Draw an original wallpaper in code rather than use someone else's image.
- Put the header, content and footer in one frosted window.
- Check contrast against the glass over the brightest part of the wallpaper, because see-through
  panels are where readability usually fails.
- Keep the earlier rule: nothing that pretends the page takes input, so no red, yellow and green
  window buttons.
- Give readers who reduce transparency a solid panel.

## What was done

- **Wallpaper** (`scripts/wallpaper.mjs` → `public/wallpaper-*.svg`): a night sky from near-black to
  Tokyo Night's `#24283b`, soft blue, magenta, cyan and red glows, 140 stars, two layers of skyline
  with lit windows in Tokyo Night's yellow, cyan and magenta, and red aircraft lights on some
  antennas. The day version is the same skyline at dawn in Tokyo Night Day's pale blues. Seeded
  random numbers make it identical every run. 27 KB (night) and 4 KB (day).
- **Glass window:** one panel holds the whole page: 78% opaque in dark mode, 80% in light, blurred
  18px with a little extra saturation, a thin light border, rounded corners and a soft shadow. The
  title bar and footer are a slightly different tint of glass. The wallpaper stays fixed while the
  glass scrolls over it.
- **Tokyo Night colours by role:** green user, blue path and headings, magenta `$` `#` `##` and list
  dashes, cyan links, orange statuses, and tags in magenta.
- **Light mode:** Tokyo Night Day, with accents darkened in the same hues.
- **Code blocks:** Shiki's `tokyo-night` theme.
- **Fallbacks:** a solid panel for `prefers-reduced-transparency` and for browsers without
  `backdrop-filter`.
- **Phones:** the window fills the screen with a small margin; the menu drops below the prompt.
- **Colour names are now roles** (`--heading`, `--mark`, `--user`, `--link`, `--status`) instead of
  colour names, so a future theme change edits one block.

## Why

- **Contrast measured against the worst case.** Text on glass is only as readable as the brightest
  thing behind it. The check mixed the panel colour over the brightest glow in the wallpaper:

  | Colour | Dark, plain | Dark, over the brightest glow | Light, worst case |
  |---|---|---|---|
  | Text | 10.6:1 | 8.8:1 | 8.7:1 |
  | Secondary text | 8.1:1 | 6.7:1 | 5.6:1 |
  | Links (cyan) | 10.0:1 | 8.3:1 | 5.7:1 |
  | Headings (blue) | 6.8:1 | 5.6:1 | 5.4:1 |
  | Marks (magenta) | 7.4:1 | 6.2:1 | 5.5:1 |
  | Statuses (orange) | 8.4:1 | 7.0:1 | 5.3:1 |
  | Theme "comment" grey (decoration only) | 2.8:1 | 2.3:1 | 2.6:1 |

- **Tokyo Night Day had to be adjusted.** Its colours are pale by design: its text blue is 4.5:1 and
  its accents 3.1 to 4.3:1 even on a plain background, below the 4.5:1 standard. Darkening each
  accent in the same hue keeps the look and passes everywhere.
- **No window buttons.** Glass terminal designs usually add red, yellow and green dots. They look
  clickable and do nothing, the same false promise as the blinking cursor removed in 03.
- **An original wallpaper.** Drawn in code, so there are no rights to check, it's small, sharp at
  any size, and easy to change.

## How it was checked

- `npm run build`: no errors.
- Screenshots: home in dark and light, an article in dark, Projects at phone width in dark.
- Headless Chrome's screenshots include a strip below the visible window; that strip isn't part
  of the page.

## Learnings

1. **Test readability on glass against the worst background, not the average.** A panel that reads
   well over dark sky can fail over a bright glow.
2. **Name colours by job, not by hue.** Switching themes twice showed that `--pink` stops making
   sense when the theme's marks are magenta; `--mark` doesn't.
3. **Official light themes aren't always accessible.** A theme built for editors, where people tune
   their own screens, can be paler than a public website should be.

## Open items

- Still from 01: the About page and intro in the owner's words; her LinkedIn address.
- Publishing to GitHub Pages.

## Questions you could be asked

- **What is glassmorphism?** A style where panels look like frosted glass: partly see-through, with
  whatever is behind them blurred. Here it's one CSS property, `backdrop-filter: blur()`.
- **Doesn't a busy background hurt readability?** It can. The blur, a mostly opaque panel and a
  contrast check against the brightest part of the wallpaper keep every text colour at 5:1 or
  better. Anyone who turns on "reduce transparency" gets a solid panel.
- **Where's the wallpaper from?** I drew it with a short script: gradients, glows, stars and random
  rectangles for buildings, from a fixed seed so it's the same every time.
- **Does it slow the page down?** The wallpaper is a 27 KB vector image, and the blur is done by the
  graphics hardware. The site still sends no JavaScript.
