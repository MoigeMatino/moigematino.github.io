# 36: Pull quotes in articles

Date: 2026-12-24. Status: in review (pull request). Closes #47.

## In plain words

Newspapers lift a striking sentence out of a story and print it large, so someone skimming still
catches the point. Articles on the site can now do that, and each article has one or two, chosen
from sentences Agatha already wrote.

## Plan

From #47 (Agatha's idea, sparked by the opinions in #12). A style any article can use from its
Markdown; quotes copied word for word from the article; hidden from screen readers so they don't
hear a sentence twice; Agatha approves the picks.

## What was done

- **The style** (`BlogPost.astro`): Fraunces, the heading serif, at about 1.25–1.55 rem and weight
  560, upright (the site has no italic Fraunces, and a faked one smudges); an orange opening quote
  mark; an orange rule above and a faint one below.
- **In Markdown**: `<aside class="pull-quote" aria-hidden="true">…</aside>` on its own line, a couple
  of paragraphs after the sentence it repeats. Documented in the README.
- **The picks** (a helper proposed three per article; each one was then checked word for word
  against the article before use):
  - CI/CD: "CI/CD changed the game completely by automating the integration, testing and deployment
    process."
  - Pre-commit hooks: "But let's really be honest: having to manually check code for formatting
    inconsistencies like missing new lines or checking for spelling mistakes is as fun as watching
    paint dry."
  - Every bank fee: "Same money, same destination, five times the fee." and "The model writes the
    sentence. The numbers come from rows a person has checked." (its closing line, placed mid-way
    as a teaser)
  - Git history: "Even if it's private today, it could be public tomorrow."
  - Teach an AI to say "I don't know" (still a draft): "A wrong bank fee with a confident source
    attached is worse than no answer at all, because the source makes you believe it." and "The
    score measures what a question is about, not whether the answer is actually there."
- Passed over: the CI/CD cake comparison (Agatha bakes, so it was tempting, but it has missing
  spaces, "ingredients(your code)", that would show at that size); two quotes from the same
  paragraph of one article.

## How it was checked

Every pick checked against its article's text, whitespace normalised; screenshots in light, dark and
at phone width.

![Light](images/36-pull-quote-light.png)
![Dark](images/36-pull-quote-dark.png)
![Phone](images/36-pull-quote-phone.png)

## Learnings

1. **Placement needs judgement.** An automatic rule (two paragraphs after the sentence, away from
   code and lists) worked for most articles; in the git article, lists and code pushed the quote
   eighty lines away, so it was placed by hand.

## Questions you could be asked

- **Why hide pull quotes from screen readers?** They repeat a sentence that's already in the text;
  read aloud, it's just the same sentence twice.
