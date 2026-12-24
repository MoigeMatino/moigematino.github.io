# 41: Final pass: phones, keyboard, links and speed

Date: 2026-12-24. Status: in review (pull request). Closes #18.

## In plain words

A check of the whole site the way different visitors meet it: on a small phone, a tablet and a
desktop; with only a keyboard; with "reduce motion" switched on; and on a slow connection. Most of
it was already right. Three things weren't: keyboard users couldn't reach the menu, one article had
a link inside a link, and the window buttons were slightly too close together to tap reliably. All
three are fixed. One question, whether the frosted glass is smooth on a real phone, needs a real
phone: https://github.com/MoigeMatino/moigematino.github.io/issues/54.

## Plan

From #18: responsive at phone, tablet and desktop widths on every page; accessibility (headings,
labels, focus order, motion, the terminal with a keyboard); every link; page weight and smoothness.

## What was checked, and found

**Layout and basics.** Every page (home, about, projects, four articles, 404) at 320, 390, 768, 1024
and 1440 px, light and dark: 80 page views, checked by a script in headless Chrome.

- No page scrolls sideways. Wide code blocks scroll inside their own box, as intended.
- One `h1` per page, no skipped heading levels, no duplicate ids, every image has alt text, every
  input has a label, `lang="en"` and a title on every page.
- At 320 px the title-bar path shortens to `~/p…` by design.

**Fixed: keyboard users couldn't reach the menu.** The prompt in the title bar opened the terminal
as soon as it got focus and moved focus into the terminal's field. That field is the last thing in
the header, so the next Tab jumped to the page: `writing/`, `projects/`, `about/` and the theme
switch were skipped. My first fix, sending Tab from the terminal back to the menu, created a loop
(menu → terminal → menu…), a keyboard trap, which is worse; the tab walk caught it and it was
undone. The fix that stuck: focus no longer opens the terminal. Tab passes through the prompt like
any field; typing there opens the terminal and carries the letters over, as does Enter. While
the prompt has keyboard focus the whole prompt is outlined, since the field itself is half a
character wide. In the terminal, Tab with nothing typed now moves on instead of filling in the faded
suggestion (Enter already runs it); with something typed it still completes (`who` → `whoami`).

Tab order now, on the home page: minimise, reading mode, agatha@makori, home, the prompt, writing/,
projects/, about/, the theme switch, the page's links, then the footer. No loops.

![Keyboard focus on the title-bar prompt](images/41-keyboard-focus.png)

**Fixed: a link inside a link.** In "Code Quality on Autopilot", one reference was written as an
HTML link whose text was the address, and Markdown turned that address into a second link inside
it. Nested links are invalid, and screen readers announced an empty link. Rewritten as a Markdown
link like its neighbours.

**Fixed: the window buttons.** Each dot already had an invisible hit area larger than itself, but
with 8 px between dots the areas overlapped, leaving each about 22 px: under the 24 px minimum
(WCAG 2.5.8). Now 10 px apart with 24 px areas that just meet. The `~` link in the prompt is
narrower than 24 px; it passes because the same destination has a full-size target (the red dot,
and `agatha@makori`).

**Reduce motion.** With it on, on four pages: no running animations, and the wallpaper and fairy
lights canvases unchanged over a second.

**Links.** Every internal link, `#` anchor and asset resolves (0 broken). 33 external links: 31
return 200; LinkedIn returns 999, its answer to automated checkers (the profile is fine); and the
CI/CD article's `localhost:8000` links point at the reader's own machine, where they've just
started the app, so they're left as they are.

**Speed.** On a phone profile with slow 4G and a CPU slowed 4×: about 110 KB per page (158 KB with
an article's images), first paint in 2 to 3 seconds. Smoothness couldn't be judged here: frames
came out at about 14 a second, but the site's code used only about 5% of the time, and the rate
didn't change with the CPU at full speed or the wallpaper stopped. The test browser has no graphics
card, so drawing the frosted glass dominates. A real phone has to decide: https://github.com/MoigeMatino/moigematino.github.io/issues/54.

## Learnings

1. **Run the check again after the fix.** The first keyboard fix looked right in the code and
   created a trap; only walking the tab order again showed it.
2. **Opening things on focus is a keyboard hazard.** Focus is how keyboard users move through a
   page; anything that acts on focus moves them somewhere they didn't ask to go.
3. **Know what a measurement measures.** 14 frames a second looked alarming until varying one thing
   at a time showed it was the test browser's rendering, not the site.

## Questions you could be asked

- **What's a keyboard trap?** A place where Tab can't get you out, so a keyboard user is stuck.
  WCAG forbids it (2.1.2). My first fix made one; the automated tab walk caught it.
- **How big should tap targets be?** WCAG 2.2 asks for at least 24 by 24 CSS pixels, or enough
  space around a smaller one, or another full-size control that does the same thing.
- **How did you test without a phone?** Headless Chrome with phone sizes, slowed CPU and network,
  and scripts that walk the tab order and read each page's structure; then a real phone for what
  an emulator can't tell you, like how smooth the rendering is.
