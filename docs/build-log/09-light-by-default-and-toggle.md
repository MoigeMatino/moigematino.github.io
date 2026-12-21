# 09: Light by default, with a dark-mode switch

Date: 2026-12-21. Status: done on the laptop; not published.

## In plain words

Before, the site picked light or dark to match each visitor's computer, and there was no switch.
Now everyone sees the light version first, and a small "dark" button at the top right switches it
(it then says "light" to switch back). The site remembers your choice the next time you visit.

## Plan

The owner asked where light and dark mode were toggled (nowhere: it followed the device setting)
and wanted light by default. Plan: make light the default regardless of the device, add a switch in
the title bar, remember the choice, and avoid any flash of the wrong colours.

## What was done

- **Dark colours moved** from `@media (prefers-color-scheme: dark)` to a `dark` class on the page
  (`:root.dark`), in `global.css`; the code blocks' dark colours too. The device setting is no
  longer read anywhere.
- **`color-scheme: light`** by default (and `dark` under `:root.dark`), so scrollbars and form
  controls match the chosen mode.
- **The switch** (`Header.astro`): a small rounded chip after the menu, with a moon and "dark" in
  light mode, a sun and "light" in dark mode: it names the mode it switches to. It's a real button
  with `aria-pressed` and a full label ("Switch to dark mode" / "Dark mode on: switch to light").
  Hidden until its script runs, like the other controls.
- **Remembered:** the choice is saved in local storage; the tiny script in the page head (which
  already handled reading mode) applies it before the page draws, so there's no flash.
- **The dot field follows the switch:** it watches the page's class and re-reads its colours.

## Why

- **The owner's call:** light first. It's also the safer first impression for a professional site:
  most people read long text more comfortably on light backgrounds, and the dark version is one
  click away.
- **A visible switch beats a hidden rule.** Following the device setting is invisible; visitors
  couldn't see the dark version unless their computer was already dark.

## How it was checked

- `npm run build`: no errors.
- In headless Chrome with the device set to dark: the page still opened light, with the "dark" chip.
- Clicking it turned the page dark, saved the choice, and changed the chip to "light".
- Pages opened afterwards in the same session started dark; switching back to light also carried.
  (A first attempt seemed to forget the choice: the test browser was being closed before it had
  saved its storage. Testing inside one session showed it works.)
- Screenshots in both modes, and at phone width, where the chip sits beside the menu.

## Learnings

1. **Apply saved preferences in the head.** The same few lines now handle both reading mode and
   dark mode before anything is drawn.
2. **Name the destination, not the state.** A button that says "dark" when you're in light mode
   is clear about what pressing it will do.

## Questions you could be asked

- **How does the dark-mode switch work?** It adds a `dark` class to the page; all colours are CSS
  variables with a light set and a dark set. The choice is saved in the browser and applied before
  the page draws.
- **Why not follow the visitor's system setting?** The owner wanted light first for everyone; the
  switch makes dark available and visible.
