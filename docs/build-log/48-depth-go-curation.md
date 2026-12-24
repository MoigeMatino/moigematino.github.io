# 48: Since 2019, in Python and Go; a curated project list

Date: 2026-12-24. Status: in review (pull request). Closes #67.

## In plain words

The site now says how long Agatha has been doing this (professionally since late 2019) and that
she works in Go as well as Python. The Projects page puts current work first and keeps older
first versions in a short list at the end. The code review agent, which was described as working
but is only a scaffold, is now honestly marked as being rebuilt.

## Plan

From the 24 December review (professional depth; too many older projects) and Agatha's answers:
she started building backend systems professionally in late 2019; she has handled Go services as
well as Python; keep PulseCheck and the caching proxy; no CV link, since LinkedIn does that job.

## What was done

- **Go and 2019, everywhere she's described:** the home intro ("in Python and Go"), the About lead
  ("I've built backend systems and APIs professionally since late 2019, in Python and Go"), the
  About page description, the terminal's `whoami` and `cat about.md`, and the hire checks
  ("Python, Go and backend engineering"). One wording, so they agree.
- **Projects, in this order:** featured, at work, open source, in progress, more projects, earlier
  work.
  - **In progress** gains the Claude code review agent, status "building": "Being rebuilt: an
    agent that reviews a pull request the way a senior engineer would, with read-only access to
    the code. It will be measured against bugs I plant on purpose." Before, it read as finished;
    the repository holds an empty agent class and a CLI that only answers `ping`.
  - **More projects** keeps two: PulseCheck (now "revamp next": Agatha sees it as the next one to
    gain AI features) and the caching proxy (no badge: it's a finished small project).
  - **Earlier work**, a compact list (name, link, one line, no badges): Peak Performance (its
    summary now says the repository is private, which is why there's no link), AfroBites, data
    structures and algorithms, and the WebSocket dashboard.
- The terminal's `projects` ends with "2 in progress, 6 more."

## How it was checked

Every self-description found by searching for "in Python"; the built pages and terminal script
checked for the new wording; the Projects page screenshotted.

![Projects, curated](images/48-projects-curated.png)

## Learnings

1. **A portfolio's claims need the same checking as its code.** The review agent's card promised
   features the repository didn't have, and nobody noticed until we looked inside.

## Questions you could be asked

- **Why move projects into a compact list instead of deleting them?** They're real work and show a
  path; they just shouldn't compete with the current, stronger projects for attention.
