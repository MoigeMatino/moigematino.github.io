# 19: A terminal in the title bar, and a 404 page

Date: 2026-12-23. Status: in review (pull request).

## In plain words

The title bar has always looked like a terminal prompt. Now it is one: click after the `$` (or
press `/`), type `help`, and press Enter. Commands answer under the bar: who I am, what I work with,
the articles, how long I've been doing this, and `sudo hire agatha`, which runs a checklist and
ends with a link to talk. A missing page now answers like a shell too, and points to the real
folders. None of it is needed to use the site: every page is still a normal link away.

## Plan

From the owner's enhancement brief (§4 and §10): an interactive terminal with `help`, `whoami`,
`stack`, `projects`, `writing`, `about`, `uptime`, `coffee`, `sudo hire agatha` and `clear`;
history on ↑/↓; works on phones; an easter egg; a 404 page; a footer message that changes. The
owner chose a checklist and a clickable LinkedIn link for `sudo hire agatha`, never opening a tab
on its own.

## What was done, and how

- **The input sits after the `$`** in the title bar (`src/components/Header.astro`). The blinking
  block cursor stays until you click there; then the real caret shows. The input is next to,
  not inside, the decorative typing area, which screen readers skip; it has its own label.
- **Commands are a table** (`src/scripts/terminal.ts`): each has a one-line description (shown by
  `help`) and a function that prints lines. A line can hold links, so output can lead somewhere.
  Hidden commands (`rustle`, `sudo`, `vim`, `sudo rm -rf /`, `pwd`, `hello`) are a second table
  that `help` doesn't list; `help` says they exist.
- **`cd` really navigates**, and the next page's prompt types the `cd` itself, so moving through
  the site by typing and by clicking look the same. `cd ..` from an article goes to the list of
  articles.
- **Every fact is true**: `stack` is the CV's skills list plus the tariff-rag work; `uptime`
  counts from November 2019 (the CV's first engineering job); `ls writing` lists the published
  articles, built from the same list as the home page, so drafts never show.
- **Friendly when wrong**: unknown commands get "Did you mean help?" (edit distance of 2 or
  less), matching ignores case, Tab completes, ↑/↓ recall up to 50 lines for the visit, Esc clears
  the line, then closes the output.
- **Phones**: the input uses 16px type on touch screens so the browser doesn't zoom in, and the
  output wraps.
- **404** (`src/pages/404.astro`): `$ cd ~/the/address`, `cd: no such file or directory`, then
  `ls ~` with the three folders. GitHub Pages serves it for any missing address.
- **Footer message of the day**: one of seven true lines ("tip: click a leaf. It grows back.",
  "no tracking, no cookies", ...), picked on each page view.

## Two older layout bugs, fixed on the way

- **The footer was indented 36px further than everything else.** `.wrap` measures its width in
  characters, and the footer set smaller type on the container, which made the container narrower.
  The smaller type now goes on the lines inside. The terminal's output had the same problem on its
  first try.
- **On narrow phones `$ theme --dark` was cut off** at the right edge (live on `main`). The menu
  now wraps it onto the next line.

## How it was checked

Every command was run in headless Chrome and its output recorded: all eleven listed commands,
`hepl` (suggests `help`), `HELP`, history, Tab, `theme` both ways, `clear`, Esc. `cd` was run from
the home page, a section, an article and with a folder that doesn't exist, inside a frame, and
the frame's address read afterwards. Positions were measured to confirm the bar, the output, the
page and the footer all start at the same x.

![sudo hire agatha](images/19-sudo-hire.png)
![On a phone](images/19-phone.png)
![404](images/19-404.png)

## Learnings

1. **A width in `ch` follows the font size of the element it's on.** Change the font size on the
   container and you change the container.
2. **Keep the terminal optional.** It's a delight for the curious, never a gate: the links do
   everything it does.

## Questions you could be asked

- **Isn't a fake terminal a gimmick?** It's opt-in and small (one file, a table of commands), and
  each answer is useful: the stack, the articles, a way to get in touch.
- **How do you add a command?** One entry in `COMMANDS` with a description and a function; `help`
  lists it automatically.
- **Accessibility?** The input has a label, the output is a live region so screen readers read
  replies, and nothing is reachable only through it.
