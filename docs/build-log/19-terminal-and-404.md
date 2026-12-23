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

## Follow-up: a nudge, a trail, and a clearer coffee

The owner's review: visitors need a reason to try the terminal, then a reason to keep typing, like
a story that unlocks the next part; `coffee` didn't make sense; `sudo hire agatha` should lead to a
new tab.

- **The nudge.** Shells like fish suggest the next command in faded text after the cursor. The
  prompt does the same: on a first visit, `help` fades in after about two seconds with "← try
  typing here" (the hint is left out on narrow screens; the suggestion alone does it there). Tab or
  → takes the suggestion; Enter on an empty line runs it, since it's what's on screen. The home
  intro also says: "Or, if you like terminals, type help after the $ at the top."
- **The trail.** `help` ends with "New here? Follow the trail". Each of seven commands ends with a
  line of story and the next command, as a button that types itself into the prompt and runs (so
  it works on phones without typing), and the faded suggestion moves on with it:
  `[2/7] Every engineer has a toolbox. Open mine: stack`. The order is whoami → stack → projects →
  ls writing → uptime → coffee → sudo hire agatha; doing them out of order is fine, the next
  suggestion is always the first one not done. Progress lasts for the visit, across pages. The end:
  "That's the whole trail. A few commands are still hidden; rustle is a good place to start."
- **`projects`** is now a command: the featured and open-source work with live statuses, from
  the same data as the Projects page.
- **`coffee`** was a circular joke ("caffeine dependency not satisfied, retry with coffee") with
  no visible point. Now it brews (a progress bar fills) and serves numbered cups, each with its own
  line, up to the machine filing a complaint at cup 4.
- **`sudo hire agatha`** ends with `Open LinkedIn in a new tab to say hello? [Y/n]`. Enter (or y)
  opens it in a new tab, allowed because it comes straight from the keypress; if the browser blocks
  it anyway, the link is printed. n prints LinkedIn and GitHub links. Every link to another site in
  the output now opens in a new tab, so the visitor doesn't lose the site.
- **A bug found while testing:** a line made of one styled piece (the dim "↑ and ↓..." under
  `help`) made the printer throw, which stopped everything after it. It was in the first version
  too, unnoticed. Fixed by accepting a single piece as a line.

![The nudge on a first visit](images/19-nudge.png)

## Second follow-up: rethought as a product

The owner tried it and found three problems: it wasn't really typeable when following the trail,
the output filled up until you lost your place, and the flow wasn't playful. She also proposed a
gale for `rustle`. Looked at as a product, all three had the same root: the terminal was built
like a log, not like a story.

**What was wrong**

1. **Input and output lived in different places.** You typed in the title bar and read the answer
   below it; after clicking a step, the focus went nowhere, so the next thing you typed went
   nowhere either.
2. **Output only ever piled up.** Answers stacked under each other, and the newest was wherever the
   scroll happened to be.
3. **Progress was bookkeeping (`[3/7]`), not a reward.** Nothing happened for finishing.

**What changed**

- **A drawer with its own prompt line.** Clicking the title bar's prompt (or `/`) opens it with the
  cursor in its prompt line, which is boxed so it's obviously the place to type. After every
  command the focus comes back to it (on phones only if you were typing, so a tap on a step button
  doesn't pop the keyboard up).
- **One scene at a time.** Each command clears the screen and starts at the top; its lines arrive
  one after another (45 ms apart); then the story line types itself out under a dashed rule,
  ending with the next command as a button. A first open greets you: "This is a real terminal
  (well, a small one)." A later one: "Welcome back. Pick up where you left off."
- **Seven leaves for progress.** Outlined until done, filled when done, the next one breathing; a
  new one pops as it fills. Clicking a filled leaf replays that scene ("A rerun. Back to the
  trail: ...").
- **Friendlier misses:** "command not found: stak. So close. Did you mean [stack]".
- **The reward: the gale.** Finishing the trail says "You've earned something. Brace yourself,
  then: [rustle]". `rustle` (`leaf-gale` event, `LeafWallpaper.astro`): about six in ten leaves
  (at most 170) snap off as a wave passes from left to right, 80 more blow in from the left edge,
  and all of them stream across the screen in gusts and eddies on a second canvas above the page,
  so they fly over the window and its text (it ignores clicks). The wind builds for half a second,
  holds, and dies down over a second; the leaves slow, sink and fall away, and the stems regrow
  their leaves as usual. Still leaves for "reduce motion", with a line saying why.

**How it was checked:** the whole trail driven in headless Chrome: open with `/`, type `help`,
Enter on an empty line, a typo, a step button, typed steps, a replay from a leaf, the `[Y/n]`
answer (LinkedIn opened), Esc. Focus was in the prompt line after every step. The gale was
screenshotted at 0.9, 1.7 and 2.6 seconds.

![The drawer](images/19-drawer.png)
![On a phone](images/19-drawer-phone.png)
![The gale](images/19-gale.png)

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

![404](images/19-404.png)

## Learnings

1. **A width in `ch` follows the font size of the element it's on.** Change the font size on the
   container and you change the container.
2. **Tests must start clean.** A headless browser left over from a crashed run kept its session,
   and later runs reused it: a finished trail looked like a missing nudge.
3. **Keep the terminal optional.** It's a delight for the curious, never a gate: the links do
   everything it does.

## Questions you could be asked

- **Isn't a fake terminal a gimmick?** It's opt-in and small (one file, a table of commands), and
  each answer is useful: the stack, the articles, a way to get in touch.
- **What did the redesign teach you?** Put the input where the eye already is, show one thing at a
  time, and make progress visible and rewarded. The first version had every feature and still
  wasn't fun.
- **How do you get people to use it?** The same way a good shell does: suggest the next command,
  and make every answer end with a reason to type another.
- **How do you add a command?** One entry in `COMMANDS` with a description and a function; `help`
  lists it automatically.
- **Accessibility?** The input has a label, the output is a live region so screen readers read
  replies, and nothing is reachable only through it.
