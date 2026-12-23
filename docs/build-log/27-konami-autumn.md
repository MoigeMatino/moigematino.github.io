# 27: Autumn, by the Konami code

Date: 2026-12-23. Status: in review (pull request). Closes #25. Builds on #32 (merge that first).

## In plain words

An easter egg for visitors who never open the terminal. Typing the classic video-game cheat code
(up, up, down, down, left, right, left, right, B, A) anywhere on the site turns every leaf in the
wallpaper to autumn colours for a minute, with more of them falling. Visitors who find every easter
egg can switch autumn on for good.

## Plan

From #25: the code works anywhere except while typing in a field; ambers, rusts and golds in both
light and dark, checked for contrast; a minute long, fading back; a footer note while it lasts;
counts in the hunt; finding every egg unlocks `theme --autumn`; with reduced motion the colours
change but no extra leaves fall.

## What was done

- **The code** is listened for on every page. Keys typed into a text field (the terminal's prompt,
  for one) don't count. An extra ↑ at the start still works; any other wrong key starts over.
- **Autumn** is a class on the page that swaps the wallpaper's leaf colours (`global.css`). The
  wallpaper fades its leaves from green to autumn and back over about a second and a half, in 12
  steps, repainting the static layer each step. Switching light and dark stays instant, as the
  rest of the page does.
- **More leaves fall**: one every 1.5 to 4 seconds instead of every 18 to 38, with the first soon
  after the code. The falling loop only runs when motion is allowed, so with "reduce motion" only
  the colours change (by the code's design; not tested separately in this round).
- **The footer** shows "· 🍂 autumn" while it lasts.
- **It lasts 60 seconds**, unless kept.
- **The hunt** has 19 eggs; this one's hint is "an old cheat code, typed anywhere but here". When
  the terminal is closed, the find is saved silently; open, it's announced.
- **`theme --autumn`**: locked until every egg is found ("theme: autumn is locked. Find every easter
  egg first: .easter-eggs"); then it keeps autumn on across visits (applied in the page's head, so
  it doesn't flash green first). `theme --green` turns it off. `help` doesn't mention either.

## Contrast

The site's text contrast was checked over the glass against every leaf colour. Rather than repeat
that for new colours, the autumn colours are chosen so they can't make it worse:
- light: every autumn leaf is at least as light as the darkest normal light leaf (relative
  luminance ≥ 0.457), so dark text keeps at least its contrast;
- dark: every autumn leaf is at most as light as the lightest normal dark leaf (≤ 0.108), and the
  warmer highlight and vein colours are darker than the green ones they replace, so light text
  keeps at least its contrast.
The first dark palette failed this (a gold at 0.114) and was darkened before committing.

## How it was checked

Headless Chrome: a wrong last key does nothing; the code typed into the terminal's field does
nothing; with an extra ↑ it works, the footer note shows, the egg is saved without an announcement
(terminal closed); back to green after 60 s and the note gone. `theme --autumn` locked, then with all
19 eggs saved it sets and keeps autumn across a reload; `theme --green` clears it.

![Autumn, light](images/27-autumn-light.png)
![Autumn, dark](images/27-autumn-dark.png)

## Learnings

1. **Bound new colours by old ones.** When a palette has passed a contrast check, new colours that
   stay inside its lightness range inherit the result.
2. **The highlights carry the mood.** The first dark autumn looked olive because the leaf veins and
   highlights were still green; warming them did more than changing the leaves.

## Questions you could be asked

- **Why not announce the find when the terminal is closed?** Opening the drawer to show a message
  would interrupt the very visitor who chose not to use it; the footer note is enough.
