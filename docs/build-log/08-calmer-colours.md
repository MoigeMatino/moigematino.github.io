# 08: Calmer colours: neutrals and one accent

Date: 2026-12-21. Status: done on the laptop; not published.

## In plain words

The site used six or seven bright colours at once, the way a code editor does. That looks fun but
not very grown-up on a website. Now most of the page is in calm off-whites (dark mode) or deep navy
(light mode), blue is kept for things you can click, and the green name in the corner is the one
splash of colour. It's still the same Tokyo Night look, just quieter.

## Plan

The owner asked whether the colours represent a professional website. My answer: the background,
glass and contrast do; the number of accent colours doesn't. Professional sites tend to use neutrals
plus one accent, with colour meaning "you can click this". Plan: keep the theme, cut the accents.

## What was done

| Role | Before (dark / light) | After (dark / light) |
|---|---|---|
| Headings | blue `#7aa2f7` / `#2959aa` | the text colour, a step brighter / deeper: `#dfe5fb` / `#232842` |
| Links, and the path in the prompt | cyan `#7dcfff` / teal `#005f80` (path was blue) | the one accent: `#7dcfff` / blue `#2959aa` |
| `$` `#` `##`, list dashes, the tag `#` | magenta `#bb9af7` / `#6d3fb4` | quiet grey-violet `#828bb8` / `#6f76a0` |
| Tag text (`ai`, `rag`) | magenta | secondary text |
| Statuses (`[merged]`) | orange `#ff9e64` / `#8f4a00` | secondary text |
| User in the prompt | green | green, unchanged: the signature |
| Window dots | red, yellow, green | unchanged: they're controls |

The dot field already used the link colours, so it matches without changes.

## Why

- **Colour should mean something.** With one accent, blue means "clickable"; before, blue meant
  heading, path or link depending on where you looked.
- **Headings don't need colour.** Size and weight already set them apart; a brighter or deeper
  shade of the text colour keeps them strong without adding a hue.
- **The theme survives.** Background, aurora, glass, the green prompt and the grey-violet marks are
  all Tokyo Night colours.

## How it was checked

- **Contrast over the worst spot** (glass over the brightest part of the wallpaper):

  | | Dark | Light |
  |---|---|---|
  | Headings | 9.2:1 | 10.9:1 |
  | Text | 7.2:1 | 8.3:1 |
  | Links | 6.7:1 | 5.1:1 |
  | Secondary text, statuses, tags | 5.5:1 | 5.3:1 |
  | Marks (decoration) | 3.5:1 | 3.3:1 |

  Marks are decoration that's repeated in words or structure; they still pass the 3:1 used for
  non-text graphics.
- **Before and after screenshots**, same pages and modes:
  - ![Home, dark](images/08-compare-home-dark.png)
  - ![Projects, dark](images/08-compare-projects-dark.png)
  - ![Article, light](images/08-compare-article-light.png)
  - ![Home, light](images/08-compare-home-light.png)
- `npm run build`: no errors.

## Learnings

1. **A theme is a palette, not a rulebook.** Editor themes use every colour because colour carries
   syntax; a website can borrow the palette and use much less of it.
2. **Naming colours by role paid off again.** The change was a handful of values; no page needed
   editing except pointing the prompt's path at the link colour.

## Questions you could be asked

- **Why so few colours?** So colour means something: blue is what you can click. Fewer hues also
  read as calmer and more deliberate.
- **Isn't it still a "theme" site?** The theme gives the character (navy, aurora, glass, the green
  prompt); restraint keeps it professional.
- **How did you check readability?** Measured every text colour against the glass where it's over
  the brightest part of the background; all text is above 5:1.
