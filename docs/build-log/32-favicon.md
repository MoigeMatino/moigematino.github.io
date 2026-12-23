# 32: A favicon in the site's palette

Date: 2026-12-23. Status: in review (pull request). Closes #42.

## In plain words

The little icon in the browser tab was left over from the site's first colour scheme (dark blue
and purple). It's now a green terminal prompt with a small orange leaf where the cursor would be:
the site's two ideas, a terminal and leaves, in one mark.

## Plan

From #42 (Agatha: "something more... in theme?"). Three options drawn in the site's colours and
shown at real sizes in light and dark browser tabs; Agatha chose B.

![The three options](images/32-favicon-options.png)

- A, a sage leaf on paper: soft, but the pale square almost vanishes in a light browser's white tab.
- **B, the prompt with a leaf cursor**: chosen. Readable at 16 px, and stands out in light and dark.
- C, a leaf on charcoal: clear, but only half the identity.

## What was done

- `public/favicon.svg`: charcoal (#1a1a18, the dark theme's glass), a sage `>` (#9cc4a4) and an
  amber leaf (#e2a56a) with a dark vein.
- `public/apple-touch-icon.png`, 180 × 180, square (phones round the corners themselves), linked
  from the page head: iPhones and iPads use it on the home screen and don't use SVG icons.
- No Tokyo Night colours are left anywhere in the site.

## How it was checked

The options sheet above (16, 32, 64 and 128 px, light and dark tabs); the built site serves both
icons.

## Learnings

1. **Judge an icon at 16 px, on the tab.** At full size all three worked; in a white tab, A
   disappeared.
