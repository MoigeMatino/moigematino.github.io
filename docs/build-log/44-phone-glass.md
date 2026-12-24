# 44: Smooth scrolling on phones

Date: 2026-12-24. Status: in review (pull request). Closes #54.

## In plain words

Agatha found scrolling on her phone wasn't smooth. The cause was the frosted glass: blurring what's
behind the window is expensive, and on a phone it had to be redone for every frame of a scroll. On
phones and tablets the window is now see-through without the blur, which costs almost nothing.
Desktops keep the frost.

## Why the frost stays on desktop

- **What the blur costs.** Frosted glass means the browser blurs everything behind the window.
  When the window scrolls over the wallpaper, or the leaves move behind it, what's behind changes,
  so the blur is redone, every frame, over the whole window.
- **Desktops can afford it.** A desktop or laptop has a graphics chip with power to spare and
  isn't saving battery; the blur fits comfortably in a frame.
- **Phones can't, and gain little.** A phone's graphics chip is smaller and the screen is dense
  (three times the pixels per inch), so the same blur is more work on weaker hardware. And the
  window fills nearly the whole phone screen, so the frost shows only as a thin edge: full price,
  little to see.
- **So:** keep the effect where it's cheap and visible, drop it where it's costly and mostly
  hidden. Choosing by device ability, not screen width: the rule is "no hover, coarse pointer"
  (a touch screen), so a narrow desktop window keeps the frost.

## What was done

- On touch screens, the window drops `backdrop-filter` and uses a plain translucent tint: 65%
  paper in light mode (Agatha asked for more see-through than the 86% first shown), 88% in dark.
  Options and the decision are in `~/Agatha/inventions/portfolio-site/design-options/`.
- The leaf wallpaper stops redrawing while the page scrolls; the leaves keep moving and catch up
  150 ms after scrolling stops. Less to repaint on every device.

## How it was checked

- Contrast, worst case over the darkest light leaf with no blur, at 65%: text 8.8:1, secondary
  text, links and the orange 5.2:1 or more, marks 3.5:1. Even 55% passes.
- Headless Chrome with touch emulation: the touch rule applies; without touch the frost stays.
- Smoothness itself can only be judged on a real phone: Agatha checks after merging, and reopens
  #54 if it's still not smooth.

![Light, phone](images/44-phone-light.png)
![Dark, phone](images/44-phone-dark.png)

## Questions you could be asked

- **Why is backdrop blur expensive?** Each frame the browser has to read what's behind the
  element, blur it (many samples per pixel), and composite it; when anything behind changes, it
  starts over.
- **Why detect touch rather than screen width?** Width says nothing about power; a narrow window on
  a desktop is still a desktop. "No hover, coarse pointer" picks out phones and tablets.
