# 37: AGATHA.EXE

Date: 2026-12-24. Status: in review (pull request). Closes #10.

## In plain words

Under the introduction on the home page there's now a small panel styled like a program printing
its status: what Agatha is focused on, building and learning, her favourite tool, how she debugs,
and what she does offline. One line teases the terminal's coffee secret.

## Plan

From #10: a status readout with personality; the values in one data file; every value true.
I drafted from what Agatha had already said; she supplied the two only she knew: her favourite tool
right now is Claude Code, and she's learning "something in line with forward deployment
engineering, hence the tariff rag project" (written as the field's usual name, forward deployed
engineering).

## What was done

- `src/data/status.ts` holds the lines; edit them there.
- On the home page, after the intro: `$ ./agatha.exe --status`, then a framed panel titled
  AGATHA.EXE:

| | |
|---|---|
| status | building |
| current focus | AI that earns trust |
| now building | ask about any bank fee, get the exact figure and where it came from (links to Projects); first drafted as "a bank-fee assistant that cites its sources", which Agatha found unclear |
| learning | forward deployed engineering: AI on real problems, for real users |
| favourite tool | Claude Code |
| debugger | whiteboard marker (then the editor) |
| fuel | classified. (try coffee in the terminal) |
| offline | baking (carrot cake) · hiking |

- "fuel" doesn't give away the coffee confession; it points visitors at the terminal.
- **Typing it works too.** The page prints `$ ./agatha.exe --status`, and Agatha typed it into the
  terminal and got "command not found". Now `./agatha.exe` (with or without `--status`, with or
  without the `./`) prints the same readout from the same data file; any other option shows the
  usage. Not an easter egg: it's printed on the page.
- On a phone each label sits above its value.
- Contrast on the panel's own background, over the darkest leaf: labels 6.09:1, values 10.27,
  link and title 6.16.

## How it was checked

Screenshots in light, dark and at phone width; the contrast figures above.

![Light](images/37-status-light.png)
![Dark](images/37-status-dark.png)
![Phone](images/37-status-phone.png)

## Questions you could be asked

- **What's forward deployed engineering?** Engineers who work close to a customer's real problem,
  taking a technology (here AI) from a demo to something deployed that people use. The bank-fee
  assistant is practice at that: a real document, real questions, and an honest measure of how well
  it works.
