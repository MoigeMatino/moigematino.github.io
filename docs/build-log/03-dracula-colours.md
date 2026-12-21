# 03: Dracula colours, and no cursor

Date: 2026-12-21. Status: done on the laptop; not published.

## In plain words

The site now uses the colours of Dracula, a popular colour theme for code editors such as VS Code:
a dark purple-grey background with green, purple, pink and cyan highlights. Devices set to light
mode get Alucard, Dracula's official light version. The blinking cursor at the end of the home
page is gone, because it made the page look like you could type into it.

## Plan

The owner asked for two changes: colours like VS Code's Dracula theme, and a rethink of the
blinking cursor, which "gives the impression that you can type and execute". The plan: map
Dracula's colours to the same jobs they do in the editor, check every colour's contrast before
using it, and remove anything that suggests the page takes input.

## What was done

- **Dark mode = Dracula:** background `#282a36`, text `#f8f8f2`; green `#50fa7b` for the user in
  the prompt, purple `#bd93f9` for the path and headings, pink `#ff79c6` for `$`, `#`, `##`, list
  dashes, tags and the current-page marker, cyan `#8be9fd` for links, orange `#ffb86c` for statuses
  like `[merged]`.
- **Light mode = Alucard** (Dracula's light theme) with the same roles: `#fffbeb` background,
  green `#14710a`, purple `#644ac9`, pink `#a3144d`, cyan `#036a96`, orange `#a34d14`.
- **Code blocks:** Shiki's `dracula` theme in dark mode; `github-light` in light mode, since Shiki
  has no Alucard theme.
- **The cursor and the empty prompt at the end of the home page are removed.** The `$` command
  lines stay: they read as a record of commands already run, with their output below.
- **Icon:** the `>_` prompt in Dracula purple and pink.

## Why

- **Contrast was measured, not guessed.** Every colour was checked against its background (the
  WCAG standard is at least 4.5:1 for text). All of Dracula's colours pass except its grey-blue
  "comment" colour, `#6272a4`, at 3.0:1. It's kept for decorative lines only, and dates, summaries
  and secondary text use a lighter tint of it, `#a1abcf` (6.3:1). Alucard passes throughout
  (5.6:1 to 15.9:1).
- **Why remove the cursor rather than restyle it:** a blinking cursor after a prompt is the
  universal sign for "type here". Any version of it promises input the page can't take. Removing it
  keeps the terminal feel without a false promise; the finished commands already carry the theme.

| Colour | Dark (on `#282a36`) | Light (on `#fffbeb`) |
|---|---|---|
| Text | 13.4:1 | 15.9:1 |
| Secondary text | 6.3:1 (`#a1abcf`) | 5.6:1 |
| Links (cyan) | 10.3:1 | 5.8:1 |
| Headings (purple) | 5.9:1 | 6.0:1 |
| Marks (pink) | 6.0:1 | 7.3:1 |
| Statuses (orange) | 8.4:1 | 5.6:1 |
| Dracula comment (decoration only) | 3.0:1 | n/a |

## How it was checked

- `npm run build`: no errors.
- Screenshots: home in dark and light, Projects in dark, and the end of an article in dark with
  its code block.

## Learnings

1. **A borrowed palette still needs checking.** Even a well-loved theme has a colour meant for
   things you're allowed to skim (code comments) that's too faint for things you must read.
2. **Use a theme's colours for the same jobs it uses them for.** Purple headings and pink marks look
   right to anyone who knows Dracula, because that's how it colours Markdown.
3. **Decoration can make promises.** A cursor says "you can type here"; if the page can't keep that
   promise, the decoration misleads.

## Open items

- Still from 01: the About page and intro in the owner's words; her LinkedIn address.
- Publishing to GitHub Pages.

## Questions you could be asked

- **Why Dracula?** It's one of the best-known editor themes, so the site reads as "made by a
  developer" at a glance, and it has an official light version for people who prefer light pages.
- **Is it accessible?** Every text colour meets the WCAG 4.5:1 contrast standard in both modes; the
  one Dracula colour that doesn't is used only for decoration.
- **Why did you remove the blinking cursor?** It suggested you could type into the page. A
  terminal look shouldn't pretend to be a terminal.
