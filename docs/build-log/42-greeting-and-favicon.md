# 42: The greeting types again; the favicon refreshes everywhere

Date: 2026-12-24. Status: in review (pull request). Closes #56 and #57.

## In plain words

Two things Agatha spotted. The "Hi, I'm Agatha." greeting had stopped typing itself, because of a
change I made when adding the status panel; it types again. And one article still showed the old
tab icon, because her browser remembered it; the icon now has a new address, so every browser
fetches the new one.

## What was done

- **#56, the greeting.** Its typing script found the greeting as "the element just before me".
  Adding the AGATHA.EXE panel (#49) put the panel in between, so the script found the panel, saw
  no heading and stopped without an error. It now finds the greeting by its class, `.intro`, and
  sits straight after it again.
- **#57, the favicon.** Every live page linked the new `/favicon.svg`; the old icon came from the
  browser's cache (browsers remember a page's icon, and that article's address had been opened
  while it was still a 404). It's now linked as `/favicon.svg?v=2`: a new address, fetched fresh.
  Bump the number whenever the icon changes.

## How it was checked

In headless Chrome on a first visit: 15 letters, 9 shown at 1.5 s, the heading complete
afterwards. The built pages link `/favicon.svg?v=2`.

## Learnings

1. **Find things by name, not by position.** "The element before me" broke silently the first time
   someone added markup. A class name says what it's looking for. (The 404 page's script uses
   position too; it's fine today, and worth the same change if that page grows.)
2. **A change can break something on another part of the page.** The status panel PR was checked
   for the panel, not for the greeting above it. Agatha caught it by using the site.

## Questions you could be asked

- **Why does a favicon stick after you change it?** Browsers cache icons hard and per page. Changing
  the file's address (a `?v=2` query) is the dependable way to make them fetch it again.
