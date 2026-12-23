# 31: A new home intro

Date: 2026-12-23. Status: in review (pull request). Closes #9.

## In plain words

The first lines a visitor reads under "Hi, I'm Agatha." now say what she does every day (backend
systems and APIs in Python), what she's exploring (AI that earns trust), and a little about her
outside work (baking, hiking). Agatha wrote them.

## Plan

From #9: two to three short sentences under the typed greeting that say who Agatha is in a few
seconds. I drafted three versions; Agatha wrote her own from them.

## What was done

Her text, with two changes:
- **No "I'm Agatha,"** at the start: the heading right above it already says "Hi, I'm Agatha.", so
  the intro opens "A software engineer building backend systems and APIs in Python."
- **No "in Kenya"**: her call. It's still in `whoami` and `man agatha`; the About page is the place
  for it if it matters (for example to someone thinking about time zones).

The line about the terminal ("type `help` after the `$` at the top") and the two links stay
underneath, as before.

Rejected along the way: "the occasional 2 a.m. bug" (Agatha: too cliché).

## How it was checked

Screenshots on a desktop and at phone width.

![Desktop](images/31-intro.png)
![Phone](images/31-intro-phone.png)

## Learnings

1. **Read text in place.** "I'm Agatha" was fine on its own and repetitive under the heading;
   you only see that on the page.

## Questions you could be asked

- **Why mention baking and hiking on a portfolio's home page?** A person is easier to remember
  than a stack, and it's the same voice as the terminal's eggs.
