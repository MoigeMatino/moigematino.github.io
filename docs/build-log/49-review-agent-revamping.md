# 49: The review agent is the revamp in progress

Date: 2026-12-24. Status: in review (pull request). Closes #69.

## In plain words

The Projects page called PulseCheck "revamp next" while the code review agent, the project
actually being rebuilt, only said "building". Read together, it looked like PulseCheck was the
current work. Now the review agent says "revamping", with how far it has got, and PulseCheck is
"revamp planned" like the other older projects.

## Plan

Agatha: "it reads pulse check as next". One project should read as the current revamp.

## What was done

- A **revamping** status replaces "revamp next" (the type, its badge style and the terminal's
  colour for it). It sits on the review agent.
- The review agent's summary says where it is: "The agent is built and tested; next, a benchmark
  of bugs I plant on purpose".
- PulseCheck: "revamp planned".
- The status panel's **now building** line: "an AI code reviewer, tested against bugs I plant on
  purpose". The tariff assistant is deployed and waits on its API key; the review agent is what's
  being built.

## How it was checked

Built; the Projects page screenshotted; the status panel and the terminal's `projects` read back
from the built page. "revamping" reuses the "building" badge colour, already contrast-checked.

![In progress](images/49-revamping.png)

## Learnings

1. **Two labels can tell a story neither says alone.** "Building" next to "revamp next" read as
   "this one's next", the opposite of what was meant. Status words are read side by side.

## Questions you could be asked

- **Why not keep "revamp next" on PulseCheck? It is next.** It's next *after* the review agent.
  Next to a project only marked "building", it read as the current one. "Planned" is accurate
  without competing.
