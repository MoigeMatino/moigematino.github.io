# 29: Frostier glass in light mode

Date: 2026-12-23. Status: in review (pull request). Closes #37.

## In plain words

The terminal window is meant to look like frosted glass over the leaf wallpaper. At night it did;
by day the leaves showed through too clearly, more like a window than frost. Now the daytime glass
blurs the leaves into soft shapes and has a faint white glow at its edges.

## Plan

From #37 (Agatha: "the frost in light mode needs to be a bit more frosty, like it looks better in
dark mode"). Light mode only: more blur, less saturation, a whiter pane, a frost glow at the rim.

## What was done

Both themes used the same glass: 50% see-through, `blur(10px) saturate(160%)`. Over dark leaves
that's enough; over pale paper with bright sage leaves, the leaves stayed crisp and colourful. Now
the glass settings are per theme (`--glass-blur`, `--glass-frost`):

| | light (before) | light (now) | dark (unchanged) |
|---|---|---|---|
| tint | 50% | 60% | 50% |
| blur | 10px, saturation 160% | 18px, saturation 120% | 10px, saturation 160% |
| inner glow | white 4% | white 35% | white 4% |

The restore button in the dock uses the same glass.

**Contrast**: a more opaque pane is closer to the paper colour behind the text, so every text
contrast checked before can only go up.

## How it was checked

Screenshots in light mode before and after (the leaves behind the text went from crisp shapes to
soft blurs); dark mode's values are untouched.

![After](images/29-frost-light.png)

## Learnings

1. **Same glass, different backgrounds.** A blur that frosts dark leaves isn't enough for bright
   ones; how frosted glass looks depends on what's behind it.
