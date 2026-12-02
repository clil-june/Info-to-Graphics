# I2G People Reference Bank V2

This revision uses the approved I2G flat editorial illustration language: organic silhouettes, rounded shapes, restrained facial features, grayscale clothing and contextual accents. All illustration geometry is vector geometry in SVG. Backgrounds are transparent. The bank includes 15 action poses, 15 profession presets, 10 head variants, 12 standalone hand illustrations and 18 standalone props from the existing I2G visual library.

## Contents

- `poses/` — full-body action templates.
- `professions/` — profession-specific illustrations (six presets reuse a suitable pose).
- `modules/heads/` — head and neck geometry with a calibrated attachment origin.
- `modules/hands/` and `modules/props/` — complete standalone SVG assets from the I2G Flat Isometric SVG Library V3.1.
- `catalog/` — visual sheets of the rendered poses, professions, modules and example combinations.
- `manifest.json` — asset paths, named editable part IDs, bounds, attachment origins and fill colors.
- `constructor.json` — currently calibrated head and object substitutions.
- `compose-person.mjs` — dependency-free Node.js composition helper.
- `render-review.csv` — rendering validation results.
- `variation-examples.json` — tested example constructor inputs.

## Example use

```js
import { loadPeopleConstructor } from './compose-person.mjs';
const { compose, manifest, config, renderModule } =
  await loadPeopleConstructor();

const doctor = compose({
  profession: 'doctor',
  head: '01-standing',
});

const worker = compose({
  pose: '14-holding',
  head: '02-walking',
  prop: 'clipboard',
});

const book = compose({ pose: '14-holding', prop: 'book' });
const grip = await renderModule('hands', 'grip');
```

The stock illustrations use independently named groups for the head, torso, visible arms, legs, hands and relevant objects. Some garment and limb details touch adjacent visible groups. Use `partColors` to recolor corresponding source fills across all affected parts; the manifest lists those fills. Head substitutions preserve the calibrated neck attachment and use an adjusted viewBox. The clipboard and book substitutes use the existing holding pose's contact geometry. New pose and grip combinations need their own calibration before use.

The figures are intentionally based on hand-shaped pose artwork, with visually verified substitutions. The constructor currently supports the combinations listed in its configuration rather than unconstrained joint articulation or automatic wardrobe fitting. Standalone props and hands can be used directly in other infographic layouts.

## Validation

All 70 SVG assets and 14 assembled examples were rendered and parsed. No embedded raster images, gradients, filters or text were present in the checked SVGs. All renders fit their viewBoxes. The pose, profession, head, hand, prop and variation catalogs provide the visual review of the actual SVG output. The constructor has been tested independently of the I2G app.
