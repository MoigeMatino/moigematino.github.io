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

| | light (before) | light (now) | dark (unchanged) |
|---|---|---|---|
| window tint | 50% | 40% | 50% |
| title bar tint | 55% | 50% | 55% |
| blur | 10px, saturation 160% | 8px, saturation 160% | 10px, saturation 160% |

The blur is now a per-theme setting (`--glass-blur`), also used by the restore button in the dock.

## Contrast: why 40%

Text sits on the glass, and the glass sits on the leaves. The worst case is text over the darkest
leaf with no blur at all (blur only mixes in the lighter paper, which helps). For each tint the
worst contrast of each text colour over each of the six light leaf colours:

| window tint | text | secondary | link | prompt user | marks (3:1) | |
|---|---|---|---|---|---|---|
| 50% | 9.44 | 5.18 | 5.59 | 5.22 | 3.31 | pass |
| **40%** | 8.82 | 4.84 | 5.22 | 4.88 | 3.10 | **pass** |
| 35% | 8.53 | 4.68 | 5.05 | 4.72 | 2.99 | fail (marks) |
| 30% | 8.24 | 4.52 | 4.88 | 4.56 | 2.89 | fail |
| 0% | 6.65 | 3.65 | 3.94 | 3.68 | 2.34 | fail |

So 40% is the clearest the window can be. The title bar, checked the same way on its own (it
actually sits on top of the window's glass, so this is on the safe side), passes at 50% (marks
3.06) and fails at 45%.

## How it was checked

The contrast table above (computed with the WCAG formula); a screenshot in light mode, where the
leaves now show through behind the text.

![Light mode](images/29-glass-light.png)

## Learnings

1. **Ask what "frosty" means.** It can mean blurrier or clearer; I guessed wrong once. A screenshot
   of two options would have settled it in one go.
2. **Contrast sets the floor for transparency.** The design question "how clear?" has a numeric
   answer: the lowest tint where the weakest text colour still passes over the darkest leaf.

## Questions you could be asked

- **Why not go clearer and darken the text instead?** The text colours are shared across the site
  and already tuned; 40% got most of the clarity without touching them.
