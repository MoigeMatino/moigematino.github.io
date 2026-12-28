# 51: A contents list in the README

Date: 2026-12-28. Status: in review (pull request). Closes #73.

## In plain words

The README now opens with a short list of its sections, linked, so a reader sees its shape at a
glance. Every project's README does this now. The intro also stopped saying the site would be
hosted "once published": it has been live for a while.

## What was done

- A **Contents** list after the intro, one link per `##` section, using GitHub's anchors.
- "hosted (once published)" became "hosted".
- Checked with `npm run build`; the anchors match the headings.

## Questions you could be asked

**Why bother with a contents list in a README this short?**
Consistency: every project's README opens the same way, so someone reading several of them knows
where to look.
