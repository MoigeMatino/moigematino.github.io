# 55: PulseCheck's card gets the new demo video

Date: 2027-01-02. Status: in review (pull request). Closes #86.

## In plain words

PulseCheck's card played a recording from 31 December. Since then the dashboard gained a way to
click any moment on its graph and see what happened then, a row of boxes showing failed checks, a
Certificates page and sample access tokens. The card now plays the new 82-second recording, which
shows all of them.

## What was done

- `public/videos/pulsecheck-demo.mp4` (2.2 MB, was 1.3 MB) and its poster, from `make video` in
  pulse-check (#220 there).
- The caption says 82 seconds instead of 47.
- Checked with `npm run build`.

## Questions you could be asked

**Why not link the video from the PulseCheck repository instead of copying it?**
GitHub serves repository files as downloads, not as video for a page to play, and a copy keeps
the site working if the repository moves. The file is small enough to keep here.

**Does a longer video cost visitors anything?**
The card shows the poster first and loads the video only when someone presses play.
