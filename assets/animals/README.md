# I2G Animal Reference Bank V4

The bank includes 72 original SVG poses from 43 body types, 589 original named anatomical groups, 23 complete alternative modules, two selectable pattern layers and nine generated variation presets. The original V3 asset paths, IDs, geometry and related-animal mappings are preserved.

## Using the constructor

`constructor.json` is the data contract. Every base profile advertises its own part types, bounded proportion controls, compatible replacement sockets and pattern choices. A compatible alternative is mounted at the calibrated attachment point. Larger modules can contain separately editable torso and limb groups. A family may automatically supply the other matching modules needed for a clean joint: `moduleDefaults` defines that small set of defaults. The program needs only to resolve the closest base and select the available parts, colors and proportional controls. No library-wide permutation is required.

`compose.mjs` returns a standalone, editable SVG. It uses a browser's standard XML parser and requires no browser-side third-party dependency. The host application can pass a file loader, or host the bank beside the module.

```js
import { loadAnimalConstructor } from './compose.mjs';
const { config, compose } = await loadAnimalConstructor();

const fox = await compose('fox');
const variant = await compose({
  preset: 'fox',
  replacements: { tail: 'canid-low-tail' },
  slotScales: { tail: 1.02 },
  shape: { legs: [1, 1.06] },
  paint: { coat: '#C77E42', sock: '#4D443A' },
});
```

For custom species, select a `baseId` from `baseProfiles` and compatible choices from that base's `sockets`. `shape` accepts a uniform scale or two-axis scale for a semantic part kind. `aspect` changes overall proportions with all joins together. `colors` maps original flat fill colors, `partColors` overrides original fills by part ID, and `paint` controls the semantic colors of replacement paths. A `pattern` attaches to the applicable anatomical group so it follows that group's transformations.

A replacement's local attachment and each child group's pivot are expressed in its own SVG coordinate system. Replacement geometries feature closed fill paths with overlap at the attachment. The current calibrated alternatives cover standing rodent, standing canid, standing slim hoofed mammal, standing equid, perched songbird and swimming standard fish. The spot pattern is available on the standing cat. All 72 original bases support their listed bounded proportion and color controls. Large anatomy changes or body types outside these replacement families can require an additional compatible module. Five original poses have a narrower lower scale bound after the range tests.

## Files

- `assets/`, `catalog/`, `part-catalog/` contain the original V3 poses and their part previews.
- `alternatives/` contains the 23 socket modules and two independent pattern SVGs.
- `constructor.json` describes compatibility, mounts, ranges, and presets. `compose.mjs` is the reference composition module.
- `species-presets/` contains the nine generated examples (eight new species plus a spotted cat coat variation).
- `constructor-preview.png` displays the generated examples. `alternative-catalog.png` displays the standalone modules. `overview.png` covers the entire bank.
- `visual-review.csv`, `part-review.csv`, and `assembled-edit-review.csv` retain the V3 checks. `constructor-review.csv` reports the V4 rendering checks.

## Validation

The 72 V3 SVGs are byte-identical. All 23 new modules were independently parsed and rendered. Every generated stock pose has a continuous silhouette with no significant detached components. There are 175 executed combination/range tests: both limits of exposed base shape controls for all 72 original poses, both limits of replacement sizes and a part-scale edit for every preset, and four cross-variant tail substitutions. The final versions passed the measured connectivity and frame-margin checks. The stock illustrations and representative altered forms were also visually reviewed. The reference JS composition logic was executed in Node with a standard XML tree parser adapter and the resulting SVGs rendered with Inkscape. Integration with the application's current generation flow is a separate step.
