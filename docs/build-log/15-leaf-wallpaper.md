# 15: A leaf wallpaper you can rustle

Date: 2026-12-23. Status: in review (pull request).

## In plain words

The background is now a botanical wallpaper: leafy stems growing in from the edges of the screen,
like a printed wallpaper. It's alive. A breeze moves it gently, your mouse brushes the leaves
aside, and clicking the wallpaper sends a gust that knocks a leaf off; it tumbles down the screen
and grows back. It replaces the "retrieval field" of dots, which felt technical rather than
personal.

## Plan

The owner asked for something quirkier: leaves moving in the background instead of the connected
dots, a background that looks like a wallpaper, and interactive.

1. A print, not an animation: stems from every edge, two layers, a paper colour, the existing film
   grain.
2. Interactions that feel like touching leaves: breeze, brushing, gust, a falling leaf.
3. Day and night palettes, with text on the glass still readable over every leaf.
4. Keep what worked: reduced motion, pausing in hidden tabs, theme switching, the window controls.

## What was done

- **`LeafWallpaper.astro`** draws the print on a canvas. A fixed seed places the same stems and
  leaves every visit, scaled to the screen. Stems are curves entering from each edge; leaves
  alternate along them, smaller towards the tip, with one at the tip. Three leaf shapes (narrow,
  oval, round), two-tone like a printed leaf (the upper half catches the light) with a midrib. About
  one front leaf in fourteen is ochre or terracotta: the quirk in the print.
- **Movement:** each leaf hangs at a rest angle and swings on a damped spring.
  - Breeze: a slow wave across the screen plus each leaf's own flutter.
  - Pointer: within 150px, a leaf swings away from the pointer and is dragged the way it moves, so
    faster movement rustles harder.
  - Click or tap the wallpaper (never the window or its controls): a gust ring pushes the leaves as
    it passes, and the nearest leaf within 110px falls, swaying and spinning like paper, then grows
    back after seven seconds with a small overshoot. A random leaf also falls every 18 to 38
    seconds.
- **Colours** are CSS variables (`--leaf-tones`, `--leaf-stem` and others) for each theme, re-read
  when the reader switches theme.
- **Removed:** `RetrievalField.astro`, the aurora wallpapers and their script. The grain tile is
  now made by `scripts/grain.mjs` (output checked byte-for-byte identical).

## Why

- **Personal over technical.** The dots stood for retrieval, which suited tariff-rag but not the
  whole site; leaves are warmer and quirkier, and still reward curiosity.
- **A print, not a screensaver.** The leaves frame the window instead of filling it, and stay
  calm unless touched.
- **Readable first.** The leaf colours were picked by measuring: every kind of text on the glass is
  checked against the glass mixed over each leaf colour (and its lit half). Two leaves failed at
  first (links over the ochre leaf by day, grey text over the lightest leaf by night) and were
  adjusted. The worst case is now 4.56:1 (links over the terracotta leaf by day); 4.5:1 is the
  standard for normal text.

## How it was checked

- Screenshots: light, dark, a 500px phone, the window minimised, and the same corner before and 1.2
  seconds after three clicks (the gust visibly turns the leaves).
- Build: the wallpaper's script is 5.8 KB.

![Light mode](images/15-leaves-light.png)
![Dark mode](images/15-leaves-dark.png)
![Window minimised: the whole print](images/15-leaves-minimised.png)
![A corner before and after three clicks](images/15-leaves-gust.png)

## Learnings

1. **Pick decorative colours by measuring text over them.** The prettiest palette failed in two
   places; the fix was small once it was measured.
2. **Physics makes it feel real.** A spring with damping, driven by the pointer's movement, feels
   like brushing leaves; setting angles directly would feel mechanical.

## Questions you could be asked

- **Doesn't animation slow the page?** It's one canvas, about 300 leaves, drawn with precomputed
  outlines; it pauses when the tab is hidden and stays still for readers who ask for less motion.
- **Is it accessible?** It's marked decorative (hidden from screen readers), clicks on the window
  never trigger it, and text contrast was measured over every leaf.
