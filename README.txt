WINGSPAN SCOREKEEPER - VERSION 1.2.4

Built from the 1.2.0 package against the complete application specification.

Layout
- Bird Points: dashed panel keeps its original 444px height, with 15 identical rows filling it. On short screens the panel and the 0-9 buttons scale down together so Set stays in view.
- Undo, Clear and Set are in the same position on every calculator.
- Version footer shows on the main scorecard only.

Behaviour
- Bird and end-of-round entries are remembered, so a category can be reopened and corrected.
- Unfinished bird and end-of-round entries survive a page reload.
- Green and Blue selections are kept separately when switching view.
- Number buttons are disabled at 15 birds.
- Leading zeros no longer show on the keypad.
- No scoring rules changed. Existing personal bests are kept.

Upload index.html, manifest.webmanifest and sw.js to the GitHub Pages repository.
