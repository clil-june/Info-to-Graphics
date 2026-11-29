# Capybara loading animation

The generation scene uses the owner's approved Vivid capybara fairy artwork. Its four 4 × 4 sprite sheets and wand positions are embedded in `index.html` between the `CAPYBARA_LOADER` markers. No new publishing asset paths or image services are required.

| State | Trigger | Behaviour |
| --- | --- | --- |
| Entrance | `startRun()` → `showGeneration()` | Walk from outside the left stage edge to centre in 2.6 seconds. |
| Dance | Entrance completes | Varied dance at `CAPYBARA_DANCE_SPEED = 1.2`; repeat for as long as the real request takes. Both paws stay raised through the full turns. |
| Finale | `endRun(true)` → `finishGeneration()` | Interrupt the current pose immediately; settle, bow, flourish, disappear into four-point stars. Reveal the ready result after `CAPYBARA_FINALE_MS = 2850`. |
| Cancel/error | `endRun(false)` | Remove the scene immediately; restore normal controls and show the app's existing error/cancel state. |

The waiting dance has no completion timer. The 2850 ms timer starts only after actual success. It also prevents background-tab animation throttling from hiding a ready result indefinitely. Controls remain locked until the finale ends. Starting a later run clears the previous reveal timer and animation frame.

The stage is filled with its current CSS background before drawing. `darken` compositing makes the artwork's near-white rectangular background match the grey scene. No white square is drawn over the stage. The capybara and scene preserve their aspect ratios at changing canvas sizes.

For `prefers-reduced-motion: reduce`, show a static character and reveal success after 250 ms. Asset decoding runs independently from generation; even missing images cannot prevent revealing the finished infographic.

Run lifecycle regressions with:

```sh
node --test tests/capybara-loader.test.cjs
```

These tests execute the exact loader extracted from `index.html` in a controlled DOM/canvas clock fixture. They do not make Claude calls or establish live Artifact compatibility. A Claude publish and a real generation remain separate verification steps recorded in `HANDOFF.md`.
