# 29: More see-through glass in light mode

Date: 2026-12-23. Status: in review (pull request). Closes #37.

## In plain words

The terminal window is glass over the leaf wallpaper. In dark mode you can see the leaves through
it; in light mode the glass looked more like a pale panel. Now the daytime glass is as
see-through as it can be while every line of text stays easy to read.

## Plan

From #37. Agatha's first words were "the frost in light mode needs to be a bit more frosty, like it
looks better in dark mode". I read that as *more frosted* and made the glass more opaque and
blurrier; she meant the opposite: "the transparency on light mode should be more". So: lower the
light-mode tint as far as contrast allows, and blur a little less.

## What was done

Two rounds. First the tint went from 50% to 40%, the clearest the existing text colours allowed.
Agatha asked for "more transparent", so the second round tuned the colours to let the tint go to
20%, and cut the blur, which was what really hid the leaves.

| | light (before) | light (now) | dark (unchanged) |
|---|---|---|---|
| window tint | 50% | 20% | 50% |
| title bar tint | 55% | 35% | 55% |
| blur | 10px | 4px | 10px |

The blur is a per-theme setting (`--glass-blur`), also used by the restore button in the dock.

Colours darkened in light mode, each by just enough (same hue, 1% to 9% darker):

| colour | was | now | worst contrast now |
|---|---|---|---|
| secondary text, statuses | #57544c | #524f47 | 4.56 |
| links | #245a2c | #24592c | 4.60 |
| prompt user (orange) | #86400f | #7e3c0e | 4.60 |
| marks `$ # ##` (3:1) | #a3622b | #965a28 | 3.08 |
| yellow window button (3:1) | #a8740c | #996a0b | 3.04 |

Body text (7.68) and headings (9.60) needed nothing.

## Contrast

Text sits on the glass, and the glass on the leaves. The worst case is text over the darkest of the
six light leaf colours with **no blur at all** (blur only mixes in the lighter paper, so real
contrast is higher). Every figure above is that worst case, at a 20% window tint; on the title bar
(35% over the window's 20%) every text colour does better still, and the window buttons pass 3:1.

How far the old colours would have allowed, for the record:

| window tint | secondary text | marks | |
|---|---|---|---|
| 50% | 5.18 | 3.31 | pass |
| 40% | 4.84 | 3.10 | pass |
| 35% | 4.68 | 2.99 | fail |
| 20% | 4.21 | 2.70 | fail |

**An older gap, fixed on the way:** the yellow window button was 2.98:1 over the darkest leaf even
before this change (it had been checked against the title bar over plain paper). It now passes.

## How it was checked

The contrast tables above (WCAG formula); screenshots in light mode at 8px, 4px and 2px blur, to
choose: at 4px the leaves read clearly through the glass and the text stays comfortable; at 2px
the leaves start to compete with the words.

![4px, chosen](images/29-glass-light.png)
![8px](images/29-glass-blur-8.png)
![2px](images/29-glass-blur-2.png)

## Learnings

1. **Ask what "frosty" means.** It can mean blurrier or clearer; I guessed wrong once. A screenshot
   of two options would have settled it in one go.
2. **Contrast sets the floor for transparency, and the colours can move it.** The lowest tint is
   wherever the weakest text colour still passes over the darkest leaf; darkening that colour a few
   per cent buys a much clearer pane.
3. **Blur hides more than tint.** At 8px the leaves were mush whatever the tint; at 4px they read.

## Questions you could be asked

- **Why not go to 0%?** Plain glass would need secondary text near #45433d and the orange marks
  much darker; the site would lose its warm, soft look. 20% keeps the colours almost unchanged.
- **Doesn't less blur hurt readability?** Not below the guarantee: the contrast was checked with no
  blur at all, so any blur only helps.
