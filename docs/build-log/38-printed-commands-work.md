# 38: Every command the site prints works when typed

Date: 2026-12-24. Status: in review (pull request). Closes #50. Builds on #49 (merge that first).

## In plain words

Each section of the site starts with a little command, as if a terminal had printed it:
`$ ls -t writing/`, `$ cat about.md`, `$ ls ~/links`. Visitors who use the site's terminal will
type them, and three answered "no such file". Now all of them work.

## Plan

From #50, after Agatha typed `./agatha.exe --status` from the new status panel and got "command not
found" (fixed in #49). A sweep of every command the pages print:

| Printed on | Command | Before | Now |
|---|---|---|---|
| Home | `./agatha.exe --status` | not found | the status readout (#49) |
| Home | `ls -t writing/` | "ls: -t: no such file" | the articles |
| About | `cat about.md` | no such file | About's first two paragraphs and a link |
| Footer | `ls ~/links` | no such file | github, linkedin, rss |
| Projects | `ls projects/` | worked | |
| 404 | `ls ~`, `cd ~/` | worked | |

## What was done

- **`ls` options**: `-a` still shows `.easter-eggs`; any other option (`-t`, `-l`) is accepted and
  ignored, as a forgiving shell would.
- **The trail** reads the folder after any options, so `ls -t writing/` counts as the `ls writing`
  step.
- **`ls ~/links`**: the footer's three links.
- **`cat about.md`** (also `about`, `~/about.md`): the About page's first two paragraphs, which no
  longer mention Kenya, so not `whoami`'s text, which still does, then "The whole page: about/". A
  comment says to keep it in step with `about.astro`.

## How it was checked

Headless Chrome: each printed command; `ls -a`, `ls -la`, `ls -t`; errors for `ls nowhere` and
`cat notes.txt`; and the trail at 4/7 after `whoami`, `stack`, `projects`, `ls -t writing/`.

## Learnings

1. **If you print a command, someone will type it.** The pages' little prompts are an invitation;
   every one should be a real command.
