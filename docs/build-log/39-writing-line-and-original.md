# 39: What I write about, and this site as the original

Date: 2026-12-24. Status: in review (pull request). Part of #14.

## In plain words

The article list on the home page now opens with one line saying what Agatha writes about. And
she decided where her new articles first appear: here, on her own site. Copies on dev.to and
elsewhere will point back to it, so search engines treat this site as the original.

## Plan

From #14: a line above the article list, Agatha's choice of where articles are first published,
then publish the two tariff-rag drafts on dates she sets.

## What was done

- **The line** (Agatha chose it from three drafts): "What I learn building software: the tools
  that keep code safe, and lately, AI that has to be right." It covers both halves of her
  writing: the 2024 articles on Git history, CI/CD and pre-commit hooks, and the AI work since.
  Set in the secondary text colour, under `$ ls -t writing/`.
- **The site as the original.** The earlier plan made dev.to the main copy; Agatha chose her own
  site, so she owns the address the articles build up. No code change was needed: an article
  without `canonicalURL` already names its own page as canonical. The README now says how to
  point each copy back here (dev.to `canonical_url`, Hashnode's republishing setting, Medium's
  import), and that only the three 2024 Hashnode articles go the other way.
- **Not yet done:** publishing the two drafts waits on dates from Agatha.

## How it was checked

The built home page contains the line; screenshots in light and on a phone in dark.

![Light](images/39-writing-light.png)
![Phone, dark](images/39-writing-phone-dark.png)

## Questions you could be asked

- **What's a canonical URL, and why does it matter for cross-posting?** When the same article is
  on several sites, search engines pick one to rank. The canonical link tells them which one is
  the original, so the copies don't compete with it and the credit goes to one address.
- **Why your own site rather than dev.to?** Platforms change rules and audiences; the address I
  own keeps whatever reputation the articles earn.
