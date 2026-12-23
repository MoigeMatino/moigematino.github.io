# 20: Issue first, then a pull request

Date: 2026-12-23. Status: in review (pull request). Closes #19.

## In plain words

Every change to the site now starts as a written issue on GitHub, saying why it's needed, what's
proposed and how we'll know it's done, before any code. Then one pull request makes the change and
closes the issue. Work is easier to plan, discuss and look back on, and nothing gets built that
wasn't agreed first.

## Plan

The owner's decision, after the site review: document the review's open items as issues and
handle them one by one; from now on, any change goes through an issue first. Record the
workflow where it will be followed: the rules for working on the site (`CLAUDE.md`) and the
README.

## What was done

- **The backlog became issues.** The review's open items and the owner's new ideas were filed as
  #8–#25, each with Why, Proposal and a "Done when" checklist. Two labels were added:
  `needs agatha` (waiting on her wording or decision) and `blocked` (waiting on something outside
  the site, such as the tariff-rag API key or another project's maintainers).
- **`CLAUDE.md`**: "How changes are made" now starts with the issue, then one branch per issue,
  named after it, and a pull request that says `Closes #n`. It also says nothing about the owner
  is final until she approves it.
- **`README.md`**: the Publishing steps now start with the issue.
- **Templates**: "Change" and "Bug" issue templates (blank issues turned off, so every issue has
  the same shape), and a pull-request template that starts with `Closes #`.

## Why this way

- **A written "Done when" settles what finished means** before work starts, so a pull request can
  be checked against it.
- **Labels show what's waiting on whom.** At a glance: what can be built now, what needs the
  owner, what's stuck outside the site.
- **`Closes #n`** links the pull request to its issue and closes it on merge, so the issue list is
  always the true list of what's left.

## Learnings

1. **Writing it down finds the gaps.** Writing the review's items as issues surfaced gaps:
   the `rustke` report needed reproducing before a fix could be proposed (#8).

## Questions you could be asked

- **Isn't an issue for every small change overkill?** For one person, slightly. But it gives a
  public record of decisions, and anyone reading the repo can see what's planned and why.
- **How do you prioritise?** Foundations before what builds on them (the easter-egg counter
  before the eggs), work that needs nothing from the owner first, the final pass last.
