# 46: The cursor moves up to the title bar

Date: 2026-12-24. Status: in review (pull request). Closes #63.

## In plain words

On a first visit, a cursor types "Hi, I'm Agatha." and then the title bar's cursor starts
blinking (#59). That hand-over was a fade and a swap: two cursors. Agatha wanted it to feel
organic. Now it's one cursor that moves: after two blinks at the end of the greeting, it glides up
in a gentle arc, shrinking to the title bar's size, and lands after the `$`, where it carries on
blinking.

## What was done

- The greeting's cursor blinks twice and no longer fades. A copy of it, at the same place, size and
  colour, flies to the title-bar cursor's place and size in 650 ms. The arc rises a little faster
  than it travels sideways, like a hand moving up, and eases in and out.
- On landing, the page drops the `hello-typing` mark (#59), the title-bar cursor appears in exactly
  that spot, and its blink restarts from "on", so it doesn't land in the blink's "off" half and
  vanish for a moment.
- If either end is off screen (the visitor has scrolled), or the browser can't animate elements,
  it hands over without the flight. Repeat visits and "reduce motion" are unchanged: the greeting
  doesn't type then.

## How it was checked

Headless Chrome, sampling the flying cursor every 80 ms: from 362,225 at 21×41 px through 350,159
(17×33) and 325,81 (11×21) to 318,63 (9×17), against a target of 317,60 at 9×17. Afterwards the
flying copy is gone and the title bar's cursor is showing. Agatha watches it locally before merging.

## Questions you could be asked

- **How do you animate something between two places in different parts of the page?** Measure
  both ends, put a fixed-position copy at the start, animate its position and size to the end,
  then swap in the real element. It's the "FLIP" idea: First, Last, Invert, Play.
