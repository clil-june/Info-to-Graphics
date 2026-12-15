# Handoff

Last updated 2026-12-15 (Claude Code: installation guide for the project submission).

## Installation guide for the submission (Claude Code, 2026-12-15)

- **Owner asked:** for the project submission, a link to the tool or its download, and a clear explanation of how to download, connect and install it.
- **What changed:** new `INSTALL.md` (Hebrew, right to left), linked from the top of `README.md`. It covers the Info to Graphics 2 link, the ZIP of `feature/isometric-v2`, installing a personal copy through Claude Code, use and common problems. No change to `index.html` or to any Artifact.
- **What was verified:** the Info to Graphics 2 link opens signed out in the built-in browser; the public ZIP downloads, and its `index.html` and six reference images are there (`index.html` equals the branch, line endings aside); the guide was rendered through GitHub's Markdown API and checked in a screenshot.
- **Install test (2026-12-15):** Claude Code did what the install prompt asks, from the extracted public ZIP, in the owner's account: a new private Artifact "Info to Graphics 2 (install test)", https://claude.ai/artifact/7wmeuibHP9DB4BdAjLMyrP, version `1797352303-a23a`. The seven files and the exact capabilities were read back. Its runtime contract is **0.2.110** (the current default for new Artifacts), not the pinned 0.2.96.
- **Confirmed by the owner (2026-12-15):** Generate and link reading both work in that copy (contract 0.2.110).
- **Unverified:** the same steps by a person in a fresh account, and Generate from an outside account.
- **Still open:** the ZIP link points at `feature/isometric-v2`, because `main` is still `a9ffbe8` with the old interface. Keep this branch until `main` is updated (owner's decision), then change the link in `INSTALL.md`.

## Test Artifact synced with IG 2 version 36 (Claude Code, 2026-12-02)

- **Owner asked:** update "Info to Graphics (test)" to the latest version from GitHub.
- **Published:** https://claude.ai/artifact/W5yhe4sb99mtNeJP9fvsHF as **version 14, `1796204253-4761`**, page from `f98181b` (same `index.html` as IG 2 version 36, page from `3be4e9d`). The title is "Info to Graphics (test)"; the six `references/flat-isometric/prompt/*.webp` files were sent beside it. Capabilities (`sample` images, `downloads`, `host:claude_browser` `preview_start` and `get_page_text`) were carried forward. Its contract stays **0.2.99** (it was already 0.2.99 before this publish, not 0.2.96). Rollback: the previous version, `1795947055-eca5`.
- **What was verified:** the files listing of the live version shows the page and the six images, with the declared capabilities. The standalone `index.html` loaded in the built-in Chromium pane (local static server) with no console errors, and its inline script compiles (`new Function`, since Node is not on PATH on this machine).
- **Unverified:** a generation inside the test Artifact.

## New thinking capybara on the home page (Claude Code, 2026-12-09)

- The owner supplied a new thinking capybara without wings or tutu. Its grey background was removed in the browser (flood fill from the edges, softened edges), and it was cropped to the figure and embedded as a WebP (about 19 KB) in `.home-capy`.
- To keep the same size, `.home-capy` is now 90 design px wide, because the new drawing is narrower than the old one. The figure keeps its height: 140 px on screen at 1650 × 910, the same as before.
- Checked in the stub browser with a screenshot of the home page. `syncheck` 0 errors.
- Published to **Info to Graphics 2** as **version 37, `1796840278-efc9`** (page from `8b0c344`) with the new artifacts tools (`publish_files`). The capabilities, contract 0.2.96 and the six reference images were kept. The server wrapped the page in a small base style (14px system font, white background; the page's own styles override it), so the live index.html is 546 bytes larger than the local copy. Rollback: version 36, `1796204025-df70`.

## Style 2 people built from the owner's people bank (Claude Code, 2026-12-02)

### Branch / PR

- `feature/isometric-v2`, published to **Info to Graphics 2** as **version 36, `1796204025-df70`** (page from `3be4e9d`). Read back: present. Rollback: version 35, `1796203810-28e5`.

### Why

- Owner: "the whole point was for the bank to help you build people within the right context". The library's people come with fixed actions (watering, drinking, backpack), and those actions kept leaking unrelated content into the charts.

### What changed (`index.html`, Style 2)

- **`person:` placement is back.** `creatureArt` builds people from the people bank again; animals are still drawn by the model.
- **`setBankPerson(art, {old, accent})`:**
  - **`data-age="old"`:** the large near-black pieces of the person's `head` group (hair, beard) turn silver; small pieces (eyes, mouth) stay dark.
  - **`data-accent="#HEX"`:** the bank's accent colours (terracotta, teal, ochre and their tints) become that colour, keeping their lightness steps.
  - **`data-accent="none"`:** they become grey.
  - The aria-label becomes "Older person: …". The attributes are removed after use.
- **Rule 13 is now "People from the owner's people bank, built for this story"** (animals move to rule 14):
  - placement syntax;
  - choose the action or profession that fits: standing, walking or presenting for facts about who people are; the matching profession for work, health or school; the action for an activity;
  - `data-age="old"` for retirees and older people;
  - `data-accent` only when the garment or object is the fact, otherwise "none" with the colour on the key number;
  - different people for different groups, the same pose for compared items, and only library objects that belong to the story;
  - the list of 15 actions and 15 professions with ratios.
- **Rule 8:** people are built from the bank, never from the library's people, never drawn (children excepted). Rule 11's people part, the asset line and rule 7's age cue were updated to match. The guide picture's note now refers to rule 14.

### What was verified

- In the stub, `person:standing` and `person:walking` with `data-age="old"` and `data-accent="none"` rendered with silver hair, labelled "Older person". `person:doctor` rendered as the bank's doctor (no accent colours in that drawing). A screenshot was checked. `syncheck` 0 errors.

### Unverified

- Live generations; whether every accent tint maps well on all 30 people.

## Poses that fit the fact; no coloured props on people charts (Claude Code, 2026-12-02)

### Branch / PR

- `feature/isometric-v2`, published to **Info to Graphics 2** as **version 35, `1796203810-28e5`** (page from `9261851`). Read back: present. Rollback: version 34, `1796203541-9989`.

### What went wrong

- On the retirement chart the people were right (library people with silver hair), but they were doing unrelated things (watering a plant, walking with a backpack, drinking), and the plant carried the accent colour.

### What changed (`index.html`, Style 2)

- **Rule 11, TELLING OBJECTS, after the PEOPLE THEMSELVES part:**
  - Every library pose carries an action and an object that the reader takes as part of the message, so each pose is picked because its action belongs to the fact.
  - For facts about who people are (age, retirement, numbers, nationality), use calm neutral poses with no unrelated object: presenting or pointing (women), walking (a man). Never watering plants, drinking, cutting, reading, writing or a laptop unless the story is about that.
  - Use the same kind of pose for every compared item.
  - When people are the subject, props stay grey (`data-accent="none"`), and the leading colour goes on the key number.
- **ISO_CHECKS:** a new failure mode for a person doing something unrelated, compared people in distracting poses, or a prop in the accent colour when people are the subject.

### What was verified

- All present in Style 2's rules. `syncheck` 0 errors.

### Unverified

- Live generations.

## Library people, aged with silver hair (Claude Code, 2026-12-02)

### Branch / PR

- `feature/isometric-v2`, published to **Info to Graphics 2** as **version 34, `1796203541-9989`** (page from `87a455e`). Read back: present. Rollback: version 33, `1796202691-9381`.

### What went wrong

- Owner: the self-drawn people (rules from versions 31–33 told the model to draw retirees itself) "look awful"; the library people (Flat Isometric library) "are great, I just needed them to look old".

### What changed (`index.html`)

- **`ageLibraryPerson(art)`:** for `data-age="old"` on a library person (also accepts older, senior, elderly, retired).
  - The person's dark (`#252525`) and short mid-grey (`#666666`) shapes are split into their pieces. Hair pieces are recognised by position and size: dark hair starting in the top 15% of the figure, ending above 55%, at least 1% of the area (it may start lower under a cap); mid-grey hair in the top 6%, ending above 30%.
  - These are recoloured silver (`#C4C4C4`) in a path drawn under the dark details, so the eyes and lines stay on top.
  - The aria-label becomes "Older person: …". `data-age` was added to the SVG attribute allow-list.
- **Rules (Style 2):**
  - rule 8: "Always use library people for people; never draw an adult yourself. For retirees and older people, add data-age="old" (silver hair). Only children … are drawn by you."
  - the asset line documents `data-age="old"`;
  - rule 7's age cue points to `data-age`.
- **The drawn-people guide is removed:** no people row in the guide picture, no people bullet in rule 13 (back to "Animals"). The animal guide is unchanged.

### What was verified

- In the browser, all 18 library people were aged and viewed on one sheet: silver hair and beards, with clothes, faces, shoes and objects untouched. The one exception is reviewing-plans, whose hair is hidden under a hard hat.
- End to end in the stub: `walking` and `reading` with `data-age="old"` got silver hair and the "Older person" label; `pointing` without it was unchanged. `syncheck` 0 errors.

### Unverified

- Live generations (whether the model adds `data-age="old"` for retirement topics).

## The people bank as a guide in Style 2 (Claude Code, 2026-12-02)

### Branch / PR

- `feature/isometric-v2`, published to **Info to Graphics 2** as **version 33, `1796202691-9381`** (page from `62b57db`). Read back: present. Rollback: version 32, `1796202289-8ada`.

### What changed

- The owner asked why the people bank was not being used ("take from it what helps"). When rule 13 was made subordinate to rule 8 (version 27), the people guide had been dropped entirely. It is now back, built like the animal guide:
  - **Guide picture (Style 2):** always includes a grey row of up to three bank people (`peopleGuideFor`: named professions or actions, related words, then standing, walking, pointing), under any animal row.
  - **Note:** take from the people their proportions, natural poses, hair, hands, and the clothing and objects that show a role; draw the people of this question in this style, each the right age, sex and role.
  - **Rule 13 is now "Animals and people"**, with a people bullet: a head about a quarter of the height, a slim body with long legs, three-quarter poses that lean into the action, one big organic hair shape, large clear hands that really act, role clothing and objects, simple faces (solid dot eyes), connected bodies (never stick figures), and the story's age, sex and role (rule 7). The look stays rule 8's.
- Checked in the stub (Style 2, "At what age do people retire"): one grey PNG (57 KB) with standing, walking and pointing people, the note first, and the people bullet in rule 13. `syncheck` 0 errors.
- **Unverified:** live drawings of people.

## Retirement slide: buildings instead of people, mixed scale, a ringed eye (Claude Code, 2026-12-02)

### Branch / PR

- `feature/isometric-v2`, published to **Info to Graphics 2** as **version 32, `1796202289-8ada`** (page from `88b4527`). Read back: present. Rollback: version 31, `1796201816-45f4`.

### What went wrong

- "China's women workers retire youngest" showed a factory, an office block and a house as the subjects, with one small grey woman beside a toy-sized factory, and an eye drawn as a ringed dot (it read as concussed).
- Causes:
  - Style 2's rule 11 TELLING OBJECTS said that when the topic is about people, the object should carry the fact, standing large beside the person, and "never a person instead of the telling object";
  - no rule kept one real-world scale;
  - the leader "ringed dot" was reused as an eye.

### What changed (`index.html`)

- **Rule 11, TELLING OBJECTS (Style 2):**
  - A fact about something people use or do keeps its object.
  - A fact about the PEOPLE THEMSELVES (age, retirement, health, jobs, population, who does what) makes the people the large heroes: one figure or group per item, each the right age, sex and role. Buildings, places or objects never stand in for them; objects are small props.
- **Rule 8 people (Style 2):** two small SOLID dot eyes, never rings, ringed dots, dotted circles or spirals.
- **Rule 9, Craft (both styles):** ONE REAL-WORLD SCALE per scene. A person is tiny next to a factory or a house; never a toy building beside a life-size person. Otherwise use a backdrop or separate columns.
- **Rule 10 (both styles), a new failure mode:** a people question answered with buildings or objects, a person and a building at the same size, or eyes drawn as rings or spirals.

### What was verified

- All present in Style 1 and Style 2 rules (the eye rule in Style 2's people rule); the old "never a person instead of the telling object" wording is gone. `syncheck` 0 errors.

### Unverified

- Live generations.

## People and animals that fit the story (Claude Code, 2026-12-02)

### Branch / PR

- `feature/isometric-v2`, published to **Info to Graphics 2** as **version 31, `1796201816-45f4`** (page from `6cca6a5`). Read back: present. Rollback: version 30, `1796200671-35c0`.

### What went wrong

- A retirement-age infographic showed young people. In Style 2, rule 8 said "Use library people whenever possible", and every library person is a young or working-age adult. No rule asked for the people to match the story's age.

### What changed (`index.html`, both styles)

- **Rule 7, a new bullet, "CONTEXTUALLY CORRECT PEOPLE AND ANIMALS":** every figure is the one the story is about.
  - Match the age, sex, role, number and period in the sources and the question.
  - Retirees and older people look old (white, silver or thinning hair, a softer, slightly rounded posture, glasses or a cardigan where fitting). Children are small, with a larger head. Workers wear their real work clothes.
  - Never stand in a generic young adult. The same holds for animals (species, breed, life stage).
- **Rule 10, a new failure mode:** people or animals that contradict the story (young adults for retirees, adults for children, wrong sex, role, period, species or breed).
- **Style 2, rule 8:** "Use library people whenever they are the right people: all of them are young or working-age adults, so for retirees, older people or children draw the people yourself in this style, with the age cues in rule 7."

### What was verified

- The rule and the check are present in both Style 1's and Style 2's drawing rules; the Style 2 library line is changed. `syncheck` 0 errors.

### Unverified

- Live generations (for example, the retirement question again).

## Move bar removed for now (Claude Code, 2026-12-02)

- At the owner's request, the inactive Move Elements / Move Text bar is removed from the canvas (its markup only; the `.move-bar` styles stay for when it returns). Checked in the stub browser: no bar, and the infographic and summary are unchanged.
- Published as **version 30, `1796200671-35c0`** (page from `6f33ea0`). Read back: the bar markup is gone. Rollback: version 29, `1796200555-bee5`.

## No notices above the canvas (Claude Code, 2026-12-02)

### Branch / PR

- `feature/isometric-v2`, published to **Info to Graphics 2** as **version 29, `1796200555-bee5`** (page from `b24a21b`). Read back: present. Rollback: version 28, `1796200057-ff18`.

### What changed

- The owner asked to stop showing the notices above the infographic ("Numbers checked", "N numbers to double-check", "Shown more than once", "The drawing was cut off"). `renderStage` no longer adds them. `checkNumbers` still runs, but nothing is shown. The "Example" banner on the built-in example project is unchanged.

### What was verified

- In the stub browser, the calm-cat project (which had a "1 number to double-check" notice) shows no notices. `#stageTop` is empty and collapsed, so the picture starts at the top. `syncheck` 0 errors.

## Style 2 decides the look; the banks only teach anatomy (Claude Code, 2026-12-02)

### Branch / PR

- `feature/isometric-v2`, published to **Info to Graphics 2** as **version 27, `1796199681-ab91`** (page from `7404df6`). Read back: rule 13 present. Rollback: version 26, `1796199107-07c3`.

### What went wrong

- The owner said Style 2's cats ignored Style 2 and looked like Style 1, and that the guide broke what had been learned. The cause was my bank rules contradicting Style 2's rule 8 and its palette, which the model then followed:
  - the bank's colours and level of detail (3–7 fills, markings) instead of 2–3 muted tones of the animal's own colour, at most 4 hues, and the leading-item rule;
  - people: editorial figures with exact hex colours and "do not use the library's people", against rule 8's "Corporate Memphis … use library people whenever possible";
  - a colourful guide picture and a coloured construction example.

### What changed (`index.html`)

- `ANIMAL_GUIDE_RULES` and `PEOPLE_GUIDE_RULES` are removed. In their place is **rule 13** (`CREATURE_RULES`, Style 2 only), subordinate to rule 8 and the palette:
  - rule 8 and the palette decide how every animal looks; the bank teaches only anatomy (silhouette, proportions, how the parts join);
  - one connected animal, never blobs (rule 12's organic recipe);
  - each species and breed has its own proportions and a few simple telling features, in this style's flat language.
- **People:** back to Style 2's own rule 8 (library people, Corporate Memphis). The extra Isometric line is gone, and so is the people row in the guide picture. `peopleGuideFor` is unused.
- **Guide picture:** animals only, rendered in **grey** (canvas `grayscale(1)`), so it carries shape, not colour. There is no picture when the request names no animal.
- **Construction example:** outlines only, no fills, with "do not reuse these coordinates or this level of detail; draw in this infographic's own simpler style".
- Nothing is pasted from the banks (unchanged since version 25).

### What was verified

- Stub, Style 2, "calmest cat breed": the request starts with the anatomy note and carries one grey PNG (46 KB). Rule 13 is present, and "Use library people whenever possible" is present again. Absent: `#252526`, "do not use the library's people", the people-guide rules, and fills in the example. `syncheck` 0 errors.

### Follow-up (owner, 2026-12-02): the coloured animal in the same shapes as the grey one

- Owner: the grey British Shorthair is great, and the colour division by the style is good, but the orange Persian (lying) was drawn in blob shapes "of style 1". Cause: the construction example covered only the first matched pose (cat standing). The lying Persian had no example, and the note said "this infographic's own simpler style".
- Now there is one construction example per matched pose, up to 3 (cat standing and cat lying). Each says to draw every animal in that pose from it, keep this quality of outline, adapt proportions per breed, and colour by the style. "Simpler style" is gone.
- Rule 13 adds: every animal in one picture is built the same way with the same quality of outline. The leading one differs only in colour (and size), never a simpler, blobbier shape. Each pose is drawn from the example of that pose.
- Checked in the stub (Style 2, "calmest cat breed"): examples for cat standing and cat lying, the grey PNG, and the new rule are present; the request is about 61 K characters. `syncheck` 0 errors.
- Published as **version 28, `1796200057-ff18`** (page from `8652ee7`). Read back: present. Rollback: version 27, `1796199681-ab91`.

### Unverified

- Live Style 2 drawings of animals with this.

## Calm-cat slide: overlap inside a label, and blob animals (Claude Code, 2026-12-02)

### Branch / PR

- `feature/isometric-v2`, published to **Info to Graphics 2** as **version 26, `1796199107-07c3`** (page from `c902bfc`). Read back: both fixes present. Rollback: version 25, `1796198556-3051`.

### What went wrong

- **Overlap:** "British Shorthair" was on two lines over its own sub-label "Medium energy". The overlap guard compared lines of *different* labels, never the lines inside one label. `fitLabels` does fix this, but it skips labels inside `data-callout` groups, which is how the model wrote them.
- **Blobs:** the cats were ellipses and circles stuck together, with a floating head. The guide rules said "separate flat parts" without demanding one connected silhouette, and gave no real geometry to learn from.

### What changed (`index.html`)

- **`clearArtwork` → `restack(unit)`:** inside each label, lines are taken top to bottom. A line that starts above the bottom of a line above it in the same column moves down, together with everything below it in that label. It runs before the label checks and again in the LAST WORD sweep.
- **`ANIMAL_GUIDE_RULES`:** a new first rule, "ONE CONNECTED ANIMAL, NEVER BLOBS".
  - Parts are traced as Bézier paths in the real outline, never circles or ellipses stuck together.
  - Parts overlap generously: the neck as wide as the head's base and sunk into the body, legs growing out of the body, tail and ears rooted.
  - No gaps and no floating head; any part that could be lifted off as a blob is redrawn.
- **Construction example:** `animalSkeleton(id)`. When the request names animals, the note now includes the base silhouette of every part of the nearest bank drawing, as SVG with whole-number coordinates (about 5.5 KB for the cat). It is there to study how parts are traced and overlap, with an instruction not to reuse the coordinates unchanged.

### What was verified

- Stub fixture (`cats3test.js`: the slide's labels inside `data-callout` groups, with "British / Shorthair" in two tspans), 1650 × 910:
  - before the fix, the name (641–700) overlapped "Medium energy" (671–693);
  - after it, the name ends at 695 and "Medium energy" starts at 697, with no text overlaps anywhere.
- A Style 2 cat request carried the guide PNG and the construction example (5.5 KB). The example was rendered on its own and is one clean, connected cat. The new rule is present. `syncheck` 0 errors.

### Unverified

- Whether the live model now draws connected animals; this needs real generations.

## Animal and People reference banks in the app (Claude Code, 2026-12-02)

### Branch / PR

- `feature/isometric-v2`, published to **Info to Graphics 2** as **version 21, `1796196990-bf32`** (page from `5f6a0b8`), capabilities and contract 0.2.96 carried forward. Read back with `path: index.html`: the bank and `composeAnimal` are present. Rollback: version 20, `1796058867-bc5e`.

### What changed

- **The owner's banks are now in the repo:** `assets/animals` (I2G Animal Reference Bank V4) and `assets/people` (I2G People Reference Bank V2), copied from the owner's `Graphic Assets` folders. The animals' per-part preview PNGs (`part-catalog/`, 4 MB) were left out; everything else is as delivered.
- **`tools/build_creature_banks.js`** (Node, no packages) packs both banks into `index.html` as `CREATURE_BANK`, between the `/*CREATURE_BANK:START*/` markers, in the same way as the Flat Isometric library:
  - 71 animal poses, 23 swappable parts, 2 patterns, 10 species presets, and the alias list;
  - 30 people (15 actions, 15 professions);
  - about 2.2 MB. `index.html` is now about 5.2 MB.
  - Re-run it after changing a bank; never hand-edit that line.
- **Missing drawing:** `01-mouse-sitting.svg` is listed in the animal manifest but was not in the delivered folder (only its preview PNG). The tool skips it and prints a warning.
- **Capybara preset:** `assets/animals/app-presets.json` adds a capybara (the app's own preset, merged into the bank's presets). It is the mouse base with the compact rodent head and round body, no tail (a new `hide` field), a warm brown coat, shorter legs and a heavier aspect.
- **Runtime:** a DOM port of the bank's `compose.mjs`:
  - `composeAnimal` handles swapped parts at their calibrated anchors, part and whole-animal colours, paint roles, patterns, part proportions within the tested ranges, and the whole-animal aspect. It measures a tight viewBox from the drawing itself.
  - `resolveAnimal` accepts a preset ("fox"), an animal and pose ("dog-sitting"), a base id, or a related animal ("wolf", "crocodile", "bulbul").
  - `creatureArt` resolves `animal:`/`person:` names and caches the results.
  - `expandAssets` places `<g data-asset="animal:NAME" data-box=...>` and `person:NAME` like library assets: kept in proportion, centred, standing on the box's bottom edge, with an optional `data-flip="x"`.
- **Prompt:** `CREATURE_RULES` is added to the drawing rules of every style (Style 1 poster and the Isometric styles):
  - never draw an animal or a person by hand; place one from the banks;
  - how to name them, how to size the box (ratios listed), and to keep labels beside the drawing;
  - the bank list itself, about 2.9 KB.
  - The Isometric styles also say to use `person:` rather than the library's people.

### What was verified

- In the stub browser, every test name resolved (presets, animal-pose, related animals, base ids, people by profession and action), and unknown names ("unicorn", "astronaut") were rejected. Building the bank list took about 250 ms.
- A rendered sheet of 15 animals (all presets, including the capybara) and 5 people was checked by eye: all assembled cleanly.
- End to end: the habitat slide with `animal:capybara` ×3 and `person:gardener` rendered the bank drawings, with the overlap guard and type scale still working. The prompt contained the bank rules and list. No console errors. `syncheck` 0 errors.

### Follow-up (owner, 2026-12-02): the right animal or none

- The owner asked about otters and got a seal (the bank's related-animal list maps otter → seal). Owner's rule: a hand-drawn animal is better than the wrong animal.
- `resolveAnimal` now accepts only a ready species (preset), a base id, or the base animal's own name, with an optional pose. The related-animal aliases (otter → seal, lion → cat, panda → bear, crocodile → lizard, whale → dolphin, bulbul → sparrow and the rest) are no longer used. The bank list sent to the model no longer shows "also …".
- `CREATURE_RULES`: "THE RIGHT ANIMAL OR NONE". Use the bank only when the very animal is listed. Never stand in a relative or look-alike (examples given). Any other animal is drawn by hand in the house style, as before. People are still always from the bank.
- Checked in the stub browser: otter, sea lion, lion, panda, crocodile, whale and bulbul resolve to nothing. Capybara, fox, wolf, seal, seal-swimming, dog-sitting, cat, fish and heron-flying still resolve. `syncheck` 0 errors.
- If the model still writes `animal:otter`, that group is dropped (nothing is drawn there): the rule tells it to draw such animals itself.

- Published as **version 22, `1796197405-b839`** (page from `02dc7d3`). Read back: the exact-animal rule is present.

### Follow-up (owner, 2026-12-02): banks for Style 2 only

- The owner wants the whole Animal and People bank applied only in **Style 2** (the vivid Isometric style), not in Style 1 (the poster).
- `CREATURE_RULES` was removed from the poster style's drawing rules. Style 2 gets it through the Isometric rules (`STYLES.vivid.drawing` is built from `STYLES.isometric.drawing`). Checked: the poster rules have no bank text; the Style 2 rules have it, including "THE RIGHT ANIMAL OR NONE". In Style 1, animals and people are drawn by hand as before.
- Published as **version 23, `1796197463-c875`** (page from `7bc120f`). Read back: present. Rollback: version 22, `1796197405-b839`.

### Follow-up (owner, 2026-12-02): the animal bank is a guide, not a stencil

- The owner: "try and understand the principles of the animal styles in the bank, not copy paste the exact thing … now you make all the cats of all breeds look the same … the bank [is] a general shape guide."
- **Animals are no longer pasted:** `creatureArt('animal:…')` returns nothing, and the prompt no longer offers `animal:`. People are still placed from the people bank (`person:`).
- **The principles, measured across the 71 drawings, are in `ANIMAL_GUIDE_RULES`** (Style 2 only):
  - side view facing right; separate flat parts drawn back to front (far legs darker, tail, body, near legs, head, ears, muzzle, eye);
  - 6–12 parts and 15–50 shapes, no strokes at all, smooth organic silhouettes that overlap at the joints;
  - 3–7 flat fills: base coat, lighter belly, one shade tone, and real markings as shapes;
  - a small dark oval eye (about 1/8–1/5 of the head's height);
  - true proportions, slightly exaggerated, which is what separates breeds and species. Breeds of one kind must differ in head width, ears, coat length and pattern, tail and face.
- **Guide picture:** `animalGuideFor` finds the animals in the brief and project title, matching the bank's animal names, its related-animal list (here as a *guide*: otter → seal body type), plurals and a few common words (kitten, puppy, bird…). It picks at most two body types and four drawings. `animalGuideImage` renders those bank drawings into one PNG on white, which is attached to Style 2 requests with a note:
  - the picture is the nearest body type's construction;
  - draw the actual animals with their own proportions, colours and markings;
  - the construction notes from the bank's manifest (now included in `CREATURE_BANK`) are added.
- Checked in the stub browser:
  - "cat breeds" → cat standing and lying; "sea otters" → seal; "dogs vs wolves" → dog; "butterflies" → butterfly; "capybaras" → mouse; sky or tulip questions → no picture.
  - The PNG (68 KB) shows the two cats cleanly.
  - A Style 2 generation sent the prompt starting with the guide note plus one PNG image. The rules text was present and `animal:NAME` was gone. Style 1 has none of it.
  - No console errors; `syncheck` 0 errors.
- Published as **version 24, `1796198367-496c`** (page from `ed43238`). Read back: present. Rollback: version 23, `1796197463-c875`.
- **Unverified:** how much the live model's drawings improve, and whether different breeds now look different. This needs real generations.

### Follow-up (owner, 2026-12-02): people are a guide too

- Nothing from either bank is pasted any more: `creatureArt` returns nothing for `animal:` and `person:`, and the prompt no longer offers placing them.
- **`PEOPLE_GUIDE_RULES`** (Style 2), measured from the 30 people drawings:
  - flat editorial figures in three-quarter view, the head about a quarter of the height;
  - separate parts back to front (far leg, near leg, far arm, body, head, near arm, hands, object), no strokes; dark edges are filled shapes;
  - near-black `#252526` for hair, shoes, eyes and hand edges; very light skin and shirts; 2–3 greys for clothing; ONE accent on the role's object or garment;
  - one big organic hair shape, a restrained face, large clear hands doing the action; the role told by clothing and the held object;
  - every person an individual.
- The Isometric line now says to draw people as above and not to use the library's people assets.
- **One guide picture** with every Style 2 request (`animalGuideImage(ids, peopleIds)`): a top row with the nearest animal body types (only when the request names animals), and a row with up to three people from the bank.
  - People are chosen by `peopleGuideFor`: the professions or actions the request names, plus related words (hospital → doctor, patient → nurse, construction → builder, coffee → barista…), filled up with standing, walking and pointing.
  - The note says the picture shows how figures are built, that nothing in it is to be copied as is, and what to take from each row.
- Checked in the stub browser:
  - "nurses … hospital" → nurse, doctor, standing; "construction worker" → builder; "cat breeds" → 2 cats + 3 people (sheet viewed); "orange juice" → people only.
  - A Style 2 generation sent the guide note first plus one PNG (64 KB), with the people rules present.
  - `syncheck` 0 errors.
- Published as **version 25, `1796198556-3051`** (page from `d68d5ff`). Read back: present. Rollback: version 24, `1796198367-496c`.
- **Unverified:** the live model's drawings of people and animals with this guidance.

### Unverified

- Whether the live model actually places bank animals and people instead of drawing its own: this needs real generations.
- The people bank's head and prop swaps (`constructor.json`) are not used yet; only whole poses and professions are.

## Type hierarchy and layout grid (Claude Code, 2026-11-30)

### Branch / PR

- `feature/isometric-v2`, published to **Info to Graphics 2** as **version 20, `1796058867-bc5e`** (page from `9ecdde3`), capabilities and contract 0.2.96 carried forward. Read back with `path: index.html`: `typeScale` and rule 4h are present. Rollback: version 19, `1796058362-70fd`.

### Why

- In the owner's capybara habitat slide, every label was nearly as big as the headline and the sub-labels were almost as big as their labels. The hierarchy was unclear and the big text collided.
- Cause: the prompt sized labels as a share of the drawing's width (36–44 units on an 800-wide slide drawing, about 5%). That made them close to the headline's size on wide slides.
- The owner sent typography and grid references. Notes from them are in `docs/visual-communication-research.md`, section 11.

### What changed

- **Prompt rule 4g (type hierarchy):** the headline is the only big text. Every other level is a step of about 1.33× down from it, and also changes weight or colour:
  - one key number: at most 3/4 of the headline;
  - labels: 1/2, bold, ink;
  - sub-labels: 3/8, regular weight, secondary ink, smaller than their label;
  - source line: the smallest.
- The slide's label guidance changed from "36–44 units" to "about half the headline's size, around 24–28 units".
- **Prompt rule 4h (layout grid):**
  - an invisible column grid (12 columns for a slide, 6 for a post or A4) with equal gutters;
  - equal side margins and a bottom margin at least as large as the top;
  - one spacing unit for all gaps;
  - shared baselines and edges for labels, labels on the same side of their objects;
  - proximity, balance, biggest item first, and at most one break of the grid.
- **`typeScale(ig)`** runs in `fitArtwork` before `fitLabels` and the overlap guard. It measures every SVG text against the headline as shown on screen. It only ever shrinks text: a key number to 3/4, a label's main line to 1/2, its other lines and smaller tspans to 3/8 (and below 3/4 of the label). Lines of a shrunk label are re-stacked (1.3× their size). Pointer ends that started just above or below the label follow its new edge and stay under the now-narrower label.

### What was verified

- Stub browser at 1650 × 910 with the rebuilt habitat slide (headline 61 px on screen): labels 30 px, sub-labels 23 px, "5–16 ha" 46 px, no text overlaps. All three pointer lines start under their labels. Screenshot checked.
- The philodendron stub output: labels 30, sub-labels 23, note 25, no overlaps.
- `syncheck` 0 errors.

### Unverified

- Not yet in the live Artifact. Whether the model now follows rule 4h's grid on its own can only be seen in live generations: the app enforces the sizes, not the grid.

## Text never overlaps text: checked line by line (Claude Code, 2026-11-30)

### Branch / PR

- `feature/isometric-v2`, published to **Info to Graphics 2** as **version 19, `1796058362-70fd`** (page from `a83b560`), capabilities and contract 0.2.96 carried forward. Read back with `path: index.html`: the line-by-line check and the last-word sweep are present. Rollback: version 18, `1796056705-4a67`.

### What went wrong

- The owner's capybara habitat slide printed "Grassland" over "keep cool, escape predators". The guard in `clearArtwork` compared whole label blocks (a title plus its subtitle) and trimmed 12% off the top and bottom of each block for line spacing. On a two-line block that trim cut away most of the last line, so the clash between "Freshwater"'s subtitle and the "Grassland" title was never seen. The guard ran and left everything in place.

### What changed (`index.html`, `clearArtwork`)

- Label against label is now checked **line by line**: every line of a label against every line of every other label, both when deciding whether a label must move and when testing each spot it could move to. Line boxes are no longer trimmed, so two lines may not even touch.
- The scatter guard (which puts all labels back when moves grew the drawing by more than a third) no longer runs when any text sat on text.
- **Last word:** after everything else, any label with a line still on another label's line goes below everything, and the drawing grows.

### What was verified

- Rebuilt the slide as a stub fixture (`habitattest.js`, same words, sizes and positions) at 1650 × 910. Before the fix, the line check found "Grassland X keep cool, escape predators" and the guard left it. After the fix, "Grassland" and "for grazing" moved down 30 units, with no text overlapping any text, and the guard was not reverted. A screenshot was checked.
- Stress test: two label blocks moved on top of "Freshwater" (8 line clashes), guard re-run: 0 clashes, with the drawing grown at the top.
- `syncheck` 0 errors.

### Unverified

- Not yet in the live Artifact; other earlier fixtures were not re-run in this round.

## IG 2: thinking capybara on the home page (Claude Code, 2026-11-30)

### Branch / PR

- `feature/isometric-v2`, published to **Info to Graphics 2** as **version 18, `1796056705-4a67`** (page from `0a26b14`), capabilities and contract 0.2.96 carried forward. Read back with `path: index.html`: the home capybara is present. Rollback: version 17, `1796055208-1bc6`.

### What changed (`index.html` only)

- The owner's standing, thinking capybara (paw on chin, violet tutu) now stands at the bottom right of the home page: `.home-capy`, fixed 48 px from the right and 24 px from the bottom, 102 design px wide.
- That width makes its head (ears to snout) about as big as the peeking heads in the Source Library and Questions. The background was removed (flood fill, softened edges), and the picture was cropped to the figure and embedded as a 22 KB WebP.
- It is decorative (`aria-hidden`, no pointer events) and fades with the home page.

### What was verified

- Stub browser at 1650 × 910: the capybara measured 1521–1609 × 749–889 px; its head is about 73 px across, against 73–74 px for the peeking heads. A screenshot showed it at the bottom right below the project cards. Opening a project still hides the home page. `syncheck` 0 errors.

### Unverified

- Not in the live Artifact. With very many projects, cards scrolled to the bottom right could pass behind it.

## IG 2: the capybara peeks out of the open drawers (Claude Code, 2026-11-30)

### Branch / PR

- `feature/isometric-v2`, on top of Codex's outfit commit `f418404`. Published to **Info to Graphics 2** as **version 16, `1796054866-58d5`** (page from `00b0c0f`), capabilities and contract 0.2.96 carried forward. Read back with `path: index.html`: both capybaras are present. Rollback: version 15, `1796053425-e79a`.

### What changed (`index.html` only)

- The owner supplied two capybara pictures. Their light-grey background was removed in the browser: a flood fill from the edges, with softened, un-blended edge pixels. They were cropped and embedded as small WebP data URLs, about 6 KB and 8 KB.
  - **Source Library open:** the capybara looking up (`.peek-up`, 86 × 39 design px). It sits at the bottom right of the Source Library, 18 px from the right edge, peeking over the top of the Questions tab. It rises from behind the tab.
  - **Questions open:** half a capybara face (`.peek-side`, 68 × 102 design px) at the left edge of the Questions list, 138 px above the bottom. It slides in from the edge.
- Both fade and move with the shared `--glide` timing, start 0.25 s after the drawer opens, and leave at once when it closes. They are decorative (`aria-hidden`, no pointer events).
- The Questions drawer is stacked above the Source Library (`position:relative; z-index:1`), so the tab covers the capybara's chin. The open Source Library list has 80 px of bottom space, so names end above the capybara.

### What was verified

- Stub browser at 1650 × 910 (the size of the owner's screenshots). The looking-up capybara measured 147–221 × 812–845 px, with the Questions tab starting at 842; the owner's mark was about 158–228 × 808–842. The side capybara measured 17–76 × 704–792; the mark was about 15–68 × 712–795. Zoomed screenshots checked: no grey box around either. Only the open drawer's capybara shows. `syncheck` 0 errors.

### Follow-up (owner, 2026-11-30): full half circle, same size

- Published to **Info to Graphics 2** as **version 17, `1796055208-1bc6`** (page from `082b3c0`), capabilities and contract 0.2.96 carried forward. Read back with `path: index.html`: the new size is present. Rollback: version 16, `1796054866-58d5`.
- The owner's side picture was itself cut off at the bottom, and the face's centre sat 66 px off its left edge, so less than half showed. I fitted a circle to the face outline (centre x −66, y 423, radius 417 px of the original). I then continued the edge column and the bottom row to finish it as an exact half circle, with antialiased edges.
- New size `.peek-side` 53 × 85 design px, bottom 147 px (same centre as before), so its head is as big as the Source Library capybara's. In the stub browser at 1650 × 910 the side head measured 73 px tall; the looking-up head measured 74 px wide. The new image was viewed and the half circle is complete.

### Unverified

- Not watched at real speed or in the live Artifact. With a very long Questions list, questions can scroll behind the side capybara.

## Current task — outfit colours from the interface reference (Codex, 2026-11-30)

### Branch / PR

- `feature/isometric-v2`, based on `2e7ed98` (published **Info to Graphics 2 version 14, `1796027533-2b7f`**). Preserve its scrolling and transition changes.
- Restore point: `backup/before-capybara-outfit-2026-11-30` at `2e7ed98`; Claude restore point is version 14 (`1796027533-2b7f`).
- **Published (Claude Code, 2026-11-30):** Info to Graphics 2 **version 15, `1796053425-e79a`**, page from `f418404`, capabilities and contract 0.2.96 carried forward. Read back with `path: index.html`: the recoloured sheets and the version 14 scrolling code are present. Claude Code also viewed the `steps` and `spell` sheets (violet tutu, sky-blue bodice, pale-blue straps). The loader tests were not re-run there (Node 14 has no `--test`).

### What changed

- Recoloured the clothing in all four embedded capybara sprite sheets using the owner's attached interface screenshot: violet tutu (reference `#5151BF`), sky-blue bodice (`#78B9D9`), pale-blue straps/trim (`#A9D2E2`), retaining tonal fold shading.
- The sampled values are the dominant flat colours in the screenshot, not new interface CSS tokens. The app's own colours were not changed.
- Kept the caramel body, grey wings, gold crown/wand, teal wand star and the same dance poses.
- Only `CAPYBARA_ASSETS.sheets` changed in `index.html`. Verified that the rest of the page is byte-identical to the base after excluding this data declaration, including all animation timing, 1.2× dance speed, completion hook, error/cancel handling, UI, prompts and models. Wand coordinates are unchanged.

### What was verified

- Inspected all four recoloured 4 × 4 sheets, including full back views and raised-paw turns.
- Inline application script: `node --check` passed.
- Existing loader regressions: `node --test tests/capybara-loader.test.cjs`, 11 passed.
- Native Canvas render of the updated embedded artwork: dance/turn/finale snapshots inspected; background samples remained exactly `#e6e6e6` with no white rectangle. This does not substitute for a live Claude test.

### Still open / Next step

- Publish this branch to the existing **Info to Graphics 2** artifact `6KnKdpfNRPvkoabqAiZZH4` from the owner's Claude session, preserving contract `0.2.96` and existing capabilities/reference files. Record the resulting version here.
- Live Claude behaviour/publication has not been verified by Codex. GitHub updates do not themselves republish the artifact.

## IG 2: scrolling glides with the same timing (Claude Code, 2026-11-30)

### Branch / PR

- `feature/isometric-v2`, published to **Info to Graphics 2** as **version 14, `1796027533-2b7f`** (page from `c1e34ac`), capabilities and contract 0.2.96 carried forward. Read back with `path: index.html`: the wheel glide is present. Rollback: version 13, `1796027325-cecf`.

### What changed (`index.html` only)

- A mouse-wheel step on any scroll area (canvas, gallery, Source Library, Questions, home page) now glides to its place over 0.5 s with `cubic-bezier(.4,0,.2,1)`, the same as every other movement. Further steps while it moves extend the glide without restarting from rest.
- Left alone:
  - trackpads (small or fractional steps), which already scroll smoothly;
  - Ctrl+wheel zoom and Shift+wheel sideways scrolling;
  - users who ask for reduced motion.
- Dragging the scroll bar still follows the hand directly. A click or drag stops a glide. If animation frames are paused, a timer finishes the scroll after 0.65 s.

### What was verified

- Stub browser at 1920 × 1080, with frames stood in by a 16 ms timer because the pane was hidden. One 100 px wheel step moved the canvas 0 → 13 → 53 → 82 → 95 → 99 → 100 px over about 0.5 s. Two quick steps back glided to 0. A trackpad-sized step (7.5 px) and Ctrl+wheel were left to the browser. With frames frozen, the scroll still arrived at 100. `syncheck` 0 errors.

### Unverified

- Real mouse wheel at real speed; not in the live Artifact.

## IG 2: one smooth timing for every movement (Claude Code, 2026-11-30)

### Branch / PR

- `feature/isometric-v2`, published to **Info to Graphics 2** as **version 13, `1796027325-cecf`** (page from `c640c53`), capabilities and contract 0.2.96 carried forward. Read back with `path: index.html`: the smooth timing, home fade and toggle cross-fade are present. Rollback: version 12, `1796026927-d2e3`.

### What changed (`index.html` only)

- New token `--glide: .5s cubic-bezier(.4,0,.2,1)`, the drawers' and gallery's timing. It is now used for every movement and hover change.
- **Hovers fade:** links, source names and questions (the underline fades in), Generate, the attach button, the house shadow, the export format button and its menu items, the plus card on the home page, the remove × on sources, and the scroll bar.
- **Style toggle:** the pill glides (it was 0.2 s), and the background art cross-fades between Style 1 and Style 2 (it switched at once).
- **Home page:** fades and settles in when the house is clicked. Opening a project (a card or the plus) fades the home page away to reveal the project; before, both switched at once.
- **Export format menu:** fades and rises in, and fades out (it appeared and vanished at once). Open/closed is now read from the button's `aria-expanded`.
- **Gallery selection:** the Select button's change, the darkening of a chosen tile and its tick fade in and out.
- **Notices:** the small toast messages use the same timing.
- Reduced-motion users still get no animation (existing rule).

### What was verified

- Stub browser (`?stub=1`): listed the running transitions after each action. Home open, project open, style toggle, Select, tile select, and format menu open and close all ran at 500 ms with `cubic-bezier(0.4, 0, 0.2, 1)`. After finishing, the home page was hidden, the menu was hidden, and an outside click closed the menu. A zoomed screenshot showed the Style 2 pill above the cross-faded grey art. `syncheck` 0 errors; no console errors.

### Unverified

- Not watched with the eye at real speed (the preview pane was hidden); not in the live Artifact.
- The capybara loader keeps its own animation, and a new result still replaces the old one at once on the canvas.

## IG 2: still canvas, page-height scroll bar, no outlines, Enter generates (Claude Code, 2026-11-30)

### Branch / PR

- `feature/isometric-v2`, published to **Info to Graphics 2** as **version 12, `1796026927-d2e3`** (page from `92fbe57`), capabilities and contract 0.2.96 carried forward. Read back with `path: index.html`: the new scroll bar, gallery timing, Enter key and drawer fix are present. Rollback: version 11, `1795974529-2418`.

### What changed (`index.html` only)

- **Canvas hop:** the hidden full source names (`.name-full`, positioned absolutely) used the page as their containing block. They escaped the closed drawer's clipping and made the page taller than the window. A page scroll bar then came and went as the drawers moved, and the whole layout shifted 6 px sideways (the infographic resized). `.rail` and `.drawer-body` are now `position:relative`, so the page never overflows.
- **Scroll bar:** the canvas's native scroll bar is hidden. A short bar of our own (`#pageScroll` / `#pageScrollThumb`: 6 px wide, 48 design px long, `#d4d4d4`, darker on hover or drag) sits at the canvas's right edge. It travels from the top of the page to the bottom in proportion to the canvas scroll, and can be dragged. It is hidden when there is nothing to scroll. Wheel and touch scrolling are unchanged. Other scroll areas (drawers, gallery) keep the slim native bar.
- **Selection squares:** the global `:focus-visible` outline and the Stop link's outline are gone. `*:focus,*:focus-visible{outline:none}` removes browser focus outlines on every button, box and field.
- **Question box:** Enter generates (as clicking Generate, so nothing happens while it is disabled). Shift+Enter starts a new line. Ignored while an input method is composing.

### What was verified

- Local server with the stub runtime (`?stub=1`), built-in browser emulating 1920 × 1080, 15 sources and a result on the canvas. Opened and closed Source Library and Questions five times, stepping the transitions to 100 and 300 ms. The page height stayed 1080, the page width 1920, the canvas width 1544 and the infographic's position and width did not change at any point (before the fix, the canvas width alternated 1538/1544).
- Scroll bar: at the top, the thumb ran from 0 to 48 px; at the end of the canvas, from 1032 to 1080 (the window's bottom). A synthetic drag moved the canvas.
- Enter: plain Enter prevented the newline and clicked Generate once; Shift+Enter did neither. Computed outline `none` on the Generate button and the focused question box.
- `node syncheck.js index.html`: 1 script, 0 errors. No console errors.

### Follow-up (owner, 2026-11-30, before publishing)

- **Scroll bar length:** proportional again. Its length is the visible share of the canvas, measured against the whole page height, with a 24 px minimum. Its range stays top of page to bottom. Verified: ratio 0.839 gave a 907 px thumb in a 1080 px window, moving from 0–907 to 173–1080.
- **Gallery motion:** the panel slide and the darkened backdrop now use the drawers' timing and ease (0.5 s, `cubic-bezier(.4,0,.2,1)`). Before, they used 0.3 s and 0.25 s `ease`. The panel also stays visible while sliding out (before, it vanished at once on close). This covers closing with the arrow, the backdrop, Escape, and a click on a result to show it. Verified in the stub browser: 500 ms transform and opacity transitions, panel hidden at the end and backdrop removed. Not watched with the eye (the pane was hidden).

### Unverified

- Real mouse dragging and the look in the live Artifact; phone layout (≤840 px) with the new bar; keyboard-only users now see no focus ring (the owner asked for this).

### Next step

- Owner looks at Info to Graphics 2.

## Current task — capybara loading scene (Codex, 2026-11-29)

### Branch / PR

- Continue `feature/isometric-v2`, the branch used by **Info to Graphics 2**: https://claude.ai/artifact/6KnKdpfNRPvkoabqAiZZH4.
- Base updated during implementation to `fb71cd5` (version 10 handoff; page from `0ff8388`). Versions 9 and 10's house and drawer corrections are preserved. `main` is older and must not be used as the publication source for this change.
- Restore points: GitHub branch `backup/before-capybara-loader-2026-11-29` retains the initial version-8 base (`3475548`); `backup/before-capybara-loader-v10-2026-11-29` retains the current version-10 base (`fb71cd5`). Claude rollback: **Info to Graphics 2 version 10, `1795973854-4c46`**. Git and Claude rollback points are separate.

### What changed

- Replaced the pencil loader and the Done badge in `index.html` with the owner's approved Vivid capybara fairy. The four approved sprite sheets are embedded as WebP data URLs, so publishing requires no new files or network image requests.
- Entrance: walk from outside the left edge to the middle of the actual grey canvas in about 2.6 seconds.
- Waiting: varied steps, hops, wand flourishes and full turns with both paws overhead; **1.2× dance speed**, matching the last approved preview. The waiting loop reserves the final bow for actual completion.
- Completion: the existing `endRun(completed)` success branch immediately interrupts the current pose, settles, bows, raises the wand, and disappears in four-point stars. Result reveal after **2850 ms**, without waiting for the dance loop. No fake 30-second generation timer and no finish button.
- Stop/error: immediate cleanup without a success bow. Controls remain locked through the successful finale; a timer also reveals the result when animation frames are paused in a background tab.
- The stage background is composited before the sprite is drawn, with `darken` to remove the white frame rectangle verified in the preview. Reduced motion uses a static character and a 250 ms reveal. Late or failed image decoding does not delay a completed result.
- Generation prompts, models, library, source intake, result rendering and the latest interface corrections were not changed.

### What was verified

- `node --check` on the extracted inline application script.
- `node --test tests/capybara-loader.test.cjs`: 11 lifecycle checks passed, including automatic success, mid-turn interruption, early completion, cancellation, background tabs, reduced motion, missing/late images, restart cleanup, small/hidden stages and home navigation.
- Rendered the integrated loader with the native Canvas runtime (`@napi-rs/canvas`), inspected dance/raised-paw turn/finale snapshots, and sampled pixels around the sprite: exact stage grey `#e6e6e6`, with no white rectangle. This is a Canvas check, not a full browser or live Claude test.

### Browser check (Claude Code, 2026-11-29)

- Run in the built-in Chromium pane on the standalone `index.html` (`c18c434`) with the stand-in `window.claude` (`?stub=1`, answers slowed to 11-20 s), at 1440 × 810 and 1000 × 562.
  - **Dancing:** the capybara walks in and dances on the plain grey stage, with no white rectangle.
  - **Progress row:** "Magic coming soon…", the timer and Stop show in grey (`#7a7a7a`); nothing covers them.
  - **Success:** the result opened afterwards.
  - **Stop:** the loader disappeared at once, the status read "Stopped.", no result was added and Generate was enabled again.
  - **Console:** a fresh tab showed no errors. `node --check` passes.
- **Not run here:** `tests/capybara-loader.test.cjs` (`node --test` needs a newer Node than the v14 on this machine). The pane crops screenshots, so the bow and star exit were not seen frame by frame.

### Published (Claude Code, 2026-11-29)

- After confirming the live version was still 10 (`1795973854-4c46`), `index.html` from `c18c434` (title "Info to Graphics 2") went to Info to Graphics 2 as **version 11, `1795974529-2418`**. Contract `0.2.96`, capabilities and the six reference images were carried forward. A read-back contains the page. Rollback: version 10.

### Still open / unverified

- **Published as version 11 (see above).** Earlier note: The published Info to Graphics 2 is still version 10 unless a later publish is recorded below. GitHub source changes do not update the Artifact.
- Full browser and live Claude generation remain unverified in this environment. The installed Chromium executable is missing; downloading the headless browser was blocked (HTTP 403). No live generation was claimed.

### Next step

- From the Claude session signed in to the owner account, read the latest live Info to Graphics 2 version first, then publish this branch's `index.html` (same outer-wrapper handling as before), plus the existing six `references/flat-isometric/prompt/*.webp` files. Preserve contract **0.2.96** and the current `sample` (images), `downloads` and `host:claude_browser` MCP capabilities.
- Test a real generation, a Stop, and a ready result during a turn. Confirm the grey stage has no white rectangle. Record the published version and checks here. If Claude has newer unpublished work, integrate it before publishing; do not replace it with an older snapshot.

## IG 2: house hover shadow (Claude Code, 2026-11-29)

- **Owner asked:** a bit of a shadow when hovering on the house.
- **What changed (`index.html`):** `.home-btn:hover svg` and `:focus-visible svg` get `drop-shadow(0 3 4 design px, 25% black)`, fading in over 0.2 s.
- **What was verified** (built-in Chromium pane, local static server): a real pointer hover over the button matched `:hover` and computed the drop-shadow; the background stays transparent. `node --check` passes.
- **Published:** Info to Graphics 2 **version 10, `1795973854-4c46`**, from `0ff8388`, with capabilities and contract `0.2.96` carried forward.
- **Unverified:** inside claude.ai.

## IG 2: house and drawer arrows (Claude Code, 2026-11-29, fifth follow-up)

- **Owner asked for three changes:**
  1. The house without its background square.
  2. With Questions open, Source Library's indicator should be in its closed state.
  3. About 16 px between the arrow's bottom tip and the top of the drawer title.
- **What changed (`index.html`):**
  1. `.home-btn` has a transparent background (same 60 × 60 design px area and 48 px house).
  2. The down arrow now shows only on `.drawer[data-open]`; a raised but closed drawer keeps its handle line.
  3. An open drawer's header has `padding-top` of 26.5 design px and the arrow sits at `top` 6.
- **What was verified** (built-in Chromium pane, local static server, stand-in `window.claude`, 1920 × 1080 so 1 design px = 1 px; animations finished by hand):
  - `node --check`.
  - **Gap:** from the arrow tip to the title's glyph top (canvas `measureText` ascent) it is 16.0 px for both Source Library and Questions.
  - **Closed state:** with Questions open, Source Library's indicator is the 30 × 1 handle line.
  - **House:** the home button background is transparent.
- **Published:** Info to Graphics 2 **version 9, `1795973668-c001`**, from `315ac66`, with capabilities and contract `0.2.96` carried forward.
- **Unverified:** inside claude.ai.

## IG 2 corrections (Claude Code, 2026-11-29, fourth follow-up)

- **Owner asked for four corrections:**
  1. A question always starts with a capital letter.
  2. The drawer spacing was off against the frames, and the drawers bounced; they must stay glued to the floor.
  3. Bigger text in the question box and the answer paragraph, without changing the boxes.
  4. The home button becomes a square with the tab's corner radii and a larger house, ending on the same line as the project tab.
- **Causes found:**
  - Closed drawer lists kept their padding (44 design px), so the collapsed Source Library tab was 93 instead of about 60.
  - While closing, the drawers area (`justify-content` start) left spare space under the drawers, so the Questions tab rose off the floor (bottom 720 to 642) and came back.
  - With both the area and the drawer animating, closing first paused and then snapped.
- **What changed (`index.html`):**
  1. `::first-letter` capitalises `#summaryTitle`, the Questions buttons and the gallery captions (display only; the typed question is unchanged).
  2. **Drawers:**
     - `.drawers` has `justify-content:flex-end`; only the drawers area animates `flex-grow` (0.5 s, `cubic-bezier(.4,0,.2,1)`, no overshoot), between a tiny non-zero value and 1.
     - The drawer that fills it uses `data-grow`, set at once on open and removed 520 ms after the last one closes (`setDisclosure`), so the drawer closes with the area.
     - Closed lists have no vertical padding (animated).
  3. The question box text went from 13 to 16 design px (line-height 1.4) and the answer from 16 to 19; box sizes are unchanged.
  4. `.home-btn` is 60 × 60 design px with a 20 px top radius, flat at the bottom on the canvas line, and a 48 px house; the tabs row gap is 24 and its start 22 (past the canvas's rounded corner).
- **What was verified** (built-in Chromium pane, local static server, stand-in `window.claude` at `?stub=1`, 1280 × 720; positions in design px):
  - `node --check`.
  - **Collapsed:** Source Library top 934, Questions top 996, so 62 visible (frame 60).
  - **Animation:** the pane was hidden, which pauses animations, so it was stepped by hand (`currentTime` 0-500 ms). Opening moved Source Library 934 → 866 → 624 → 491 → 441 → 428 and closing 428 → 496 → 737 → 870 → 920 → 932. The Questions tab stayed at top 996 and bottom 1080 throughout.
  - **Capital letter:** `::first-letter` computes to uppercase.
  - **Text sizes:** question box 11.2 px and answer 13.3 px at this width; the question box stayed 268 × 113.
  - **Home square:** 340,17 at 63 × 63, beside the tab at 428,17 at 138 × 63, bottoms aligned, radius 14 14 0 0 at this width.
- **Published:** Info to Graphics 2 **version 8, `1795973319-a6af`**, from `d2694e0`, with capabilities and contract `0.2.96` carried forward.
- **Unverified:** the real-time feel of the animation in a visible window and in claude.ai.

## IG 2 corrections (Claude Code, 2026-11-29, third follow-up)

- **Owner asked for seven corrections:**
  1. A shorter scroll bar.
  2. A grey margin that stays at the top of the canvas while scrolling.
  3. The question asked as the summary title, instead of "Information Summary".
  4. Rounder corners on the parts shown: left-column fields and buttons, the picture and the summary panel, gallery tiles, the format button.
  5. A format menu that suits the design, without the blue square around the button.
  6. A refined rename line on the project cards, in a colour that fits.
  7. A gentler open and close for Source Library and Questions.
- **What changed (`index.html`):**
  1. The scroll-bar track has 64 px end margins.
  2. `.stage` has no top padding; a sticky `.stage::before` band (24 design px, canvas grey) stays at the top while the content scrolls under it. It is hidden during generation.
  3. `#summaryTitle` shows `versionBrief` of the shown version, falling back to "Information Summary".
  4. **Radii** (design px): left-column fields, paperclip, Ask box, Style toggle and Generate 8; Style pill 6; picture and summary 16; gallery tiles 8; project cards and "+" 10; Select 8; export controls 8.
  5. **Format menu:** the native `<select>` (kept hidden as the value holder for export) is driven by the app's own control: `#exportFormatBtn` (light blue, 8 radius, no outline; the chevron turns when open) and `#exportFormatMenu`, a white rounded list above the button with light-blue hover and the chosen format in blue. It closes on choice, outside click or Escape, and is disabled with Export.
  6. **Rename field:** no box, a 1 px bottom line in the app's blue, no focus outline, and a light-blue text selection.
  7. **Drawers:** `flex-grow` transitions (0.55 s, ease-out curve) on the drawers area and each drawer, a padding transition on the headers, and a fade on the lists. The lists stay in place while closed, using `inert` instead of `hidden` (`setDisclosure`), so they can fade.
- **What was verified** (built-in Chromium pane, local static server, stand-in `window.claude` at `?stub=1`, 1100 × 620):
  - `node --check`; a fresh tab showed no console errors.
  - **Summary title:** the shown version's question.
  - **Top margin:** scrolled 300 px, the canvas top edge still shows the grey band (sticky, 16.8 px at this width) and the picture passes under it.
  - **Drawers:** Source Library opening was midway at 0.15 s (y 366 on its way to 286), its list fully shown; closing faded the list to 0 and made it inert.
  - **Radii:** 5.6 px (8 design px) on the fields and Generate; 11.2 px (16) on the picture and summary.
  - **Format menu:** enabled after selecting a picture; opens above the button; no outline; choosing JPEG set the label and the value and closed the list.
  - **Rename:** 0 top border, a blue bottom line, no outline, no radius.
- **Published:** Info to Graphics 2 **version 7, `1795972493-be4c`**, from `db73cd5`, with capabilities and contract `0.2.96` carried forward.
- **Unverified:** inside claude.ai; keyboard arrow navigation in the format list (Tab and Enter work; there are no arrow keys).

## IG 2 polish (Claude Code, 2026-11-29, second follow-up)

- **Owner asked for five changes:**
  1. The question box must not be resizable; it scrolls when the question is long.
  2. The project tab should be smaller around the same-size name, with its bottom curving into the canvas.
  3. The export format arrow sat too far from the name and too close to the edge.
  4. The format menu and Export should be closer together.
  5. The scroll bar should be just a bar: no arrows, thinner, shorter and lighter grey.
- **What changed (`index.html`):**
  1. `.area`: `resize:none`, fixed height (108 design px) and `overflow-y:auto`.
  2. `.project-tab` fits its name (60 design px tall, 34 px side padding, 20 px top radius); the name sits in `#projectTabName`, which clips with an ellipsis. The tab no longer clips, so the curved feet (`::before` and `::after`) show.
  3. The format menu is `.format-select`: the visible name (`#exportFormatLabel`) and a chevron centred together 10 design px apart, with the real `<select>` laid transparently over the whole button. A `change` listener updates the name. Disabled shows at 50% opacity.
  4. The gap between format and Export went from 42 to 16 design px.
  5. Scroll bars everywhere in the app: 6 px wide, `#d4d4d4` thumb, no buttons, a transparent track with 24 px margins so the bar is shorter. Firefox gets thin `#d4d4d4` via `@supports`.
- **What was verified** (built-in Chromium pane, local static server, stand-in `window.claude` at `?stub=1`, 1440 × 810 and 1100 × 620):
  - `node --check`.
  - **Question box:** `resize:none`; it scrolls with a long question.
  - **Project tab:** 98 × 45 around "Plants" (name 47 px wide, 16.5 px text); the feet are visible.
  - **Format menu:** label-to-arrow gap 7 px, arrow centred with the name; switching to JPEG updated the label; enabled once a picture is selected.
  - **Format to Export:** 12 px apart.
  - **Canvas scroll bar:** 6 px wide, light grey, no arrows.
- **Published:** Info to Graphics 2 **version 6, `1795971762-cc0b`**, from `657f189`, with capabilities and contract `0.2.96` carried forward.
- **Unverified:** inside claude.ai; Firefox and Safari scroll bars.

## IG 2 proportions, questions and gallery clicks (Claude Code, 2026-11-29, follow-up)

- **Owner feedback:** everything looked bulkier and bigger than in the frames; the corner radii should match. A question in the Questions list should open its infographic. A gallery click outside Select mode should open that result on the main canvas.
- **Cause of the bulk:** the frames are 1920 px wide and every size had been set in fixed pixels, so on a smaller screen the controls kept their full size while the space around them shrank.
- **What changed (`index.html`):**
  - **Scaling:** the workspace part of `appcss` (everything before `.project-dialog`) now uses `--u`, one design pixel of the 1920-wide frames, `clamp(0.7px, 100vw / 1920, 1.4px)`. 215 sizes of 3 px or more became `calc(N * var(--u))`; hairlines stay. The phone layout (≤ 840 px) sets `--u:1px`. The dialog, toast and generation screen are unchanged.
  - **Measured against the frames:** the gallery has 116 px left padding, a 75 px top and 287 px tiles; the arrow sits 28 px in; the move bar is 76 px tall.
  - **Corner radii from the frames:** the picture and the summary 8, gallery tiles 2, project cards and "+" 4, Select 4, export controls 3. The project tab got curved feet into the canvas.
  - **New `showVersion(index)`:** shows a result on the canvas, loads its question and marks it in the gallery and the Questions list.
  - **Questions:** each question is a button that opens the latest infographic made for it; the current one is bold.
  - **Gallery:** a click outside Select mode calls `showVersion` and closes the gallery. `setGalleryOpen` now lets a close win over a pending slide-in (it found the panel reopening after a quick click).
- **What was verified** (built-in Chromium pane, local static server, stand-in `window.claude` at `?stub=1`, 1440 × 810, positions converted back to the 1920 frame):
  - `node --check`; a fresh tab showed no console errors.
  - **Left column (x, y, w, h), frame values in brackets:** logo 20,10,46,40 (20,10,44,38); Add Source 20,60,196,48 (196 × 48); paperclip 227,60,48,48; Ask Anything 20,124,255,108 (y 124); Style y 248 (249); Generate 20,300,255,60 (y 297); Source tab top 962 (960); Questions tab top 1021 (1020).
  - **Canvas:** house 320,5,64; tab 393,0,233,76; canvas from 302,76; move bar 859,990,410,72 (865,986,410,76).
  - **Gallery:** panel from x 1090 (1082), 830 wide; tile 287 × 161 at 145 (1198,145); format 200 × 40 and Export 372 × 40 at y 1021 (1020).
  - **Home page:** logo at 901,48 (903,50), 118 × 100; first card 340,220, 200 × 162 (340,223).
  - **Behaviour:** the two questions each showed their own infographic and question. A gallery click showed result 2 on the canvas and closed the gallery and backdrop, without selecting it. A quick open-then-close stays closed. Select mode still selects with the tint and check.
- **Published:** Info to Graphics 2 **version 5, `1795970117-ca38`**, from `fb7d380`. Capabilities and contract `0.2.96` were carried forward. It is shared as "Anyone with the link".
- **Unverified:** the look inside claude.ai at the owner's screen size; screens narrower than about 1280 px (sizes stop shrinking there, so the layout is slightly larger than the frames).

## IG 2 interface from the owner's frames (Claude Code, 2026-11-29)

- **Current task:** the owner redesigned the workspace in a series of frames, explained one by one, and asked that nothing be added beyond them ("It's important to me that you follow my instruction and not add anything I haven't told you to"). Work started on "Let's get going".
- **Branch / PR:** `feature/isometric-v2`; published only to Info to Graphics 2. `main` and the Q7iC Artifact are unchanged.
- **Owner's frames and answers:**
  - **Default page:** IG 2 logo, an "Add Source" field with a paperclip button, an "Ask Anything" box, the Style toggle, a purple Generate button, Source Library and Questions tabs at the foot of the left column, a home button and the project's name tab above a grey canvas, "Magic coming soon..." with sparkles when empty, a Move Elements / Move Text bar, and the gallery strip on the right.
  - **Home page:** reached from the house button. All projects as cards; a double-click on a name renames it; the purple "+" card makes a new project.
  - **Style toggle:** Poster is now "Style 1" (blue strip, light pill on the left) and Vivid is "Style 2" (grey strip, dark pill on the right); clicking switches between them.
  - **Source Library and Questions:** collapsed at the bottom and opening upward.
  - **Gallery:** slides in from the right over a darkened, blurred page. Select turns selection mode on (a selected picture gets a grey tint and a blue check). Format and Export are inactive until something is selected.
  - **Move bar:** the owner asked for it "there for now but inactive. I don't want it to do anything".
- **Decisions where the frames were silent** (owner sent no answer to the questions; simplest reading chosen):
  - **Questions:** lists the questions asked in this project, with no click action.
  - **Artwork:** the logo, house, picture icon, sparkles and Style strips are close redrawings in inline SVG, to be replaced with the owner's files.
  - **Selection:** a gallery click outside Select mode opens that result. Turning Select off clears the selection. New results are no longer pre-selected.
  - **Drawers:** only one opens at a time.
  - **Naming:** new projects are named "Project N" (the first one "Project 1").
- **What changed (`index.html`):**
  - **App styles and layout:** rewritten (the `appcss` block and the markup between `#app` and the project dialog). The old header, mobile tabs, project dropdown and three-button style switch are gone. The format picker stays hidden (16:9 only).
  - **JS:**
    - `setDisclosure` drives the two drawers (`data-open`, `data-raised`). New `renderQuestions`.
    - `renderProjects` fills `#projectTab`.
    - Home page: `openHome`, `renderHome`, `renameOnHome`, `nextProjectName`.
    - Gallery: `setGalleryOpen` and `setSelectMode`; the tile click opens or selects.
    - Style toggle: `#styleToggle` with `STYLE_NAMES`.
    - `addVersion` no longer pre-selects. The empty canvas shows sparkles; the summary panel has an "Information Summary" heading.
  - Generation, prompts, rendering, export, the summary and all checks are unchanged.
- **What was verified** (built-in Chromium pane, standalone `index.html` on the local static server, stand-in `window.claude` at `?stub=1`, 1920 × 1080):
  - `node --check` on the inline script. A fresh tab showed no console errors.
  - **Default page:** matches the frame.
  - **Generation:** the picture fills the canvas width (1463 px of 1531), the Information Summary panel is the same width below it, and the move bar floats over the bottom.
  - **Drawers:** each opens upward. With Questions open, Source Library's header stays visible above it. Opening one closes the other.
  - **Style toggle:** switches Style 1 ↔ Style 2 and the look matches both frames.
  - **Gallery:** opens with a backdrop and closes from the arrow. A click outside Select mode opens the result without selecting it. Format and Export are inactive until a picture is selected in Select mode, then active, with the tint and check.
  - **Home page:** lists the projects. A double-click renamed one (the tab updated), "+" made "Project 3" and opened it, and a card click opened a project.
  - **At 375 px:** no horizontal scroll; the gallery strip sits at mid-height.
  - **Caught during testing:** the opening `<style id="appcss">` tag was dropped by the first edit and restored. The Questions panel covered Source Library's title (spacing fixed). New results were pre-selected for export (removed).
- **Unverified:**
  - the look inside claude.ai;
  - a real PNG, JPEG or PDF export from the new panel;
  - real generations;
  - how closely the redrawn artwork matches the owner's originals.
- **Published:** Info to Graphics 2 **version 4, `1795969421-ce71`**, from `5865b0b` with the title "Info to Graphics 2". Capabilities and contract `0.2.96` were carried forward. At publish time the artifact was shared as "Anyone with the link" (the owner shared it).
- **Next step:** the owner sends the remaining frames, or the original artwork files; the owner reviews in Info to Graphics 2 before anything goes to `main`.

## Written summary under each infographic (Claude Code, 2026-11-29)

- **Current task:** the owner asked for "a little paragraph or a couple of sentences summarizing the information" beneath each infographic, in the space just below the picture in the workspace (marked on a screenshot).
- **Branch / PR:** `feature/isometric-v2` (the experiment branch). `main` is not changed until the owner approves.
- **What changed (`index.html`):**
  - **Prompt (`posterFormat`, so new posters, revisions and format switches alike):** a fifth output part, `<aside class="ig-summary">`. It holds two or three plain sentences, at most 60 words, that sum up what the infographic shows: the answer first, then what the drawing compares or explains. Only facts and numbers that appear in the infographic; no new facts, source names or advice. It is shown outside the image, does not count toward the word budget, and the infographic must still be complete without it.
  - **`visualPoster()`** keeps a top-level `aside.ig-summary` when it stores a version; the stored HTML is unchanged otherwise.
  - **`renderIG()`** takes the summary text out before rendering (into a `WeakMap`, `summaries`), so it never appears in the picture, the number check, the thumbnails or exports.
  - **`renderStage()`** shows it in the new `<p class="ig-summary-note" id="summaryNote">` below `#out`. While a summary is shown, `#stage[data-summary]` aligns the picture to the bottom of its area, so the text sits 16 px under the picture. It is hidden during generation and for versions without a summary (all versions made before this change).
- **What was verified** (built-in Chromium pane, standalone `index.html` on the local static server, stand-in `window.claude` at `?stub=1`, 1440 × 900):
  - `node --check` on the inline script.
  - **Prompt:** contains the `<aside class="ig-summary">` part.
  - **With a summary:** an answer that includes one shows the text under the picture (904 px wide, the picture's width, 16 px below it). The text is not in the poster.
  - **Without a summary:** an answer without one shows nothing there.
  - **Gallery:** going back to the first version brings its summary back.
  - **Console:** no errors.
  - **Caught during testing:** `visualPoster()` first removed the summary before it was stored; the allowed list was extended.
- **Published:** to Info to Graphics 2 (https://claude.ai/artifact/6KnKdpfNRPvkoabqAiZZH4) as **version 2, `1795964378-59cd`**, from `09216e6` with the title "Info to Graphics 2". Capabilities and contract `0.2.96` were carried forward. The artifact was still private ("readable by only you") at publish time. The main Artifact Q7iC is not changed.
- **Summary on the infographic's canvas (owner, 2026-11-29: "put the summary on a canvas like that of the infographic … its background matches"):**
  - **Look:** `renderStage()` copies the frame surface's background colour, texture and texture size, the infographic's `--ink` and its body font (`--txt`) onto `#summaryNote`, with 20 × 28 px padding and square corners like the frame.
  - **Width:** a `ResizeObserver` (`summaryWidth`) keeps its `max-width` equal to the picture's width. The inline style is cleared for versions without a summary.
  - **Verified** (same local pane and stand-in):
    - **Light green field:** the background `rgb(219, 231, 206)` and ink `#1B5E20` match the picture.
    - **Dark teal field:** `rgb(17, 80, 83)` and `#FBF6EC` match.
    - **Grain texture:** the background image and size are identical to the picture's.
    - **Width and position:** 904 px at 1440 × 900 and 564 px at 1100 × 700, the same as the picture, with the same left edge, 12 px below it.
    - **Errors:** none from this version. An earlier "Unexpected token" error in the log came from a broken intermediate edit that was fixed before commit; the page ran fully after reload.
  - **Published:** Info to Graphics 2 **version 3, `1795965481-c22d`**, from `fd883f4` with the title "Info to Graphics 2". Capabilities and contract `0.2.96` were carried forward. It was still private at publish time.
- **Unverified:**
  - whether real Claude output includes good summaries;
  - phone width;
  - that PNG, JPEG and PDF exports exclude the text (expected, since it sits outside the exported frame, but not run).

## Which Artifact is which (read this first)

- **Main, in use:** https://claude.ai/artifact/Q7iCc5Rf2E7vbMiekyiPZp ("Info to Graphics", in the owner's current claude.ai account), version 26 as of 2026-11-29 (`1795949412-10dd`; version 25 = `1795948615-d370`). Publish releases here only. It is shared as "anyone with the link".
  - **Runtime contract: pinned to `0.2.96`** (it was `0.2.99` up to version 24). 0.2.96 is the version used by the copy where reading links works for another account. A publish that omits `contract` keeps 0.2.96; do not pass `latest` unless you mean to undo this.
  - **Capabilities (stored declaration, checked by reading the Artifact):** `{"sample":{"images":true},"downloads":{},"mcp":{"servers":[{"server":"host:claude_browser","tools":["preview_start","get_page_text"]}]}}`. Version 24 already had exactly these; version 25 passes them explicitly.
  - **Link reading for the collaborator (open, 2026-11-29):** in the desktop app, after reloading, the collaborator sees "Reading links needs the Claude desktop app" on the main Artifact: `window.claude.use('mcp')` fails before any page is opened. The link code is unchanged since the retired Artifact (v52, `d83647a`), where it worked; that Artifact belongs to another account. Hypothesis, unproven: host MCP (`host:claude_browser`) is not given to a viewer of an Artifact owned by someone else. Tests asked for: the owner reads the same link on Main; the collaborator reads it on the retired Artifact.
  - **Cause found (2026-11-29):** on version 26 the collaborator's message ends in `(no mcp)`: `claude.use('mcp')` resolved `null` (not served or not granted; the runtime does not say which). The Artifact runtime guide for contract 0.2.96 says the `mcp` grant is viewer-consented and "outside viewers get `null`": a viewer outside the owner's organization never gets connectors or `host:claude_browser`. The owner's personal account is its own organization, so the collaborator is an outside viewer. The contract pin does not change this. Fixes: the collaborator reads links in a copy published from `main` in their own account (as with the retired Artifact), or both accounts join one Team organization; pasting the page text works everywhere.
  - **Version 26:** a failed link read now shows the code Claude gave in brackets (`errCode()`): after "Reading links needs the Claude desktop app" (the `use('mcp')` rejection, `no window.claude` or `no mcp`) and after "Could not read the link". Verified in the built-in Chromium pane on the local static server: a link shows "(no window.claude)". Unverified on claude.ai: which code the collaborator gets.
- **Test, for experiments:** https://claude.ai/artifact/W5yhe4sb99mtNeJP9fvsHF ("Info to Graphics (test)"). Publish from `feature/isometric-v2` first and move to Main only after the owner approves.
- **Info to Graphics 2, for shared use (created 2026-11-29 by Claude Code at the owner's request):** https://claude.ai/artifact/6KnKdpfNRPvkoabqAiZZH4, version 1 (`1795957155-616b`).
  - **Account:** published from the same claude.ai account as the old QssQb37 Artifact, where link reading worked for the collaborator; the owner wants an artifact both can fully use.
  - **Contents:** `index.html` from `main` at `3882677` (version 26 code), with only the `<title>` changed to "Info to Graphics 2", plus the six `references/flat-isometric/prompt/*.webp` files.
  - **Capabilities and contract:** `{"sample":{"images":true},"downloads":{},"mcp":{"servers":[{"server":"host:claude_browser","tools":["preview_start","get_page_text"]}]}}`; contract pinned to `0.2.96`.
  - **Verified:** a read-back shows the stored declaration and contract above, all seven files with their sizes, and the page containing that code byte for byte (line endings normalised), plus only the host's standard wrapper.
  - **Sharing:** private when created. The owner shares it from its Share menu: by email, with edit access for anyone who should publish.
  - **Unverified:** link reading and generation by other accounts.
  - **Publishing:** only Claude sessions signed in to this account can publish here. Record each publish in this file.
- **Old, retired:** https://claude.ai/artifact/QssQb37NrpXPg5Z3MWvYKZ (in another account; its last version was 52, from `d83647a`). It is no longer updated: do not publish to it.
- **Access:** Main and Test are private to the owner. A collaborator needs the owner to share them from the page's Share menu, with edit access to publish. Publishing to someone else's Artifact without that access fails. Read the live version first and record each publish here, because two people may publish to the same Artifact.
- **Branches:** `main` holds what Main runs. On 2026-11-29 it was fast-forwarded from `9a82f5b` to `3d46364` (= `feature/four-elements`), and GitHub marked [PR #2](https://github.com/clil-june/Info-to-Graphics/pull/2) as merged. Start new shared work from `main`. Later on 2026-11-29 `main` was fast-forwarded to `7233cab` (`feature/isometric-v2`): the styles are now Poster and Vivid, with Isometric hidden (owner-approved). `feature/isometric-v2` is level with `main`; use it for the next experiments. [PR #3](https://github.com/clil-june/Info-to-Graphics/pull/3) (the guide) is already contained in `main` and can be closed.

## Isometric v2 experiments (Claude Code, 2026-11-28)

- **Current task:** improve Flat Isometric results without risking the working version. The owner asked to be able to roll back.
  - Planned steps: (1) drawn examples in the current colour style, built from library assets; (2) prune and de-conflict the Isometric prompt; (3) replace the old grey reference images; (4) layout templates filled by Claude.
- **Branch / PR:** work on `feature/isometric-v2`, branched from `feature/four-elements` at `ae8702a`. `feature/four-elements` and [PR #2](https://github.com/clil-june/Info-to-Graphics/pull/2) stay at `ae8702a` until the owner approves merging the experiments.
- **Restore points:**
  - Git tag `isometric-v19-stable` (annotated, pushed) on `ae8702a` = SVG library v3.1, the main Artifact's version 19.
  - **Main Artifact** https://claude.ai/artifact/Q7iCc5Rf2E7vbMiekyiPZp stays at version 19 (`1795858251-1848`). To restore it after any change, republish `index.html` from `isometric-v19-stable` (minus the outer wrapper) with the six `references/flat-isometric/prompt/*.webp` files and the same capabilities.
  - **Test Artifact** "Info to Graphics (test)" https://claude.ai/artifact/W5yhe4sb99mtNeJP9fvsHF, version 1 (`1795858786-b55e`), is a copy of main version 19 with only the title changed. Its capabilities and the six reference images are the same. Publish experiments here, not to the main Artifact.
- **What was verified:** the tag and branch exist on GitHub (`git push` output); the test Artifact was published with the expected capabilities.
- **Steps 1–3 done (Claude Code, 2026-11-28), test Artifact version 2 (`1795859160-d040`):**
  - **Step 1, examples:** the old monochrome pencil example (`ISO_EXAMPLE`, 4.8k characters) is replaced by `ISO_EXAMPLES`, one per format, built from library assets in the current colour rules:
    - 16:9: three coffee facts in columns — cup-and-saucer, shop + takeaway-cup, glass tinted blue with a coffee accent — with coloured 48-unit key numbers;
    - 4:5: an orange-juice process with the cutting, pouring and drinking poses, terracotta accents and arrows;
    - A4: a 3 × 2 grid of library apples, four coral and two grey, with "4 of 6" and "2 of 6".

    Each is about 2k characters. The example note says what it shows and not to copy its subject.
  - **Step 2, prompt:** `ISO_HOUSE_STYLE`, `ISO_PALETTE_RULES` (V2), `ISO_ADDITIONS` (rules 11 and 12), `ISO_CHECKS` and `ISO_LIBRARY_RULES` were rewritten as one set with each owner decision once. The library list is grouped by category. The Isometric 16:9 prompt dropped from about 69,800 to 44,000 characters before sources; the Poster prompt is about 43,200.
  - **Step 3, references:** sending the reference pictures is off (`ISO_SEND_REFERENCES = false`), because they show the old grey-plus-accent colours. The images and code remain; switch it back on when references in the current colours exist.
  - **Verified** in the built-in Chromium pane on the local static server, with `.claude/stub-example.js` (it answers with the prompt's own example):
    - all three examples render with their assets expanded, no guard revert and no console errors;
    - the 16:9 numbers sit on one line after lowering them clear of the shadows;
    - the third person in the 4:5 example was enlarged;
    - the Isometric prompt has rules 8, 11 and 12, the grouped library and no reference note or images;
    - the Poster prompt is unchanged (house style, coffee example, no isometric text).
  - **Unverified:** real generations in the test Artifact.
- **Owner's test of test-Artifact version 2 (coffee, 16:9):** judged worse. The man held a takeaway cup that looked pasted on top of his hands, and "cold" became a plain glass of coffee without ice.
  - **Causes:** `data-hold` places the object over the pose's hands, because hands and body share layers in the asset. The new 16:9 example taught the plain `glass` asset for "cold".
- **Fix, test Artifact version 3 (`1795859501-0f94`):**
  - The rules no longer recommend `data-hold` or the holding pose: the object stands beside the person, or a library hand that holds it is used instead. The markup line drops `data-hold`, and rule 10 flags the holding pose and objects pasted into hands. The code still supports `data-hold`.
  - The 16:9 example draws a straw and ice cubes over the library glass ("drank it iced"), showing how to add your own details to an asset.
  - **Verified** in the local pane: the example renders, and the prompt has the no-hold rule and no `data-hold` in the markup line.
- **Owner's test of test-Artifact version 3 (trains A4, coffee 16:9, aviation 16:9):** clearly better: telling objects, coloured key numbers, even columns, no drifting labels. The owner approved moving it to the main version.
  - **Remaining issues:**
    - Library gaps that Claude drew itself and that look cruder (steam locomotive, electric train, bullet train or maglev, espresso machine, dirigible).
    - An empty band under the headline in the A4 trains result.
    - Too many leading colours: every item and number had its own hue, so the record did not stand out.
- **Merged (2026-11-28):** `feature/isometric-v2` was fast-forwarded into `feature/four-elements` at `d600d4c`. The main Artifact is now **version 20 (`1795890405-a38b`)**, published from that commit with capabilities carried forward. The restore point remains tag `isometric-v19-stable` (main Artifact version 19). The test Artifact stays for future experiments.
- **Topic-relevant asset list and benchmark (Claude Code, 2026-11-28), on `feature/isometric-v2`, test Artifact version 4 (`1795890841-9567`):** the owner observed that the big library still does not make Isometric reliable, and chose two steps.
  - **Asset subset:** the build script now carries each asset's manifest `tags` into `ISO_LIBRARY`. `setIsoTopic()` (called by `posterPrompt` and `refinePrompt`) stores the brief and sources. `isoRelevantIds()` keeps an asset when its id, label, a tag or an `ISO_EXTRA_TAGS` synonym appears in the topic as a word, and sends a whole category when two or more of its assets fit. People and hands are always sent. The list heading says it shows only the categories that fit.
  - **Verified with a stand-in:**
    - Coffee → people, hands, objects (25), buildings (10), including the shop, cup and saucer and takeaway cup;
    - Trains → people, hands, transport (16);
    - Pets → people, hands, animals (11) plus single stray matches;
    - Books → people, hands, the book.

    The prompt is about 41–42.5k characters.
  - **Benchmark:** `tests/isometric-benchmark.md` holds 8 fixed cases (coffee 16:9, books 4:5, pets 16:9, trains A4, orange juice 4:5, aviation 16:9, apples A4, roots 4:5), each with a question, source text and what to look for, plus a 7-criterion checklist (0–2 each, 112 maximum) and a score sheet. Run it in the test Artifact after each change and compare totals.
  - **Unverified:** real generations. The test Artifact needs a benchmark run before merging into the main version.
- **Reverted (owner, 2026-11-28):** after test-Artifact version 4's results (trains, aviation, pets, coffee and birds), the owner preferred the main version 20 and asked to drop the experiment.
  - `index.html` and `tools/build_iso_library.py` on `feature/isometric-v2` are restored to `4ad5ece` (main version 20). The topic-relevant asset subset, the tags in the build and `ISO_EXTRA_TAGS` are gone.
  - The test Artifact was republished as **version 5 (`1795891425-e607`)**, identical to main version 20 apart from its title.
  - `tests/isometric-benchmark.md` is kept.
  - The main Artifact (version 20) and `feature/four-elements` were never changed by the experiment.
- **Softer Poster colours (owner's test, 2026-11-28), on `feature/isometric-v2`, test Artifact version 6 (`1795891770-7090`):** the owner finds the Poster palette too harsh and wants softer colours.
  - **Rendering:** `POSTER_SOFTEN = 0.35` and `softHex()` lower the saturation of every Poster colour by 35%, keeping hue and lightness; greys, white and black are unchanged.
    - In `renderIG`, the theme colours are softened before `applyTheme`.
    - At the end, `softenPoster()` softens every hex fill, stroke and stop-color and the inline style colours.
    - It runs only when `styleOf(proj)` is the poster, so Isometric and its versions are unchanged. Set the constant to 0 to undo it.
  - **Rules:** house-style rule 8 now asks for "ONE soft, muted colour field". In `READABILITY_AND_PALETTE_V3` the primary becomes the "soft colour field", field tones move down (joyful 200–400, confident 400–600, serious 700–800, airy 100–200), vivid A-tones are avoided for the field, and the prompt says the app desaturates.
  - **Verified** in the built-in Chromium pane on the local static server, with `.claude/stub-poster.js` rendering the Poster coffee example at 16:9:
    - the field went from `#C23F28` (committed version) to `#A75243`, and the cups and beans became visibly calmer;
    - the prompt has the soft-field and soft-tone wording;
    - the Isometric coffee example still uses `#B9784D` for its number and cup;
    - no console errors.
  - **Unverified:** contrast of cream text on softened fields across subjects (desaturation changes luminance a little); real generations.
- **Desaturation dropped; cream palette instead (owner, 2026-11-29), test Artifact version 7 (`1795937477-4edf`):** the owner did not want the colours dimmed. The goal is a different palette: creamy colours, with the things to highlight juicier but not garish.
  - `index.html` was first restored to `450f2f0`, removing `POSTER_SOFTEN` and the soft-field wording.
  - **`READABILITY_AND_PALETTE_V4`** (renamed from V3 everywhere) replaces the Material bold-field rules:
    - **one creamy field:** Cream `#F4EBDC` (default), Sand `#EBDDC6`, Oat `#EFE8D8`, Blush `#F3DDD3`, Pale sage `#E3E9D6`, Pale sky `#DEE8EE`, Butter `#F6EBC2`, Lilac mist `#E8E1EE`;
    - **objects** in calm natural tones, with cast shadows a darker tone of the field;
    - **one juicy, non-neon highlight** for the subject and its key number: Tomato `#E0553A`, Tangerine `#EE8B2F`, Marigold `#E8B03A`, Fresh green `#4E9F5D`, Teal `#23978C`, Cobalt `#3466B0`, Raspberry `#C8436A`, Plum `#8C4B8E`;
    - **ink:** Espresso `#2B2420`, Taupe `#6B5D53`;
    - the contrast rules are kept.
  - **House-style rule 8** asks for a creamy field, natural objects and one juicy highlight. The Poster button tooltip was updated.
  - **Examples:** the three `COMPARISON_EXAMPLES` were recoloured: field `#C23F28` → Cream, red shadows → `#E2D3BC`, cream text → Espresso or Taupe, cream cups → white, the yellow accent → Tomato, and the key number "≈95 mg" → Tomato. `EXAMPLE_POSTER` moved from sky blue to Pale sky with a Tomato accent.
  - **Verified** in the built-in Chromium pane on the local static server, with `.claude/stub-poster.js` at 16:9 and 4:5: cream field `#F4EBDC`, dark readable text, a tomato key number; the prompt has V4 and the creamy-field rule and no "bold colour field"; no console errors.
  - **Unverified:** real generations; whether Claude picks fitting fields and highlights for other subjects. The guide (`docs/`) still describes palette V3; update it if this is merged.
- **Back to the softened Poster (owner, 2026-11-29):** after seeing the cream palette (test version 7), the owner preferred the softened version.
  - `index.html` on `feature/isometric-v2` is restored to `0e224ba`: `POSTER_SOFTEN = 0.35` and the soft-field rules (palette V3 wording), without palette V4 or the recoloured examples.
  - The test Artifact was republished as version 8 with exactly that page.
  - The main Artifact (version 20) is still the original bold Poster.
- **Soft field only (owner, 2026-11-29), test Artifact version 9 (`1795939418-ae48`):** on version 8 (everything desaturated) the owner found the trains result better, but the highlighted text ("603 km/h") and the grey trains were lost against the field and needed more contrast.
  - **Rendering:** only `theme.bg` and `theme.bg2` are desaturated now. `softenPoster(root, fieldHex, accentHex)` desaturates only drawing fills in the field's own hue family (within 14° of the field's hue, saturation at least 0.2, never the accent, never text). Objects, the highlight, key numbers and ink keep full colour. New helper `hueSat()`.
  - **Rule:** a "Contrast on the soft field" line after the field-tone rule. The subject is clearly lighter or darker and more saturated than the field (never grey or field-like on it), and key numbers are in the full-strength accent, large and bold.
  - **Verified** with `.claude/stub-poster.js` (coffee, 16:9): the field `#C23F28` became `#A75243` and its shadow `#79362B`; the cups (`#FBF4E8`), beans and accent (`#F2B320`) are unchanged; the prompt has the contrast rule; no console errors.
  - **Unverified:** real generations (the trains case).
- **Merged into the main version (owner: "both styles work", 2026-11-29):**
  - `feature/isometric-v2` was fast-forwarded into `feature/four-elements` at `2de48ab`: soft-field Poster, Isometric as in main version 20 (asset subset reverted), and `tests/isometric-benchmark.md`.
  - The guide gained "Soft field, vivid subject" in section 9.
  - The main Artifact is now **version 21 (`1795940237-901f`)**, with capabilities carried forward.
  - Restore points: main version 20 = `4ad5ece`; tag `isometric-v19-stable` = version 19.
- **16:9 only (owner, 2026-11-29), on `feature/isometric-v2`, test Artifact version 10 (`1795940722-03d1`):**
  - `ONLY_FORMAT = 'presentation'`; `DEFAULT_FORMAT` follows it; `syncFormat()` always selects 16:9.
  - The format picker is `hidden`, and `.work-actions` gives Generate the full width when the picker is hidden.
  - Older 4:5 and A4 versions still render and export in their own size. Pressing Generate on one recomposes it for 16:9, because the draft format is now 16:9.
  - `ONLY_FORMAT = null` brings the choice back.
  - README step 3 describes 16:9 only; the Poster line was updated to the soft field.
  - **Verified** in the built-in Chromium pane on the local static server, with a stand-in `sample`: the picker is not visible, Generate fills the 217 px row, the prompt says "Fixed output canvas: 1920 × 1080 px.", the new version is `presentation`, and there are no console errors.
  - **Unverified:** real generations; old 4:5 projects in the owner's browser.
- **Merged:** "16:9 only" was fast-forwarded into `feature/four-elements` at `4bb2114`. The main Artifact is now **version 22 (`1795940929-9612`)**. Restore point: main version 21 = `ec7d151`.
- **No welcome screen (owner, 2026-11-29), on `feature/isometric-v2`, test Artifact version 11 (`1795943223-fcd9`):**
  - Removed the welcome section (headline and "create infographic" button), its CSS, the inlined `--welcome-art` WebP (about 34 KB) and the `#homeGo` handler, about 35,400 characters in all.
  - `#app` is no longer hidden, and the boot code calls `renderAll()` once the workspace loads. `homeOpen()` now returns false, so the existing guards keep working.
  - README step 1 says the app opens straight into the workspace.
  - **Verified** in the built-in Chromium pane on the local static server: no `#home`; the workspace shows the last project on load; a stand-in generation rendered; no console errors.
  - **Unverified:** first load with an empty browser store on claude.ai.
- **Merged:** the welcome-screen removal was fast-forwarded into `feature/four-elements` at `f1a32ab`. The main Artifact is now **version 23 (`1795943256-1f03`)**. Restore point: main version 22 = `a2cde76`.
- **Third style "Vivid" (owner's test, 2026-11-29), on `feature/isometric-v2`, test Artifact version 12 (`1795943927-d3df`):** Flat Isometric with a saturated palette. Everything else is the Isometric style: the white background, grey people, rules, library and examples.
  - **Code:**
    - `STYLES.vivid` reuses `STYLES.isometric` through `vividText()`. It maps the eight muted hues one to one in the prompt texts and examples: Coral `#CB665C`→`#E4533F`, Terracotta `#B9784D`→`#D8762E`, Ochre `#A98942`→`#E2A62A`, Sage `#608B69`→`#3E9B58`, Muted teal `#438A90`→`#12959A`, Muted blue `#6083BA`→`#2F6FD6`, Lavender `#8677AC`→`#7A5CC8`, Dusty rose `#B0718A`→`#D94F86`.
    - It renames the palette anchor to `FLAT_ISOMETRIC_PALETTE_VIVID` and the wording "natural muted colour" to "natural saturated colour".
    - `ISO_PALETTE_VIVID` is its own palette text: rich but never neon, the subject at full strength.
  - **UI:** a third style button, "Vivid". The switch now has three columns, with tighter padding and 12 px text so "Isometric" fits in the narrow rail.
  - **Verified** in the built-in Chromium pane on the local static server, with `.claude/stub-example-style.js`: the Vivid button is pressed; the prompt has the vivid palette and no V2 or muted hexes; the 16:9 example rendered with `#D8762E` numbers and saturated assets; all three buttons fit at 68 px; no console errors.
  - **Unverified:** real generations.
- **Isometric hidden, Vivid kept (owner's choice, 2026-11-29), on `feature/isometric-v2`, test Artifact version 13 (`1795947055-eca5`):** the owner prefers Vivid to Isometric. The Isometric button is hidden, not deleted, because Vivid is built from the Isometric rules (`vividText()` over `STYLES.isometric`); removing them would mean rewriting Vivid.
  - **Code:** the `data-style="isometric"` button has `hidden`; `.style-switch` has two columns; `HIDDEN_STYLES = {isometric: 'vivid'}` makes `syncStyle()` press Vivid when a draft or older result is in Isometric, so the next Generate redraws it in Vivid. Saved Isometric results still open and export unchanged.
  - **Verified** in the built-in Chromium pane on the local static server: only Poster and Vivid show (103 px each); a project whose draft was set to `isometric` in IndexedDB reopened with Vivid pressed; no console errors.
  - **Unverified:** real generations.
  - **Moved to Main (owner-approved, 2026-11-29):** `main` fast-forwarded to `7233cab`; main Artifact **version 24 (`1795947251-fb78`)**, capabilities carried forward. Restore point: main version 23 = `39c5e84`.
- **Next step (earlier):** tighten ONE LEADING ITEM for series (one strong colour for the record, others quiet or grey) and the A4 fill. Then step 4 (layout templates) on a new experiment branch if needed. Ask the designer for the missing assets. If it is better, step 4 (layout templates) follows; then merge into `feature/four-elements` and publish to the main Artifact.

## Flat Isometric drawing style (Claude Code, 2026-11-26)

- **Current task:** add a second drawing style that the user picks manually: **Flat Isometric** (owner's guide and references in `references/flat-isometric/`).
- **Branch / PR:** `feature/four-elements`, [PR #2](https://github.com/clil-june/Info-to-Graphics/pull/2).
- **What changed:**
  - `index.html`:
    - New `STYLES` registry (`poster`, `isometric`). Rule 6, the palette rules, house-style rule 8, extra failure checks, typography, texture and example now come from the chosen style.
    - `CONTRAST_RULES` is split out of `READABILITY_AND_PALETTE_V3` so both styles share it. `POSTER_RULES` and `DRAWING_RULES` became `posterRules(style)` and `drawingRules(houseStyle, extraChecks)`.
    - Poster output is unchanged.
  - **Isometric style:**
    - Greys with ONE accent from the owner's eight. A more saturated version of the same hue is allowed.
    - One projection, cutaways, Corporate Memphis people.
    - Fixed Plus Jakarta Sans (`FLAT_ISOMETRIC_TYPE_V1`, with Rubik for Hebrew) and no texture.
    - One drawn 4:5 example (mechanical-pencil cutaway with a coral spring) is used for every format.
  - **UI and versions:**
    - Poster / Isometric switch above the format picker. The collapsed project list now shows five lines.
    - Each version stores `style`; the draft keeps it too.
    - Changing only the style redraws the current version (`refinePrompt` with `styleChanged`, complex tier, label "New style").
    - Font links also request weight 800.
  - **Docs:** README; guide section 10 "Flat Isometric style" plus the style exception in section 8; the same exception in `CLAUDE.md` and `AGENTS.md`.
- **What was verified:** built-in Chromium pane, standalone `index.html` on a local static server, with a stand-in `window.claude` injected in the console (it echoes the prompt's example):
  - **Page:** loads without console errors.
  - **Style switch:** shows Poster/Isometric and saves the choice.
  - **Isometric Generate:** sends one complex-tier prompt containing `FLAT_ISOMETRIC_PALETTE_V1`, `FLAT_ISOMETRIC_TYPE_V1`, the shared contrast rules and the pencil example, and no Material palette, topic-pair catalogue or poster house style. The example rendered with Plus Jakarta Sans, its labels and leaders.
  - **Switching to Poster and Generate:** sends a complex-tier revision with the "change of drawing style" rules, the Material palette and the coffee example. Versions are stored with `style: "isometric"` then `"poster"`, labelled "First version" and "New style".
- **Unverified:** real generation by Claude in either style inside the claude.ai Artifact; the 16:9 and A4 layouts in Isometric; Hebrew in Isometric; export of an Isometric poster.
- **Still open:** the example pencil is fairly small in the card, with the spring as a small part of it. Consider a closer crop or a thicker pencil if real results come out too small.
- **Published (Claude Code, 2026-11-26):** `index.html` from this change (before commit) went to a new Info to Graphics Artifact in the owner's current claude.ai account, https://claude.ai/artifact/Q7iCc5Rf2E7vbMiekyiPZp. That artifact's version 1 (`1795712158-82e1`) was `d83647a`; this change is **version 2, `1795719549-14a3`**. Capabilities: `sample` with images, `downloads`, `mcp` `host:claude_browser` (`preview_start`, `get_page_text`). The older Artifact (version 52) is in another account and was not updated.
- **First real test (owner, version 2):** "From reed to ballpoint: 5,000 years of pens" came out tiny and odd. Six pens were drawn small in a narrow column on a pale blob, with the dates and names stacked as a list below the drawing and most of the card empty. The HTML was not available, so the cause is inferred:
  - the poster-oriented rules 7, 9 and 10 gave no isometric layout and no size floor;
  - the style allowed background blobs, and the app's no-overlap guard moves any label that sits on a blob, which explains the stacked list.
- **Fix, Artifact version 3 (`1795720278-7fb4`):** Isometric now has its own rules 7 to 10 (`ISO_DRAWING_RULES`); `STYLES.*.drawing` replaces the shared `drawingRules`.
  - **Rule 7, size first:** artwork spans at least 85% of the width and 75% of the height, and answer objects are at least 90 units long. Layouts per answer shape: anatomy, process, timeline/series, comparison, quantity, place.
  - **Rule 8:** the house style, now without blobs; labels only on the plain field.
  - **Rule 9:** an isometric recipe with exact polygon formulas for box faces, cylinders, lying objects, cutaways, people, shadows and text sizes.
  - **Rule 10:** isometric failure modes such as a narrow column, icon-sized objects, labels as a detached list, or labels on shapes.
  - **Example:** the blob was removed from the pencil example.
  - **Verified with the stand-in:** the Isometric prompt has these rules once each and no poster rules 8 or 9. The Poster prompt is unchanged (its house style, Craft, Material palette and topic pairs are all present).
- **Owner's second reference set (10 images), added to `references/flat-isometric/` with notes in its README:**
  - layout references: seed to plant, orange to juice, two types of feet, 4 of 6 apples, park in the neighbourhood;
  - object references: animal tails, passenger deck, root systems, reading glasses, passenger doors.
  - The owner decided not to send reference images with the generation request for now.
- **Rules revised from those references (`ISO_HOUSE_STYLE`, `ISO_DRAWING_RULES`, palette line):**
  - **Viewpoint:** isometry only where it helps. Built objects share one isometric angle; animals, people, plants and fruit are drawn flat from the side.
  - **People and animals:** simple faces (two dot eyes and a smile) are now allowed, as are thin Graphite line details. There are recipes for animals, plants (cloud canopy, monstera slits, roots, cut soil block or pot) and vehicles.
  - **Details:** a magnified detail may sit in a pale circle beside its owner. Leaders have bends, ringed dots and an end tick; a quantity label points to its whole group.
  - **Layouts a–f** now follow the references: the same person at stations on one counter; the same container repeated as a sequence; magnified circles for comparisons; a grid for shares; isometric blocks for places.
  - **Accent:** muted by default; a more saturated version of the same hue only when the muted one would not stand out.
- **Published as Artifact version 4 (`1795722370-54b1`).** Checked with the stand-in: the Isometric prompt contains the new viewpoint, faces, magnified-detail, quantity-group and muted-accent rules, and no longer contains "no facial features" or "ONE isometric projection for every object".
- **Owner's test of version 4 (16:9):** "Fresh orange juice in four steps" and "The pen's evolution" were judged to look bad. Both drawings were a thin strip (about 5:1) across the top with the bottom ~45% of the slide empty. The steps were objects on small tiles with no people, the oranges were mustard (Ochre), and the pens were small.
  - **Cause:** `fitPresentation()` crops the SVG viewBox to the artwork's bounding box and scales it to the hero width, so a flat strip stays flat. The "90 units on a 400-wide viewBox" floor also halves on Claude's 800-wide slide drawings.
- **Fix, Artifact version 5 (`1795722862-c456`), rule 7:**
  - FILL THE FORMAT'S SHAPE: target artwork proportions per format (16:9 wide about 2.5:1, 4:5 about 1.2:1 to 1:1, A4 about 0.9:1).
  - ITEMS PER ROW: 16:9 at most 3–4, otherwise two rows; 4:5 and A4 at most 2.
  - Relative size floor: each answer object at least a fifth of the width and a third of the height.
  - Processes draw the same person at every station.
  - Series use real containers or a shared shelf, never decorative tiles.
- **Fix, palette:** the accent follows a subject's strong real colour (oranges → Terracotta, leaves → Sage, water → Muted blue).
- **Fix, rule 10:** checks for thin rows and for tiles or steps without people.
- **Reference images sent with Isometric generations (owner decision, 2026-11-26), Artifact version 6 (`1795723136-f285`):**
  - **Files:** six 1000 × 563 WebP copies of the owner's references (anatomy, process, sequence, comparison, quantity, place; 19–30 KB each, about 750 input tokens each) are in `references/flat-isometric/prompt/`. They are published beside the page and fetched by relative URL, so the standalone page needs that folder too.
  - **Selection:** `isoLayoutFor(brief)` picks the layout reference from English and Russian keywords, defaulting to anatomy. A second picture is added for drawing style: process, or anatomy when the layout is already process.
  - **Prompt note:** `isoReferenceNote()` says what each picture shows and not to copy its subjects, text or numbers.
  - **Sending:** `ask()` passes `images` only when `sample.limits()` reports image support. WebP is converted to PNG if the view does not accept WebP. Poster never sends images.
  - **Verified** with a stand-in `sample`: two WebP blobs per Isometric call with the expected pairs (orange juice → process + anatomy; pens evolve → sequence + process; feet differ → comparison + process; the Russian "Сколько яблок…" → quantity + process; inside a pencil → anatomy + process), and none for Poster. The published artifact lists all six images. **Unverified:** real calls with images on claude.ai.
- **Owner's test of version 6, "Fresh orange juice in four steps" (16:9):** better fill, people at every step, terracotta juice and attached labels, but still judged bad.
  - **Problems:** stiff, front-facing, symmetric robot-like people with stick arms; hands drawn as white circles that read like leader dots; crude tools; a flat counter.
  - **Root cause discussed with the owner:** Claude writes SVG coordinates blind, so it cannot match image-generator references for people and organic forms.
  - **Options given:** (1) quick rule fixes, (2) hand-drawn SVG examples, (3) a library of pre-drawn SVG elements (people poses, hands, objects, plants, animals) that Claude places instead of drawing; option 3 is the only route to reference quality. The owner chose option 1 now.
- **Option 1, Artifact version 7 (`1795724582-76b0`):**
  - **People and hands:** people only when a person is part of the answer; otherwise hands at work (forearms from the edge acting on a large subject). Hands are one mitten path with a Graphite outline, never circles, dots or rings. When people are needed: three-quarter, asymmetric, leaning, curved tapered arms, no outlined heads.
  - **Leader dots:** small ringed dots (radius 3–4.5 on 400 units, 6–8 on 800), one per label, with no look-alike white marks nearby.
  - **Layouts and recipes:** process stations show the subject and tool large with hands doing the step. New recipes for forearms, hands and common kitchen tools.
  - **Checks and image note:** new failure checks for circle hands, big dots and stiff figures. The reference-image note says the references' people come from an image generator and should not be imitated with stiff figures.
- **SVG asset library (option 3), Artifact version 8 (`1795774155-f236`), 2026-11-27:**
  - **Source:** the owner supplied `Info-to-Graphics_Flat-Isometric_SVG-Library_v1.zip` (manifest v2.0): 47 SVGs in 12 people poses, 6 hand gestures, 10 objects, 6 plants and fruit, 5 animals, 4 vehicles and 4 buildings. It was scanned before use: only `svg/g/path/ellipse/title` with fill, fill-rule and `data-*` attributes; no scripts, links or images. It is copied unchanged to `assets/flat-isometric/`, including `catalog.png` and `manifest.json`.
  - **Build:** `tools/build_iso_library.py` (standard library only) compacts each SVG (1-decimal coordinates, no ids or titles), measures the centre of its accent part as fractions of the viewBox, and writes `const ISO_LIBRARY = {...}` between `/*ISO_LIBRARY:START*/` and `/*ISO_LIBRARY:END*/` in `index.html`. That adds about 728,000 characters, so `index.html` is now about 1.16 MB. Re-run the script after changing the library.
  - **Markup and rendering:** Claude places an asset with `<g data-asset="ID" data-box="x y w h" data-accent="#HEX|none" data-flip="x">`. `SVG_ATTR` now allows `data-asset`, `data-accent` and `data-flip`. `expandAssets()` runs in `renderIG` after the maps:
    - it fits the asset into the box keeping its proportions, centred and standing on the bottom edge;
    - it recolours the `data-recolor-fill` paths (base = accent, shade = 22% darker, light = 35% lighter), and turns them grey when `data-accent` is none or missing;
    - it adds role and aria-label.
    - `fitLabels` never treats an asset as a movable label mark.
  - **Prompt:** the Isometric drawing rules end with `ISO_LIBRARY_RULES()`:
    - always use a library asset when one exists, and give the accent only to the subject asset;
    - leader anchors come from the listed fractions;
    - people poses already include their action objects;
    - then the list of all 47 assets with their ratio and accent position.
    - Process layout b) now prefers library poses and gestures.
  - **Verified** in the built-in Chromium pane on the local static server, with a stand-in `sample` returning a 16:9 "cut, pour, drink" page built from `cutting`, `pouring` and `drinking` assets: the prompt contains the library rules and lists 47 assets; all three assets expanded (19 paths) with no empty placeholders; the accent parts became terracotta `#B9784D` (with a lighter tone); no console errors. The screenshot looked like the references.
  - **Unverified:** real generation using assets on claude.ai; PNG/PDF export of a page with assets; `data-flip`; how well Claude uses the accent fractions for leaders.
- **Owner's test of version 8 ("Americans read fewer books", 5 results):** the results with library people looked much better.
  - **Problems in Isometric:** the female `reading` pose was used for "Men" and reused for every group; long leaders crossed labels and the values moved below the shelf; all stacks were in the accent.
  - **Poster:** one dark result had its labels scattered. That is not addressed yet.
- **Fix, Artifact version 9:**
  - **Rule 7 additions:**
    - PEOPLE IN DATA ABOUT PEOPLE: a library person beside each group, matching the group, a different person per group, and the group's object instead of a wrong person.
    - ONE ACCENT GROUP.
    - VALUES ON CHARTS: values directly above or below their own bar, no labels on bars, leaders of at most ~60 units that cross nothing.
  - **Rule 10:** matching checks.
  - **Library list:** `ISO_PERSON` says who each of the 12 people poses is (read from `catalog.png`), e.g. reading = a woman with long hair.
  - **Verified with a stand-in:** the prompt contains the new rules and the annotated list; `data-accent="none"` turns the accent part grey (`#A6A6A6`).
- **Owner's rule (2026-11-27), Artifact version 10:** when an infographic talks about people, people MUST be visible: a person or a body part (hands, feet, a head). Objects alone are not enough. The fallback order when no library person matches a group is:
  1. the closest pose with a person who does match, with the group's object beside them;
  2. library hands (neutral) doing the activity;
  3. a person drawn by Claude following rule 8.

  The earlier fallback "show the group's object instead" was removed. Checked with a stand-in that the prompt carries the new rule and no longer has the old fallback.
- **Owner's test, "From biplane to jetliner in 46 years" (4:5 and 16:9):** every plane stood on a grey isometric plinth, all four planes were in the accent blue, the planes (not in the library) were drawn poorly, and in 4:5 the biplane was cut off at the top.
  - **Cause of the plinths:** rule 7c told Claude to repeat "the same container (a cut soil block, a plinth, a step)", and `isoLayoutFor()` sent the seed-in-soil-blocks picture as image 1 for any evolution or history question.
- **Fix, Artifact version 11:**
  - **Rule 7c** split into c) growth of a living thing (real containers such as a soil block, pot or pond) and c2) timeline, evolution, history or series: the things side by side with NO plinths, pedestals, tiles or blocks; vehicles on one ground line; aircraft in the air; date and name directly above; only one item in the accent.
  - **ONE ACCENT GROUP:** now covers series ("four planes are four groups").
  - **Rule 10:** plinths under items that don't really stand on them are flagged as the most common mistake; new check for anything cut off at the viewBox edge.
  - **Recipe and library rules:** plinths are no longer suggested as a stand. Unlisted subjects (aircraft, phones) must be drawn large and simple.
  - **References:** `isoLayoutFor()` sends the seed picture only for plant or growth questions; evolution, history and timeline questions now get the comparison picture.
  - **Verified with a stand-in:** "How did airliners evolve?" → image 1 COMPARISON with the c2 rule; "How does a seed grow…" → image 1 GROWTH.
- **SVG asset library v3 (owner, 2026-11-28), Artifact version 12 (`1795852992-785f`):**
  - **Source:** `Info-to-Graphics_Flat-Isometric_SVG-Library_v3.zip` (manifest 3.0), 131 SVGs. All 47 v2 files are byte-identical; 84 are new.
  - **New categories:** infrastructure, science-technology, health-anatomy and geography. **Grown categories:** people 18, hands 12, objects 22, organic 18, animals 11, transport 16 (including biplane, propeller plane, airliner, cargo aircraft, helicopter), buildings 10.
  - **Scan:** only `svg/g/path/ellipse/title`; no scripts, links, images or styles.
  - **Files:** `assets/flat-isometric/` was replaced with v3, and the build was re-run. `index.html` is now about 2.39 MB (about 1.95 M characters of library).
  - **Prompt changes:** `ISO_PERSON` tags the six new poses (teaching: woman; examining-patient: woman doctor with a man patient; reviewing-plans: man in a hard hat; running: man; repairing: man mechanic; watering-plant: woman gardener). The library rules now name the new categories, list the new poses and gestures, and drop "aircraft or phones" as things to draw by hand.
  - **Prompt size:** the Isometric prompt is now about 59,000 characters (~15k tokens) before sources, because the list has 131 lines.
  - **Verified** in the built-in Chromium pane on the local static server, with a stand-in `sample` using biplane, propeller-plane, airliner, running, heart and volcano: all six expanded, only the airliner took the accent, the prompt lists 131 assets, and there were no console errors.
  - **Unverified:** real generation with v3 on claude.ai.
- **Owner's test, book-reading questions (16:9, two results):** both used plain bar charts. One used grey and red columns beside library people; the other used striped blocks, with labels scattered across the slide. Owner: plain bars, and stacks where it is unclear what is drawn, are not the wanted result.
- **Fix, Artifact versions 13 (`1795853348-b673`) and 14, owner's rule NUMBERS AS THINGS, NEVER PLAIN BARS:**
  - A number is shown by the subject itself: a stack of real things whose height is the value, a row or grid of identical units with a stated unit, or repeated library assets. The scale stays honest, from a common baseline.
  - Every unit must be recognisable on its own. Striped blocks and lined columns count as abstract bars; when a clear stack is not possible, use library assets as the units.
  - Layout e) now covers change over time. Rule 10 flags plain bars, columns, striped blocks and any unit a reader could not name.
  - **Verified with a stand-in:** the prompt contains the new rule, the layout text and the check.
- **Still open:** labels scattered across the slide in one result, most likely moved by the no-overlap guard (`clearArtwork`). This was not reproduced locally because the page HTML is unavailable.
- **Owner's test, "Pets come for company…" in both styles (16:9, 4:5, A4):** labels drifted away from their objects. "32% cats: rescue centres" fell under the next column, "42% for company" moved left, and in Poster A4 "16%" overlapped "13% in 2024".
  - **Cause, `fitLabels()` step b:** two labels side by side on one row only tried a 0.8 shrink. Then `makeRoom()` moved the lower label and everything below it down across the whole drawing, so one wide qualifier pushed other columns' labels around.
- **Fix, Artifact version 15 (`1795854980-4503`), both styles:**
  - **Same-row collisions** now try, in order: wrap the wider label onto two lines; wrap the other; shrink the smaller to 0.9; push the two apart sideways if the drawing has room (once per label); only then move one down.
  - **`makeRoom()`** now moves only labels and marks in the same column (horizontally overlapping the moved label). Step c passes the label's span too.
  - **Isometric rule 10** gains a label-width check: estimate widths, keep each label inside its column with 10 units to spare, break long ones into two tspans, and keep each value and its qualifier as one block under its own object.
  - **Verified** in the built-in Chromium pane on the local static server, with `.claude/stub-pets.js` (a local test helper, not part of the app) rendering a 16:9 Isometric pets page whose qualifiers were wider than their columns.
    - Before the fix, "got a pet for company" fell under the neighbouring column and the qualifiers shrank.
    - After it, every qualifier wrapped to two lines under its own animal, kept its 19-unit size, and moved nowhere else.
    - The Poster coffee example renders with no text overlaps and no console errors.
  - **Pre-existing, not addressed:** in the Poster 4:5 coffee example, "≈95 mg" ends up at the bottom, under "1 bean = 5 mg". It does the same with the code before this fix.
  - **Unverified:** real generations on claude.ai.
- **Owner's comparison, Poster vs Isometric (coffee topics, 28 November):** Isometric was judged less informative.
  - A person held a meaningless round shape (the `holding` pose's placeholder object).
  - People were used where an object tells more (an iced glass for "cold").
  - The single muted accent looked dated, and the numbers were black like the text.
  - **Owner's decisions:** (1) variant A: natural muted colours for objects, people grey, white background; (2) change the existing style rather than add one; (3) let poses hold real library objects; (4) soften the people rule.
- **Change, Artifact version 16 (`1795856506-e6c1`):**
  - **Asset markup:**
    - `data-tint="#HEX"` maps an asset's five greys onto tones of one hue (white and graphite kept; people and hands exempt).
    - `data-hold="ID"` swaps a pose's accent part (its held object) for any library object, fitted to the part's box, which the build script now stores as `ab`. It is inserted where the placeholder was, so the hands stay on top.
    - Without `data-accent`, a tinted asset's accent part takes its tint.
  - **Palette:** `FLAT_ISOMETRIC_PALETTE_V2` gives natural muted colours (at most 3–4 hues), people grey, the subject strongest, and key numbers large and coloured in the subject's tone.
  - **Rules:**
    - House-style colour and label bullets were rewritten. ONE ACCENT GROUP became ONE LEADING ITEM.
    - The people rule became PEOPLE AND OBJECTS: the object carries the information; a person holds it (`data-hold`) or stands beside it; a person is never shown instead of the object or holding a meaningless shape.
    - The library rules explain `data-tint` and `data-hold` and require `data-hold` on the holding pose.
    - The reference-image note says the references' grey-plus-accent colour is older and should not be copied.
  - **Verified** in the built-in Chromium pane on the local static server, with `.claude/stub-coffee.js` (a local test helper, not part of the app):
    - `holding` with `data-hold="cup"` drew the man holding a terracotta cup with his hands over it;
    - `shop` and `cup` tinted terracotta, `glass` tinted muted blue;
    - the coloured key numbers rendered;
    - the prompt contains the V2 palette, tint, hold, people and number rules;
    - no console errors.
  - **Unverified:** real generations on claude.ai; how often Claude uses `data-tint` and `data-hold` well.
- **Owner's test after version 16, "Americans' book reading falls to a record low" (16:9):** the information improved, but the layout broke. The drawing shrank to a tiny strip, and the value and year labels fell into a diagonal staircase below it, with long pointers.
  - **Cause, reproduced in the built-in Chromium pane with `.claude/stub-books2.js`:** the no-overlap guard `clearArtwork()` moves each `<g data-label>` as one block. Claude had put a value above a book stack and its year below it in one group, so the block's box covered the stack itself and never found a clean spot. The guard then placed each block at the bottom and grew the drawing, which shrank the picture.
  - **Reproduction numbers:** with the code before this fix (`HEAD` at `10fb142`), the viewBox height grew from 300 to 579 and the drawing width fell from 449 to 251 px.
- **Fix, Artifact version 17 (`1795857174-55f9`), both styles:**
  - **Splitting groups:** `labelUnits()` splits a label group whose lines are far apart (a gap of more than 0.8 line heights) into compact runs, each moved on its own.
  - **Runaway guard:** if moving labels grows the drawing's height by more than a third, every label, leader end and viewBox is restored to where Claude wrote it, new pointer lines are removed, and the svg is marked `data-guard="reverted"`.
  - **Verified** in the same pane:
    - the book stub now keeps viewBox height 258 (cropped, not grown), and every value sits above its stack with its year below;
    - the pets stub has no text overlaps and no guard revert;
    - no console errors from the app (two 404s came from a temporary copy served from `.claude/`).
  - **Unverified:** real generations on claude.ai. The guard's revert branch was not triggered by any test page.
- **Owner's comparison after version 17 (coffee, 16:9):** Isometric now looked good, but Poster's composition was smarter: a takeaway cup beside the café, and a cup and saucer with latte art instead of a plain mug. The owner's conclusion: the construction rules should be the same, and only the pictures and the colouring change. Poster's rules stay unchanged for now; new SVGs are coming.
  - **Cause:** Isometric had its own rules 7 to 10, which were thinner on storytelling. Its library rule also said "ALWAYS use a library asset", so a generic mug beat a more telling cup and saucer, and nothing was added beside the shop.
- **Change, Artifact version 18 (`1795858053-b6eb`):**
  - **Shared construction:** Isometric's drawing rules are now `drawingRules(ISO_HOUSE_STYLE, ISO_CHECKS)` (the Poster's rules 7, 9 and 10 with the isometric rule 8 and isometric checks appended to rule 10), then `ISO_ADDITIONS` as rule 11 (fill the format, items per row, size floor, layouts, people and objects, one leading item, numbers as things, values, labels) and rule 12 (the drawing recipe), then the library rules.
  - **Renames:** `ISO_DRAWING_RULES` was split into `ISO_ADDITIONS` and `ISO_CHECKS`. Rule references were updated (size floor and proportions → rule 11; drawing unlisted subjects → rules 8 and 12; layouts → rules 7 and 11).
  - **Library rules:** first choose the most telling, specific objects and combine them (rule 7), then use a library asset when it has that object; draw the specific object when the library's is generic. Assets and hand-drawn objects may be mixed in one scene.
  - **Verified with a stand-in `sample`:** the Isometric prompt has each of rules 7, 9 and 10 once, the isometric rule 8 and not the poster one, the isometric checks inside rule 10, rules 11 and 12, and the new library wording. The Poster prompt is unchanged (its rule 8, no isometric text).
  - **Unverified:** real generations.
- **Library wish list from this test:** a takeaway cup with lid, a cup and saucer, a wine glass (all delivered in v3.1).
- **SVG asset library v3.1 (owner, 2026-11-28), Artifact version 19 (`1795858251-1848`):**
  - **Source:** `Info-to-Graphics_Flat-Isometric_SVG-Library_v3.1.zip`, 134 SVGs. All 131 v3 files are byte-identical. New: `objects/cup-and-saucer`, `objects/takeaway-cup`, `objects/wine-glass`. That fulfils the wish list from the coffee test.
  - **Scan:** only `svg/g/path/ellipse/title`; no scripts, links, images or styles.
  - **Files:** `assets/flat-isometric/` was replaced and the build re-run; `index.html` is about 2.41 MB.
  - **Code and prompt:** `ISO_GREYS` also tints the two extra greys the new assets use (`#848484`, `#4A4A4A`). The library-rule examples no longer cite the cup and saucer or the takeaway cup as missing.
  - **Verified** in the built-in Chromium pane on the local static server, with `.claude/stub-coffee31.js`: cup-and-saucer and takeaway-cup tinted terracotta, wine-glass tinted muted blue, beside the tinted shop; the prompt lists all three; no new console errors.
  - **Unverified:** real generations.
- **Library gaps to request from the owner's designer:** male and female variants of key poses (reading, holding, working, drinking); a book stack and a shelf; a steam locomotive, an electric train or tram, a bullet train or maglev, an espresso machine, a dirigible; poses with hands on a separate layer over the held object (so `data-hold` can look natural). (Aircraft arrived in v3; cup and saucer, takeaway cup and wine glass in v3.1.)
- **Next step:** in the Artifact, rerun the orange juice process, the pens timeline, one animal or plant comparison and one process, then one Poster ↔ Isometric switch.

## White welcome and inline project list (Codex, 2026-11-24)

- **Branch / PR:** `feature/four-elements`, [PR #2](https://github.com/clil-june/Info-to-Graphics/pull/2). Based on `305ea10`.
- **Welcome:** The background is white. A grayscale and brightness adjustment applies to the existing engineering artwork, keeping the headline and button in teal.
- **Workspace:** The project list unfolds inline under the project name without a surrounding border. While open, the source field, brief, format picker, and Generate contract into four 3 px lines in their corresponding row positions. Input values are preserved when the same project's list closes, and Source Library remains available.
- **Verified:** Inline JavaScript parses. Fixture checks cover opening and closing the project list, closing the format menu on project-list open, and independent Source Library disclosure. The infographic stylesheet, drawing asset, and loading animation are unchanged.
- **Browser check (Claude Code, 2026-11-24):** run in the built-in Chromium pane on the standalone `index.html` with the stand-in `window.claude` (`?stub=1`), at 1280 × 800 and 375 × 812.
  - **Welcome:** white background, grey engineering artwork, teal headline and button. The headline fits; checked at 384 × 288 too.
  - **Project list:** opens inline under the project name (three entries). The source field, brief, format picker and Generate fold into thin lines, with Source Library still below. Closing the list kept the half-typed source and the brief.
  - **At 375 px:** the same behaviour, with no horizontal scroll.
  - **Console:** no errors.
- **Published (Claude Code, 2026-11-24):** on the owner's go-ahead, `index.html` from `2fb880e` (Git blob `61cd661`, 398,002 bytes, SHA-256 starting `c4442885de2213f8`) went to the existing Artifact as **version 52, publication ID `1795549689-4a48`**. Capabilities were carried forward unchanged: `sample` with images, `downloads`, and `mcp` `host:claude_browser` with `preview_start` and `get_page_text`. **Verified:** a read-back of the live page file contains the file byte for byte, plus only the host's standard 531-character wrapper before it and `</body></html>` after it. **Unverified:** the welcome screen and project list inside claude.ai, and real generation.
- **Still open (Codex's note before the browser check above):** Browser validation of the white artwork and desktop and phone transitions. The latest recorded published Claude Artifact is version 51 (`1795548777-28c6`). The new changes are in the source branch and await publication.

## Source input and loading animation (Codex, 2026-11-24)

- **Branch / PR:** `feature/four-elements`, [PR #2](https://github.com/clil-june/Info-to-Graphics/pull/2). Based on `9af3a1a`.
- **Changes:** The source field keeps a borderless paperclip for choosing files. Enter and Generate submit typed input. The field still accepts pasted links, source text, and dropped files or links. The Add and Paste text controls are removed.
- **Loading and welcome:** The pencil animation uses the primary button's teal and fills the middle workspace panel. The animation keeps its proportions. The welcome button scales at roughly half its previous dimensions on desktop and has a 44 px minimum height for touch.
- **Verified:** Parsed the inline JavaScript, checked the control markup and CSS, and exercised the source submission handlers and loading, completion, and cancellation states with JavaScript fixtures. The infographic CSS and Generate handler match the previous version.
- **Browser check (Claude Code, 2026-11-24):** run in the built-in Chromium pane on the standalone `index.html` with the stand-in `window.claude` (`?stub=1`), slowed so the animation could be seen.
  - **Source field:** Enter added typed text as a source and cleared the field. Generate also submitted text still in the field (two sources afterwards).
  - **Generation:** the screen filled the middle panel (536 × 712 at that window size) in teal. The pencil drawing kept its proportions (the canvas uses `object-fit: contain`), and Generating…, the timer and Stop showed. The result appeared afterwards.
  - **At 375 px:** the Edit, Infographic and Results tabs show, the source field fits (343 px wide) and there is no horizontal scroll.
  - **Console:** no errors.
  - **Not checked:** the welcome button's new size.
- **Published (Claude Code, 2026-11-24):** on the owner's go-ahead, `index.html` from `e545a5a` (Git blob `d9d3ad7`, 396,747 bytes, SHA-256 starting `b8e1d3d56bc7ae77`) went to the existing Artifact as **version 51, publication ID `1795548777-28c6`**. Capabilities were carried forward unchanged: `sample` with images, `downloads`, and `mcp` `host:claude_browser` with `preview_start` and `get_page_text`. **Verified:** a read-back of the live page file contains the file byte for byte, plus only the host's standard 531-character wrapper before it and `</body></html>` after it. **Unverified:** the source field, the animation and real generation inside claude.ai.
- **Still open (Codex's note before the browser check above):** Visual checks at desktop and phone sizes need a browser. The latest recorded Claude Artifact is version 50 (`1795547882-a594`). The new changes are in the source branch and await publication to the existing Artifact.

## Simplified left panel (Codex, 2026-11-24)

- **Branch / PR:** `feature/four-elements`, [PR #2](https://github.com/clil-june/Info-to-Graphics/pull/2). Based on `ac47ce2`.
- **Change:** Source Library shows a simple list. Long names truncate at the last whole word that fits, with CSS ellipsis for a filename or URL that starts with an unbroken word wider than the row. Full names remain in tooltips and accessible text. Source removal, links, and notices that require action are available.
- **Removed:** The “Say what to change” field, quick suggestions, “Try a different picture,” and their event handlers. The main question and Generate controls still support new requests and canvas changes.
- **Verified:** In standalone Chromium, checked title truncation at desktop and 390 px widths, a short title and a long filename, and the full title in each tooltip. With a local sampler fixture, verified first generation and the format-only recomposition path from 16:9 to 4:5. The removed panel stays absent after generating.
- **Published (Claude Code, 2026-11-24):** on the owner's go-ahead, `index.html` from `99682dd` (Git blob `063e887`, 396,979 bytes, SHA-256 starting `61a92c7f250b40d8`) went to the existing Artifact as **version 50, publication ID `1795547882-a594`**. Capabilities were carried forward unchanged: `sample` with images, `downloads`, and `mcp` `host:claude_browser` with `preview_start` and `get_page_text`. **Verified:** a read-back of the live page file contains the file byte for byte, plus only the host's standard 531-character wrapper before it and `</body></html>` after it. The owner approved publishing after being told the version removes "Change it" and "Try a different picture". **Unverified:** the simplified panel and real generation inside claude.ai.
- **Earlier next step (done):** The previously recorded Claude Artifact was version 49 (`1795547407-0dba`). Publish the updated branch when requested and check it in the live Artifact.

## Light workspace palette (Codex, 2026-11-24)

- **Branch / PR:** `feature/four-elements`, [PR #2](https://github.com/clil-june/Info-to-Graphics/pull/2). Based on `5d6320c`.
- **Change:** The workspace has a light gray canvas (`#F2F3F3`), white panels, and pale gray fields. Primary actions use the welcome button's dark teal (`#00383D`) with white text. Secondary controls use dark teal text on white. Menus, tile selection, keyboard focus, and status colours use the light palette.
- **Verified:** In standalone Chromium, the welcome and workspace primary buttons match, the canvas and panels render in the specified colours, the format menu opens and closes from the keyboard, and selecting a gallery tile highlights it and enables Export. The change is limited to application CSS.
- **Published (Claude Code, 2026-11-24):** on the owner's go-ahead, `index.html` from `f9e633a` (Git blob `f989536`, 400,832 bytes, SHA-256 starting `563cfca3a7220382`) went to the existing Artifact as **version 49, publication ID `1795547407-0dba`**. Capabilities were carried forward unchanged: `sample` with images, `downloads`, and `mcp` `host:claude_browser` with `preview_start` and `get_page_text`. **Verified:** a read-back of the live page file contains the file byte for byte, plus only the host's standard 531-character wrapper before it and `</body></html>` after it. **Unverified:** the light workspace's appearance inside claude.ai, and the checks listed under Still open.
- **Earlier next step (done):** The previously published Claude Artifact was version 48 (`1795545659-523b`). Publish the updated branch's `index.html` to that Artifact when the owner requests it, retaining the existing capabilities.

## Project workspace and export (Codex, 2026-11-24)

- **Branch / PR:** `feature/four-elements`, [PR #2](https://github.com/clil-june/Info-to-Graphics/pull/2). GitHub rollback point `28af8ec`. The last recorded published Claude Artifact is version 47 (`1795533138-0f92`), built from `66d9612`.
- **Welcome:** Use the supplied warm paper and engineering-sketch artwork with a live headline and **create infographic** button. The background is embedded in `index.html`. The owner will supply the logo later.
- **Workspace:** Charcoal panels, pale cyan actions, projects and Source Library on the left, preview in the middle, and the current project's result gallery on the right. Mobile uses Edit, Infographic, and Results tabs. Each project retains its sources, question, canvas format, and generated history. Existing browser data is read from localStorage and carried into IndexedDB. Storage is local to the browser. The old fixed project and result limits are removed.
- **Export:** One selection downloads as PDF, PNG, or JPEG. Several selections create a multi-page PDF or a ZIP of full-size images in gallery order. A4 PDF pages use the physical A4 size. The three canvas sizes and generation prompts are unchanged.
- **Verified in the standalone browser:** welcome and workspace, creation and switching of named projects, saved results after reload, paste of multiple source links, generation and the final Done state with a sampler stub, responsive preview and gallery at 390 px, single JPEG plus batch PNG, JPEG, and PDF. Downloaded files were decoded and checked as 1920 × 1080 and 3508 × 4961 images and a two-page PDF with landscape and A4 pages.
- **Published (Claude Code, 2026-11-24):** on the owner's go-ahead, `index.html` from `450ff76` (Git blob `a2802a1`, 400,637 bytes, SHA-256 starting `0af04c41bae9c1b7`) went to the existing Artifact as **version 48, publication ID `1795545659-523b`**. Capabilities were carried forward unchanged: `sample` with images, `downloads`, and `mcp` `host:claude_browser` with `preview_start` and `get_page_text`. **Verified:** a read-back of the live Artifact contains the file byte for byte, plus only the host's standard 531-character wrapper before it and `</body></html>` after it. **Unverified:** real generation, link reading, project history (IndexedDB inside the claude.ai sandbox, with the localStorage fallback) and single or batch downloads in the live Artifact.
- **Still open:** Check real generation, link reading, local project history, and downloading in Claude.

## No stray lines, no text on objects, nothing redundant, at most three options (Claude Code, 2026-11-24, sixth change)

**Owner report** (fish and chips, 16:9, version 46): a cream line ran from the "Haddock" label straight across the cod. The bottom-right sentence "Sources name no single best" was unnecessary.
**Owner rules going forward:**
1. No weird elements floating around.
2. All the information is in the infographic, with nothing the picture already shows; five fish drawn already say there is no single best.
3. If there is no definitive top one, give at most three options.

**Cause of the line:** my version-45 fallback. When a label had no clean spot nearby, `clearArtwork` took the nearest clean spot anywhere and drew a pointer back. "Haddock" was moved above the cod and its pointer crossed the cod.

**What changed:**
- **Pointers:** new `pointerClear()` and `maskColour()`. A pointer is drawn, and a far spot accepted, only if walking from the label it crosses empty field and then enters one object and stays in it. It must never cross another object first and must be at most 30% of the drawing's smaller side (minimum 60 px). Otherwise that spot is rejected. In the grow-at-the-bottom fallback a pointer is drawn only if its path is clean.
- **Text on objects counts as an overlap.** Before, a label wholly on one solid colour was accepted, so text sitting inside a fish passed. Now a label may sit on a shape only if it is its backing:
  - marked `data-backing` (added to `SVG_ATTR`);
  - or a plain panel, at least 90% of its box filled (a rectangle or rounded rectangle), that holds the whole label. The radio's dial qualifies; a fish, plate or leaf does not.
  Candidate spots must also not be on an object.
- **Prompt:**
  - Rule 0 says text never sits on a drawn object; the only exception is a rectangular panel marked `data-backing`.
  - New 4d, no stray elements: every line belongs to an object or is a pointer to its own object by the shortest clear route, never crossing another object, label or pointer.
  - New 4e, nothing the picture already says.
  - New 4f: without a single definitive answer, at most three options in total, including "also used" or runners-up.

**What was verified** (built-in Chromium pane, standalone `index.html`, stand-in `window.claude` at `?stub=1`, 16:9 unless noted):
- `node --check` on the inline script.
- **Rebuilt fish slide 2** ("Haddock" written on the haddock under the cod): it moved 96 units down to just under the haddock. No pointer, no text on any object.
- **Fish slide 1, Birkin, philodendron, Monstera:** nothing cut off and no text on objects. The philodendron's names sit on the shelf panel, which is allowed.
- **Plate:** the label moved off the plate; its pointer crosses one object, the plate.
- **Owner's good radio:** nothing moved; its dial labels sit on the dial panel.
- **4:5 regression** (Queen 4, fly agaric, lines without dy, messy poster): 0 overlaps, 0 cut off. The messy poster got one pointer, which runs from field into a single object and is 31 units long.
- No console errors.

**Published** as Artifact version 47 (`1795533138-0f92`) from `66d9612`, capabilities carried forward (`sample` with images, `downloads`, `mcp` `host:claude_browser`).

**Unverified:** real Claude output in the live Artifact, including whether Claude follows 4d–4f and marks `data-backing`.

## Nothing cut off at the edge (Claude Code, 2026-11-24, fifth change)

**Owner report** (fish and chips, 16:9, version 45): the italic sentence at the bottom right ("Sources name no single b…") was cut off by the drawing's right edge. **Owner decision:** this must never happen again.

**Cause:** the label sat in empty space but ran past the SVG's right edge, which clips it. `fitLabels` fixes edge overflow only for plain labels and skips `[data-callout]` text, while `clearArtwork` only checked overlaps with artwork and other labels. A callout label running off the edge was handled by neither.

**What changed:**
- **`clearArtwork`, for every label block (callout or plain):**
  - A block wider than the drawing (less 8 px) is first broken onto two lines: its wide texts are split at the middle word into tspans with `dy="1.2em"`. If it is still too wide, all its text shrinks by 10% per step, up to 8 times.
  - A block past the left or right edge then counts as failing, like an overlap, and moves to the nearest spot inside the edges that is also clear of artwork and labels. Vertical overflow is still handled by growing the viewBox.
- **Pointer lines** are added only when a label is moved off a drawn object, not when it is moved in from an edge.
- **Rule 0 in `POSTER_RULES`** is now "nothing overlaps and nothing is cut off". New bullet: every word sits inside the viewBox at least 16 units from each edge; estimate widths (0.55 × font-size per character, 0.62 for bold, italic or wide fonts); break a long line into two tspans or shorten it.

**What was verified** (built-in Chromium pane, standalone `index.html`, stand-in `window.claude` at `?stub=1`, 16:9):
- `node --check` on the inline script.
- **Rebuilt fish slide:** the italic callout sentence that ran about 150 units past the right edge moved 110 units left and is fully visible. A plain label wider than the whole drawing was broken onto two lines and fits. No label cut off, on artwork or overlapping (checked independently at 1 px steps).
- **Regression in 16:9:**
  - Birkin, philodendron, plate and Monstera: 0 cut off, 0 on artwork, 0 overlaps. In the Birkin case "Super Atom", whose right edge was 2 px past the drawing, also moved inside.
  - Owner's good radio: nothing moved. The only checker hit is the side panel hidden under the dial.
  - No console errors.

**Published** as Artifact version 46 (`1795531761-bf1d`) from `934b448`, capabilities carried forward (`sample` with images, `downloads`, `mcp` `host:claude_browser`).

**Unverified:** real Claude output in the live Artifact. HTML text outside the SVG (headline, answer block) is not part of this check; `fitPresentation` and `fitArtboard` size it.

## No overlaps, ever: exact pixel check and rule 0 (Claude Code, 2026-11-24, fourth change)

**Owner report** (philodendron after a 4:5 → 16:9 switch, made with version 44): "Birkin / no climbing" sat across thin Birkin leaves, and "3 ft" touched a leaf. **Owner decision:** main elements, illustrations and text, never overlap, in any format or transition. It is a fundamental rule.

**Cause:** `clearArtwork()` judged a label by 21 sample points (a 7 × 3 grid). Thin leaves fell between the points, and stroked shapes (stems, measuring bars, outlines) were not tested at all.

**What changed:**
- **`clearArtwork()` is now async and exact.** New `artMask()` renders each drawing off-screen, at its shown size and with its resolved paint, but without its text, label groups and pointer lines. New `maskMixed()` then requires every pixel under a label block (1 px margin) to be one colour: the open field, or one flat backing shape. Anything that differs by more than 30 (summed RGB) counts as an overlap, whether it is a thin leaf, a stem, a stroke or a bar. Paint order is real, so a shape hidden under another doesn't count.
- **Labels against labels:** boxes are trimmed by 12% top and bottom for empty line spacing, and only a real overlap counts.
- **Where a failing or overlapping label goes:**
  - the nearest clean spot within about two label heights; it may step just past the drawing's top or bottom, and the drawing grows to hold it;
  - otherwise the nearest clean spot anywhere in the drawing, joined by a new straight pointer line (`line[data-pointer]`, ink colour) back to where it was;
  - if the drawing has no clean spot at all, the drawing grows at the bottom and the label goes there with a pointer.
  The old "backing patch" fallback is gone, because it covered the drawing.
- **Pointer lines** (straight lines, polylines and open stroked paths that end at a label) are marked `data-pointer` and left out of the mask.
- **`fitSoon`** runs `clearArtwork` after `fitLabels`, then `leaderContrast` and the re-fit. A newer run cancels an older one.
- **Rule 0 in `POSTER_RULES`,** the first rule for new posters, changes and format switches: nothing overlaps. Plan label areas before drawing, keep 8 units of empty space around labels, never put text across leaves, objects or shadows, re-place labels from scratch on a format change, and check each label's rectangle last. The format-switch rules also point to rule 0.

**What was verified** (built-in Chromium pane, standalone `index.html`, stand-in `window.claude` at `?stub=1`):
- `node --check` on the inline script.
- An independent checker, separate from the app's method, sampled every 2 px under each label block against every drawn element with `isPointInFill` and `isPointInStroke`.
- **16:9:**
  - Rebuilt Birkin case: before the fix the checker would have flagged it. "Birkin / no climbing" moved 39 units up, clear of the leaves; "3 ft" moved 15.6 up beside the bar. 0 labels on artwork, no pointer needed.
  - Rebuilt philodendron: small moves of 11–16 units. 0 on artwork.
  - Rebuilt plate and Monstera: labels moved to the nearest clean spot, with a pointer. 0 on artwork.
  - Owner's good radio: nothing moved. The checker's only hit is the side panel hidden completely under the dial, not a visible overlap.
- **4:5:** earlier hard cases (Queen 4, fly agaric, lines without dy, messy poster) had 0 overlaps and 0 labels outside.
- No console errors. Export clones the already-fitted page, so it carries the moved labels.

**Published** as Artifact version 45 (`1795511450-103d`) from `b1b610d`, capabilities carried forward (`sample` with images, `downloads`, `mcp` `host:claude_browser`).

**Unverified:**
- Real Claude output in the live Artifact, including a real 4:5 ↔ 16:9 switch.
- Very busy drawings, where the nearest clean spot may be far away and need a pointer.
- Whether the claude.ai sandbox allows drawing an SVG data-URL image to a canvas and reading its pixels. If it doesn't, `artMask` fails and the new `geomMask()` fallback takes over: it finds the topmost shape's paint at each point with `isPointInStroke` and `isPointInFill`, every 2 px with a 2 px wider margin. Which path runs in the live Artifact is unknown.
- **Fallback verified here:** `HTMLImageElement.prototype.decode` was forced to reject (8 renders blocked) and the same five 16:9 cases were run. An independent checker at 1 px steps found no label on artwork (the radio's hidden side panel aside), and the pixel path re-checked at 1 px was also clean.

## Faster changes (Claude Code, 2026-11-24, third change)

**Owner decision:** "Yes, faster changes". Changes and format switches use the quicker model; brand-new posters keep the strongest.

**What changed:**
- The `ask()` tier now depends on the request. Before, every request used `complex`.
- **Quicker `default` tier:**
  - "Change it" with the same question and sources (`kind === 'change' && sameAnswer`), including a format switch made there;
  - a format-only switch through Generate (`adaptFormat`).
- **`complex` tier, unchanged:** a new poster, a new question or new sources, and "Try a different picture" (a fresh illustration idea).
- `ask()` already falls back: if the quicker model's page fails `validPage`, the strongest model makes it.

**What was verified** (built-in Chromium pane, standalone `index.html`, stand-in `window.claude` at `?stub=1`, which records the requested `modelTier`): `node --check` passes. The four requests asked for these tiers: new poster `complex`; "Use fewer words" change `default`; switch from 4:5 to 16:9 via Generate `default`; "Try a different picture" `complex`. No console errors.

**Published** as Artifact version 44 (`1795510013-1657`) from `bbee240`, capabilities carried forward (`sample` with images, `downloads`, `mcp` `host:claude_browser`).

**Unverified:** how much faster real changes are in the live Artifact, and whether the quicker model's redraws keep the quality bar. If they don't, move `quick` back to `complex`, or keep the quicker model only for wording changes.

## Labels beside their objects, one-colour pointers, short text (Claude Code, 2026-11-24, second change)

**Owner report** (philodendron, Instagram, made with version 42): text was "all over the place": plant names collected under the shelf, far from their plants, and a note pushed into the shelf. The pointer had a white line with a dark outline. There was far too much text. **Owner decision:** these are rules for every infographic the model makes. A pointer line is one clear colour, never an outline. Text is short and concise.

**Cause:** Codex's `fitCallouts()` (restored from the backup) pushed each callout label straight down until it cleared the bounding box of all the artwork in its column, so labels ended up below the whole scene. It also drew every callout leader as a cream line on a dark halo. The prompt had no word budget for Instagram or A4 and allowed descriptions per item.

**What changed:**
- `fitCallouts()` and its halo drawing are removed. `clearArtwork()` now places every label block, plain `<text>` and callout `<g data-label>` alike. A block that straddles a shape's edge or truly overlaps another label is nudged at most about two label heights (minimum 24 px) to the nearest clean spot. If no spot is that close, it stays beside its feature and gets a solid backing (`rect[data-backing]`) in the colour it mostly sits on, or the field colour if that reads better. Straight `<line>` pointers, including `line[data-leader]`, follow a moved label.
- `leaderContrast()` covers callout leaders too. It uses one solid colour: the page ink when it has 3:1 everywhere along the line, otherwise the most visible of field, white or near-black. No casings or outlines.
- `POSTER_RULES` (used for new posters, changes and format switches alike) gains 4a–4c:
  - Labels are a name or value plus at most 4 words, never sentences, at most 2 lines and one qualifier.
  - Word budget outside the headline and source: Presentation 18, Instagram 24, A4 36. Drop the least important fact rather than shrink type.
  - A fact shared by all items is said once.
  - Scientific names, care tips and descriptions are left out unless the question asks for them.
  - Every label sits next to what it names: within about one label height, or joined by a short straight pointer. Never a row of names far from their objects.
  - Pointers are straight, 1.5–2.5 units, one solid colour with 3:1 contrast, no outline, dashes or arrowheads.
- The callout instructions no longer promise a two-tone stroke; the "casing is a legibility aid" sentence is replaced with "Pointer lines are one solid colour, with no outline or casing."

**What was verified** (built-in Chromium pane, the standalone `index.html` on the local static server with the stand-in `window.claude` at `?stub=1`, Instagram format):
- `node --check` on the inline script.
- The rebuilt philodendron problem: the shelf rect, two plants as `g[data-artwork]`, and callout labels straddling the shelf edge. Birkin and Super Atom moved 12.9 units down onto the shelf, directly under their own plants. The note moved 11.3 units below the shelf. The pale Heartleaf leader became the ink colour (`#1b5e20`). No halos or casings, no overlaps.
- Rebuilt plate: label nudged 29 units off the leaf; the pointer is one colour. Rebuilt Monstera: no clean spot within reach, so the label kept its place on a backing. Owner's good radio: nothing moved or re-coloured.
- Earlier hard cases (Queen 4, fly agaric, lines without dy, messy poster): 0 overlaps, 0 labels outside.
- The prompt sent contains 4a and 4b and no "two-tone" wording. The generation prompt without sources is about 33,600 characters. No console errors.
- **Caught and fixed during the work:** the first scripted edit matched a line that exists in both `fitLabels` and `clearArtwork` and cut part of `fitLabels` out; it still passed `node --check`. The file was restored from `6f91a39` and the edit redone, anchored to `clearArtwork`, before any of the checks above.

**Published** as Artifact version 43 (`1795509849-833d`) from `d36e42d`, capabilities carried forward (`sample` with images, `downloads`, `mcp` `host:claude_browser`).

**Unverified:** real Claude output in the live Artifact: whether it keeps to the word budget and places labels beside their objects, and how a backing patch looks on a real drawing.

**Generation time (owner asked to shorten it).** Nothing changed yet. The app asks the `complex` tier for new posters and changes. Speed levers: fewer words to write (the new budget helps a little), a quicker model tier for changes and format switches (possible quality cost), or a lower effort setting (the runtime allows it only when the owner names it). A failed page check runs a second full attempt, which doubles the wait. See Next step.

## Quality rules restored (Claude Code, 2026-11-24)

**Owner report:** new outputs had text on illustrations and on other text, pointer lines the same colour as what they cross, lists of facts under the picture, and odd drawing (Monstera leaves with pale wedges sticking out). Switching between landscape and portrait often broke the layout. The owner's good references: the 1960s radio, the banana timeline and the landscape healthy plate.

**Cause:** the 2026-11-23 rollback to `32843b6` dropped ten commits of quality work: the visual-answer check and the filter that removes text blocks below the figure, the illustrated examples, callout clearance and two-tone leaders, and the pencil screen. They were still on `backup/before-callout-rework-2026-11-23`.

**What changed:**
- `index.html`, `docs/visual-communication-research.md`, `README.md`, `AGENTS.md` and `CLAUDE.md` are back to the backup branch's state, with Codex's three-part Instagram layout (`53c86c5`) and the near-miss fallback (`e04ff08`) merged on top. Conflicts were resolved in favour of the backup's rules; the `ig-partition` template, `partitionOk()` and the docs paragraph were kept.
- **New `clearArtwork()`** (runs in `fitSoon` after `fitLabels`): a label whose visible backing changes under it (it straddles a shape's edge, judged by the topmost shape at 21 points with `isPointInFill`) moves by the shortest step to a place with one backing and no other label nearby. A straight `<line>` ending at the label follows it, and the drawing grows if the label moves past its top or bottom. A label wholly on one flat shape (the radio's dial) stays put.
- **New `leaderContrast()`** (runs after `fitCallouts`): a thin line (stroke 4 units or less) that ends at a label and has under 3:1 contrast with what lies under it along more than 20% of its length is re-coloured to the page ink, the field, white or near-black, whichever is most visible. If none reaches 3:1 everywhere, it also gets a contrasting casing underneath. Decorative strokes that don't end at a label keep their colour.
- **Prompt failure modes added:** cut-outs painted as wedges or spikes (cuts must stay inside the outline and show what is behind); pointer lines in the colour of what they cross; labels across a shape's edge.
- **Format proportions:** Instagram's drawing is about 400 × 300–340 (up to 420 with a one-line headline); A4 is about 400 × 420–460 (it was capped at a square, which left the empty band seen in the baby poster); the slide is about 400 × 360 beside an answer, or 800 × 320 when wide.
- **Format switches:** `refinePrompt` gets `fromFormat`. On a format change the opening says to keep facts, subject, palette and fonts and recompose the layout, and new `formatSwitchRules()` names both canvases and the old viewBox. It says not to reuse old coordinates, gives the landscape↔portrait restacking, and requires uniform scaling and labels re-placed and re-checked.

**What was verified** (built-in Chromium pane, the standalone `index.html` on the local static server with the stand-in `window.claude` at `?stub=1`, Instagram format):
- The inline script passes `node --check` (Node 14, with newer operators rewritten for the check only).
- The rebuilt plate problem: the label across the leaf edge moved 29 units up onto the plain plate; the pale pointer over the pale plate became near-black with a white casing; the "Beside the plate" note under the figure was removed. 0 label overlaps.
- The rebuilt Monstera problem: the label across two leaves moved below them. 0 overlaps.
- The owner's good radio (its SVG taken from `60's Music radio.html`): no label moved, no line re-coloured, viewBox unchanged.
- The earlier hard cases (rebuilt Queen 4, fly agaric, lines without dy, the messy poster): 0 overlaps, 0 labels outside the drawing.
- Switching an Instagram version to 16:9: the prompt sent had the new opening, the switch rules with the old viewBox `0 0 400 340`, and the landscape proportions.
- No console errors.

**Published** as Artifact version 42 (`1795508655-1549`) from `6f91a39`, capabilities carried forward (`sample` with images, `downloads`, `mcp` `host:claude_browser`).

**Unverified:** real Claude output in the live Artifact, especially: a landscape↔portrait switch; the A4 baby poster filling the page; Monstera leaves drawn with proper cut-outs; whether the moved label positions read well on real drawings (a label is moved, not rewritten, so it can end up farther from its feature). Pointer lines drawn as `<path>` don't follow a moved label (only `<line>` does).

## Three-part Instagram layout

- After the rollback, a generated plate still had white text overlapping pale artwork, detached quarter labels and extra copy below the figure. Generation and revision prompts now reserve distinct areas for independent objects, labels and leaders. The Instagram prompt keeps only the citation below the figure.
- For a whole with one upper and two lower parts, use `ig-partition`. The renderer keeps the artwork and all three labels in separate rows and columns, uses contrasting ink on a solid field, and renders only the figure, headline and citation. The generator still chooses the artwork and must place the correct sectors for each slot. Other layouts use their existing renderer.
- Verified in Chromium with a plate fixture at phone width: artwork and labels were disjoint, labels wrapped inside their positions, supplemental copy was removed, and the export clone preserved the result. Verified light and dark field contrast, rejection of malformed slots and normal layout dimensions.
- **Claude Code fix (2026-11-23):** `validPage()` no longer rejects a whole answer when an `ig-partition` figure misses the exact template (that ended in "The page came back empty"). The strict check moved to `partitionOk()`; `renderIG` uses the special layout only for an exact match and otherwise removes the `ig-partition` class, so the answer shows in the normal layout. A usable page still needs `header.ig-head` and a panel or hero figure.
  - **Verified** in the in-app Chromium preview of the local standalone `index.html` with the stand-in Claude (`?stub=1`), Instagram format, three answers in a row: a valid plate got the three-part layout with labels clear of the artwork; a near-miss (same plate with a `<text>` inside the drawing) was accepted as version 2 in the normal layout with its three labels shown; a normal poster rendered as version 3. No console errors.
  - **Published** as Artifact version 41 (`1795460889-0e3b`) from `e04ff08`, capabilities carried forward (`sample` with images, `downloads`, `mcp` `host:claude_browser`).
  - **Unverified:** real Claude output in the live Artifact.
- GitHub rollback point: `c9d034d`. The last recorded Claude publication is version 40 (`1795459555-c7fa`). Publish this change to the existing Artifact before testing the same plate brief with the original sources in Instagram format.

## Rollback status

- GitHub's working branch restores the code and design guides from `32843b6d4f039f6629edf5a20df1093a571e81d1`. The full pre-rollback state `9bae9c95e311f9ece9aec54760ef8411b1d7694f` is preserved on [`backup/before-callout-rework-2026-11-23`](https://github.com/clil-june/Info-to-Graphics/tree/backup/before-callout-rework-2026-11-23).
- Claude's separate restore point is Artifact version 36 (`1795442960-ce11`). To restore it, republish the exact `index.html` from `0c1def5e0faf1dbee1656a548ab8c5cd14977107` to the existing Artifact and verify the published version. The last publication recorded before this rollback is version 39 (`1795458342-d2f8`).
- **Done 2026-11-23 by Claude Code:**
  - **Published:** the exact `index.html` blob from `0c1def5e0faf1dbee1656a548ab8c5cd14977107` (Git blob `2166fffb918f8f416b525d814986a96f0585d26c`, 295,216 bytes, SHA-256 starting `79f3a982f6acc8cd`) went to the existing Artifact as **version 40, publication ID `1795459555-c7fa`**, labelled "Rollback to v36 code (0c1def5)".
  - **Capabilities:** carried forward unchanged (`sample` with images, `downloads`, `mcp` `host:claude_browser` with `preview_start` and `get_page_text`).
  - **Verified:** a read-back of the live Artifact contains that file byte for byte (the same SHA-256), plus only the host's standard 531-character wrapper before and `</body></html>` after.
  - **Note:** the live Artifact now runs the version 36 code, while GitHub's working branch holds the restored code from `32843b6`. These are different snapshots: `0c1def5` predates `32843b6`'s format adaptation.
- The entries below record earlier work and publications.

## Current task

**Owner decision (2026-11-23):** use the selected pencil sketch. The natural yellow pencil draws the chart on the app's blue field in a loop while generation runs. Show a centered **Done** confirmation once, after a complete result is ready, then reveal it.

**Owner report (2026-11-23):** the healthy-plate portrait has an oil bottle on top of the vegetable qualification. In both formats cream leaders lose contrast over the plate and the portrait vegetable label appears detached from its mark. Keep the primary quantities and their labels together, with their own reserved space ahead of any secondary labels.

**Owner decision (2026-11-23):** all necessary information belongs in the infographic itself, either drawn or directly labelled. Omit supplemental prose in Presentation, Instagram and A4. The healthy-plate A4 and Instagram examples added unrelated drinking and daily intake advice after the figure. Keep only the citation below the visual.

**Owner decision (2026-11-23):** one question leads to one takeaway and can require several essential facts. Keep each part of the answer in the visual or directly attached to its evidence. Use the same order in the guide and prompts: determine the complete answer, choose its visual encoding, compose for the format, and check with optional prose covered.

**Owner report (2026-11-23):** the developmental milestones presentation illustrated all four key skills. After changing only the format to A4, the response to a smile moved into a text block and the emphasis changed. Keep the visual answer when recomposing for a new format.

**Owner request (2026-11-23):** keep the question and format available in the editor after generation. Put the same picker beside Generate. Users can change the question, the format or both with the same sources. Revisions use the selected format. Opening a version restores its question and format.

**Owner request (2026-11-23):** Replace the format cards with a single button beside the link and file field. The button shows the selected format and opens a list with icons and the symbols 4:5, A4 and 16:9.

**Owner feedback on version 33:** the Monstera slide is much improved, but the leaf looks flattened to fit the grid and clear the text. Plan the illustration or chart for the selected aspect ratio before drawing. On the wide slide the stem can extend diagonally into the open space, with a leaf at its natural proportions and soil labels aligned on the other side of the cutaway.

**Owner feedback on version 32:** the artboard size is correct and the Instagram example is good. The Monstera slide gives the headline too much space, drops the final letter of “completely” onto its own line and leaves the illustration too small. Correct the Presentation layout at 1920 × 1080 px.

**Owner requirement (2026-11-22):** lock the artboard and graphic export at 1080 × 1350 px for Instagram, 1920 × 1080 px for Presentation, and 3508 × 4961 px for Print. Screen size and long content must not alter the output dimensions.

**Owner feedback on version 30:** Presentation and Instagram displayed almost the same illustration and information in different frames. Compose for the reading task, including the positions of objects and text, the hierarchy and type sizes, and the amount of supporting information.

**Owner decision (2026-11-22):** add a format choice to the start page. Presentation, Instagram and Print each set how much information to show and how large the text should be.

**Owner decision (2026-11-19, after Codex's `744413c`):** "Bring back bold colours". The poster again uses the moodboard's ONE bold, saturated colour field. Codex's readability rules (contrast against the actual surface, label sizes on phones) stay, now under `READABILITY_AND_PALETTE_V3` in [the guide](docs/visual-communication-research.md#text-readability-and-contextual-palettes).

**Typography update (2026-11-19):** apply `TYPOGRAPHY_BY_SUBJECT_V1` from [the guide](docs/visual-communication-research.md#typography-by-subject). The owner wants topic/story-aware font pairs (12 options), not an identical grid or one fixed pair for every subject. Typography only: illustration/palette work is deferred in this session.

**Owner's direction (2026-11-17):** "I want to ask for one piece of information and get one infographic depicting only that central piece of information with a lot less text and veering out of this monotonous formation of box after box." Runs were also "really really slow". The single-graphic poster is now the default output. The earlier long-page pipeline was removed from the code on 2026-11-19 (it is in git history before that date).

Earlier task: Apply the full-page visual approach developed in the Apollo 11 and US car color benchmarks to the infographic generator.

## Branch / PR

- The pencil loader update is in [PR #2](https://github.com/clil-june/Info-to-Graphics/pull/2). GitHub rollback point: `eadd6c8`. Live in version 39 (`1795458342-d2f8`).

- The callout update belongs to [PR #2](https://github.com/clil-june/Info-to-Graphics/pull/2). GitHub rollback point: `66c75d0`. The last recorded Artifact is version 38 (`1795455746-6776`, from `9252904`). Live in version 39 (`1795458342-d2f8`).

- The visual-only output update is in [PR #2](https://github.com/clil-june/Info-to-Graphics/pull/2). GitHub rollback point: `d1a3bd5`. Artifact version 37 (`1795449004-e33e`, from `1b9b004`) is the last recorded publication. The visual-only update is live in version 38 (`1795455746-6776`).

- The complete-answer update is on `feature/four-elements` ([PR #2](https://github.com/clil-june/Info-to-Graphics/pull/2)). The GitHub rollback point is `32843b6`, the parent of this update. Revert this update's commit to restore it while preserving branch history.
- Published as version 37 (`1795449004-e33e`) from `1b9b004`. The previous version is 36 (`1795442960-ce11`), published from `0c1def5`. To restore that published version after a later release, republish `index.html` from `0c1def5` with its existing capabilities.

- The editor format picker and version settings are live in version 36 (`1795442960-ce11`).

- The compact format picker is on `feature/four-elements`. Live in version 36 (`1795442960-ce11`).

- The instructions for drawing at the chosen aspect ratio are live in version 34 (`1795343842-b59c`). Watch for the Monstera-specific example being copied onto unrelated subjects.

- The slide layout corrections are live in version 33 (`1795343050-594e`).

- The fixed-dimension preview and PNG export are live in version 32 (`1795341792-f077`).

- Version 31 (`1795340031-8b1e`) includes the format selector, the Presentation and Instagram composition rules, and the drawn screen examples.

- **Artifact now live:** version `1795458342-d2f8` (version 39, "Anchored callouts + pencil screen (7785652)"), republished 2026-11-23 by Claude Code from `7785652`, which includes Codex's `eadd6c8` and `97299f1`; capabilities unchanged. Before that: version `1795455746-6776` (version 38, "Visual-only output (9252904)"), republished 2026-11-23 by Claude Code from `9252904`, which includes Codex's `ec5d72e`; capabilities unchanged. Before that: version `1795449004-e33e` (version 37, "Complete answer + illustrated examples (1b9b004)"), republished 2026-11-23 by Claude Code from `1b9b004`, which includes Codex's `32843b6` and `f05f223`; capabilities unchanged. Before that: version `1795442960-ce11` (version 36, "Format picker, editable versions, hero line (0c1def5)"), republished 2026-11-23 by Claude Code from `0c1def5`, which includes Codex's `10f6bb2`, `4e5a8e6` and `8408cec`; capabilities unchanged. Before that: version `1795344442-6558` (version 35, "Hero size, real colours, no eye-holes (02f19a1)"), which carried the stray ``, republished 2026-11-22 by Claude Code from `02f19a1`; capabilities unchanged. Before that: version `1795343842-b59c` (version 34, "Compose for target format (9f26a32)"), republished 2026-11-22 by Claude Code from `9f26a32` (Codex's composition-at-aspect-ratio rules); capabilities unchanged. Before that: version `1795343050-594e` (version 33, "Slide layout: whole words, bigger drawing (7f9bbb7)"), republished 2026-11-22 by Claude Code from `7f9bbb7`, which includes Codex's slide layout `05dab41`; capabilities unchanged. Before that: version `1795341792-f077` (version 32, "Fixed-size artboards + PNG export (50a41da)"), republished 2026-11-22 by Claude Code from `50a41da`, which includes Codex's fixed output dimensions `1d79478`; capabilities unchanged (downloads kept). Before that: version `1795340031-8b1e` (version 31, "Format compositions + drawn examples (1a0bafe)"), republished 2026-11-22 by Claude Code from `1a0bafe`, which includes Codex's screen compositions `1a0ffd5`; capabilities unchanged. Before that: version `1795337606-8b11` (version 30, "Label fitter makes room + output formats (c589751)"), republished 2026-11-22 by Claude Code from `c589751`, which includes Codex's output formats `5b8213a`; capabilities unchanged. Before that: version `1795336706-fed6` (version 29, "Answer first, each fact once (5b4d0c3)"), republished 2026-11-22 by Claude Code from `5b4d0c3`; capabilities unchanged. Before that: version `1795335948-c8f7` (version 28, "Circle and line positions fixed (710743c)"), republished 2026-11-22 by Claude Code from `710743c`; capabilities unchanged. Before that: version `1795115200-6af8` (version 27, "Multi-line labels fixed (a12d1de)"), which dropped every circle's cx and line's y2, republished 2026-11-19 by Claude Code from `a12d1de`; capabilities unchanged. Before that: version `1795114719-0bdb` (version 26, "Labels never overlap (60191c8)"), republished 2026-11-19 by Claude Code from `60191c8`; capabilities unchanged. Before that: version `1795113171-1050` (version 25, "Material colour palette (f92064c)"), republished 2026-11-19 by Claude Code from `f92064c`; capabilities unchanged. Before that: version `1795112140-b391` (version 24, "Bold colours back (01b4f1e)"), republished 2026-11-19 by Claude Code from `01b4f1e`; capabilities unchanged. Before that: version `1795111960-fcd8` (version 23, "Illustrated subjects + calm palettes (da0a865)"), republished 2026-11-19 by Claude Code from `da0a865`, which includes Codex's readability and palette update `744413c`; capabilities unchanged. Before that: version `1795110419-3636` (version 22, "Typography pairs, Google Fonts (dad6ec1)"), republished 2026-11-19 by Claude Code from `dad6ec1`, which includes Codex's typography update `7dd59b1`; capabilities unchanged. Before that it was version `1795108283-d1d0` (polar maps, `8c36123`). Before that it was version `1795107474-fecd` (house style, `798792a`). Before that it was version `1795104651-5c5b` (drawing styles, `f03bbaa`). Before that, it was republished from commit `21bb0e0` as version `1795103932-beef` (version 18, labelled "Optimisation pass (21bb0e0)"). Before publishing, the previous live version `1794993578-72c4` was checked to be byte-identical (ignoring line endings) to `index.html` at `7c58150`, so nothing edited only in the artifact was lost. Capabilities were carried forward unchanged: `sample` with images, `downloads`, `mcp` for `host:claude_browser` (`preview_start`, `get_page_text`). A read-back confirmed the new page is live.

- `feature/four-elements`, [PR #2](https://github.com/clil-june/Info-to-Graphics/pull/2).
- The Claude Artifact "Info to Graphics" was updated from this branch at commit `42ec716` on 2026-11-17 by Claude (version `1794929485-5eb5`, labelled "Mobile section review (42ec716)"). Its declared capabilities were kept: `sample` with images (needed by the mobile review), `downloads`, and `mcp` for `host:claude_browser`. Live validation is still pending.
- The Harvard visual reference remains in `references/harvard-period-products-visual/`.

## What changed

### Pencil generation screen (Codex, 2026-11-23)

- Added a responsive pencil animation with the chosen blue palette and natural pencil. It runs for Generate, Change it and Try a different picture. The waiting screen provides Stop and a still illustration for reduced-motion settings.
- A complete result stops the loop and opens the centered Done confirmation once before the infographic is revealed. Cancellation, errors and truncated results bypass the confirmation. Export controls return when the result is visible.

### Label hierarchy and leaders (Codex, 2026-11-23)

- Restated local line contrast, spacing and evidence hierarchy in the guide, generation prompt and revision prompt. Introduced SVG artwork and callout groups. Each grouped callout keeps its heading, value, qualifications and its own icon together.
- The renderer reserves space for marked artwork and shifts overlapping callout groups. Primary labels keep priority over secondary labels in the same column. A leader stays fixed at its evidence and follows the label edge at its other end. The light line and dark casing remain visible across light and dark fills, including in export.

### Visual-only output (Codex, 2026-11-23)

- Prompts, the guide and the three format examples keep all facts, qualifications and keys in the main visual. The footer contains the citation. A4 uses available space to improve the drawing and labels.
- New results are structurally pruned during streaming and before saving. The filter retains the theme, takeaway, visual and citation, removing independent notes, captions and closing blocks. Essential labels remain in the visual. Older saved versions keep their original layout.

### Illustrated examples and safeguards restored (Claude Code, 2026-11-23, owner-approved)

- **Review of Codex's `32843b6` and `f05f223`:** the format-adaptation and complete-visual-answer changes are kept. Still present: the hero rule, real colours, eye-holes, three levels, the bold field, the label fitter and the repetition check. Four things had weakened, and the owner chose "Restore and publish":
  1. **`comparisonExample(format)` drew small cup icons with plain bars** in all three formats, replacing the drawn moodboard examples (`EXAMPLE_SLIDE`, `EXAMPLE_FEED`, `EXAMPLE_OBJECT`). Those examples had stopped the earlier "maps and circles" drift.
  2. **The "no recognisable subject" failure mode was removed.**
  3. **The chart rule** allowed "a clearly labelled chart or diagram" without the subject.
  4. **The map rule** went from "the subject still appears as a large illustrated hero" to "when that clarifies".
- **Changes:**
  - **`COMPARISON_EXAMPLES`** draws Codex's same comparison and facts, with its headline "Brewed coffee has more caffeine" and source, in the house style: a coral field, cups seen from above with long hard shadows, a saucer under the espresso, and coffee beans as the marks (5 mg each: 19 for about 95 mg, about 13 for 63 mg; drawn as shapes, so no key is needed), plus the caption "One bean = 5 mg of caffeine". There is one layout per format:
    - **Instagram:** stacked, mug first and larger
    - **Presentation:** a wide side-by-side scene (`data-layout="wide"`)
    - **Print:** two columns, each cup above its beans

    `comparisonExample(format)` returns the matching one (Instagram for older formatless projects), and `formatExample()` is unchanged.
  - The failure mode "no recognisable subject: only circles, dots, plain bars, tiles or a bare map" is back.
  - The chart rule now says to build a chart from the real subject drawn in the house style, never from plain bars or dots alone.
  - The map rule adds back "the map is the stage, not the whole picture": the subject is drawn on or beside the map, and markers are small drawings of the subject where possible.


### Complete visual answer (Codex, 2026-11-23)

- The guide, README, agent instructions and working prompts agree on a complete visual answer. Each essential fact stays in the drawing or beside its evidence. Supporting text and word targets are secondary. The shared prompt includes a check with optional prose covered.
- All three prompt examples compare the same two coffee servings. The slide uses a wide drawing, Instagram stacks the comparison, and A4 aligns the two servings side by side. A4 can omit the question line. A separate key is optional when the marks need no further decoding. Palette rules choose accents from the subject and mood, with sufficient contrast required for text.
- The app compares the ready source inputs, question and format against the displayed version. A change of question or sources asks Claude to establish the answer again. Format-only changes preserve the complete visual answer. Older saved versions use the project's stored sources as their initial baseline because they previously shared one source list.

### Format adaptation (Codex, 2026-11-23)

- With an open version and the same question, switching format sends the previous artwork and current sources through the revision prompt. Generate, Change it and Try a different picture all use the visual-preservation instructions for this case. A new question can select different facts from the sources.
- The prompt and guide require each source-supported key fact to stay in the main illustration or in a direct label attached to its mark. The model can redraw, rearrange and shorten the labels. Notes below the visual are available for supplementary context.

### Restored hero line (Claude Code, 2026-11-23)

- **Cause of the stray `$1`** Codex removed in `10f6bb2`: Claude Code's Monstera-lessons edit replaced a line with a function that returned the literal text `$1` instead of the matched line, so that line was lost from `DRAWING_RULES`: "one hero: the subject itself (the animal, object, person, vehicle, food, building) drawn as a real illustration in the house style, large… A picture made only of dots, circles, bars or a bare map is not an illustration." This was live in version 35.
- **Fix:** the exact line is restored from `ef5825f~2`, just before the newer "the hero is the part that carries the answer" line.
- A search of `index.html`, the guide, README and HANDOFF found no other stray replacement tokens (the remaining `$1` in `svgSafe()` is an intended regex back-reference).


### Editor question and format (Codex, 2026-11-23)

- The same picker moves beside Generate on the editor screen. Changing an input sets up the next generation. Generate, Change it and Try a different picture use the question and format in the editor when clicked.
- Each new version stores its question, format and visual settings. Selecting a version restores those inputs and renders the original layout for export. Older versions without this metadata use the project’s previously saved question and format.

### Compact format picker (Codex, 2026-11-23)

- A button to the right of the source form displays the current format. The list opens below it and shows three proportion icons and their symbols. Screen readers have a name for each option. Choosing an option closes the list and saves the format with the project.

### Prompt cleanup (Codex, 2026-11-23)

- Removed the stray `$1` line from `DRAWING_RULES`. The hero rule remains in place. Inline JavaScript syntax and the one-line deletion were checked. The published Claude Artifact remains on version 35 pending a refresh.

### Lessons from three Monstera slides (Claude Code, 2026-11-22)

- **Owner's report,** with three outputs attached. The text placement and spreading now work, but "suddenly the main event, the plant pot, became small and the water is yellow". The owner wants a better version, and for the model to learn not to repeat these mistakes.
- **What went wrong:**
  1. **The answer's evidence was small:** the pot cutaway was pushed to the lower right while a big leaf took the left. This is the diagonal stem on the left from `9f26a32`'s Presentation example, copied literally.
  2. **The water took the amber accent colour.** No rule said real things keep their real colours.
  3. **Round leaf holes read as eyes, a face.**
  4. In the oldest output, the headline split "completel/y" and dwarfed the pot (fixed earlier, in `05dab41`).
- **Prompt (all formats, `DRAWING_RULES` and the palette rule):**
  - **Hero:** the part that carries the answer (the soil and pot cutaway for a watering question; the counted things for a count) gets about half the drawing or more and the centre of attention. Context objects stay smaller, simpler or cropped, and never push the hero into a corner.
  - **Real colours:** real things keep their real colours (water blue or clear, soil brown, leaves green). The accent marks the key label, number or a highlight, never repaints an object ("no yellow water, no blue leaves").
  - **New failure modes:** the answer-carrying part smaller than a context object or cornered; a real object in an unreal accent colour; round holes or dot pairs that read as eyes (cut slits or notches from the edge instead).
  - **Presentation example:** the Monstera-specific composition sentence is replaced by a general one: the evidence fills the centre at a generous size, labels are aligned beside the parts they name, and any context object is kept smaller.
- **Guide:** the Monstera worked example is replaced by these lessons, and the colour line is updated.
- **A corrected slide drawn by Claude Code** in the app (Presentation, 1920 × 1080), for the owner to compare: wide layout; headline "Water when the surface dries slightly"; a large terracotta pot cutaway as the hero, about 44–50% of the slide; a dry, cracked top layer; dark moist soil with blue drops and roots; two monstera leaves with edge slits (no holes); blue water from a watering-can spout onto the dry surface; and labels aligned to the layers ("Surface slightly dry: water now" in amber, "Below: moist, never soggy", "Never let it dry out completely" muted). It was deliberately **not** added as a prompt example, so a fresh Monstera run shows whether the rules work rather than whether Claude copies an example.


### Composition at the target aspect ratio (Codex, 2026-11-22)

- The drawing rules in `index.html` and the visual communication guide call for choosing the pose, viewpoint, crop or chart orientation and planning the labels before drawing. Resize artwork uniformly. If the shape and labels compete, adjust the composition and redraw.
- The Presentation prompt treats side-by-side and full-width arrangements as options and uses the Monstera cutaway as a concrete example. Drawn examples demonstrate the hierarchy and craft, with the composition chosen for the current subject.

### Presentation layout (Codex, 2026-11-22)

- Presentation headlines and prominent values wrap at word boundaries. The layout measures a side-by-side header first, fits it to a restrained type scale, and moves a longer header across the top if it needs more width. The same sizing runs in preview and standalone HTML and is included in the PNG snapshot.
- Illustration space is budgeted after the header, citation and any direct caption. Oversized empty SVG margins can be trimmed with edge clearance. The graphic keeps its aspect ratio.
- The Presentation prompt asks for a short takeaway, a properly framed illustration, qualifiers beside the relevant marks, and citation-only footers. The Monstera example uses “Water when the surface dries.” Instagram and Print keep their own prompts and layouts.

### Fixed output dimensions (Codex, 2026-11-22)

- The format selector, generation instructions, preview canvas and PNG export use the same fixed sizes. The content stays on a fixed design surface and scales uniformly to fit when it exceeds the available area.
- The PNG button renders the sanitized poster onto a bitmap of the exact width and height. The HTML button saves the same canvas proportions and the A4 print settings. Web fonts in PNG can fall back to local fonts if embedding is unavailable.

### Drawn examples for the screen compositions (Claude Code, 2026-11-22)

- **Review of Codex's `1a0ffd5`:** it parses, and `fitSoon()` is still called on render, streaming and the phone tab.
- **One risk, fixed with the owner's approval:** for Presentation and Instagram the prompt no longer included any drawn example (only the written bus description in `SCREEN_EXAMPLES`), and Instagram is the default. The drawn examples are what stopped the "only maps and circles" drift and carry the moodboard look.
- **New `EXAMPLE_SLIDE` and `EXAMPLE_FEED`,** drawn in the house style and following Codex's layouts and the owner's hierarchy rules. They are added after the matching `SCREEN_EXAMPLES` text, with a note not to copy the picture, colours or numbers. Print still gets the two original examples.
  - **`EXAMPLE_SLIDE` (Presentation):** the periods study. The headline is in words ("Gathered together, period days fill years of a life"), `<p class="ig-answer">≈ 7 years</p>` is the only place the number appears, and a compact 400 × 156 drawing has 39 year tiles with hard shadows, 6.96 of them red, labelled AGE 12, AGE 51 and "one tile = one year of life" at 16 units. Fonts are Manrope + Inter.
  - **`EXAMPLE_FEED` (Instagram):** coffee in a vertical reading order. A big mug from above with a long hard shadow, 19 bean symbols and "≈95 mg" (40 units) come first; below, a smaller, quieter espresso with about 13 beans and "63 mg" (26 units, muted ink). Secondary labels are 18–19 units, and the bean Key falls below the drawing. Fonts are Archivo + Inter.


### Composition by format (Codex, 2026-11-22)

- Presentation and Instagram now get distinct composition rules and examples in place of the same two HTML examples. The prompts instruct Claude to select supporting facts for the intended audience and draw for the reading direction. Generate, Change it and Try a different picture share these format rules.
- Presentation can place a large text value in the answer block beside a compact figure, or above a wide figure. Instagram places the key value beside its mark in the artwork and can put one short comparison or explanation below. The screen styles control the position and type sizes of these roles. Both bring the graphic ahead of its optional symbol key. Keep units and necessary qualifiers beside the claims they describe.
- Composition settings are carried through streaming, saved versions and HTML export. The new composition styles apply to newly generated or revised versions. Print still uses its A4 layout and page settings. See [Compose for the output format](docs/visual-communication-research.md#compose-for-the-output-format).

### Label fitter rewritten: make room, keep order, bars move with labels (Claude Code, 2026-11-22)

- **Owner's report** (screenshot, then the export `D:StudiesYear 4Semester 1AI StudioEngine Buildqueen 4.html`): "Knebworth (Stevenage), 1986" overlapped the heading "For comparison: Queen's next-biggest crowds" and was crossed by the comparison bars. "I've told you should never ever happen."
- **Cause, read from the export: the old `fitLabels()` made it worse.**
  - "fans, reported · each head = 1,000" (16) touched the 62-unit "250,000". It was shrunk and wrapped to two lines, which made it taller, so it hit the heading.
  - The smaller label always gave way. The heading (15 bold) was smaller than the items (16), so it was shrunk to 10.5, wrapped, and pushed down past all three items, ending below them.
  - Only text moved. The items' bars (`M25 490h210` and so on) stayed put, so moved text landed across them.
- **New `fitLabels()`:**
  - **Normalising** each label into one movable piece is kept: split multi-position tspans, stack colliding lines.
  - **Label off the left or right edge:** shrink to 85%, wrap to two lines, shrink to 75%, nudge inside. This is the only place line-breaking is used.
  - **Two labels on the same row overlapping:** the smaller is shrunk to 80% once.
  - **Every other overlap MAKES ROOM:** the lower label and everything at or below it move down together, preserving order and each label's own bar. "Everything" means all texts plus the "marks": direct children of the svg that are thin (at most 14 units tall and at least 3× wider than tall: bars, rules, underlines) and placed symbols `g[data-sym]`. Big illustration shapes and the map never move.
  - **A bar or rule cutting through a label** also counts. It must overlap by more than 6 px and 15% of the label's width, so a leader line touching a label's end, or a label sitting inside its own bar, doesn't count. The lower of the two and everything below it move down.
  - **Stroke thickness is counted** for marks: a stroked line's own box has no height, which first left the last bar clipped at the bottom edge.
  - **The drawing's `viewBox` grows** to hold everything that moved, strokes included.
  - Up to 400 passes, one fix per pass. A make-room always resolves its pair, because everything below moves equally.

### Output formats (Codex, 2026-11-22)

- The start page offers Presentation (16:9), Instagram (4:5, the default for new projects) and Print (A4 portrait). The choice is saved with the project. Saved posters without a format keep their legacy layout.
- Generate, Change it and Try a different picture all use the selected format. The prompt varies the density, supporting detail and expected graphic label sizes. The preview and standalone HTML share the format-specific layout and type sizes. Presentation can place a compact figure beside the heading or a panoramic drawing below it.
- The Print export includes A4 page size and 12 mm page margins. The browser can print it or save it as PDF.

### Answer first, every fact once, clear secondary level (Claude Code, 2026-11-22)

- **Owner's rules,** from the Queen poster:
  - The question asked for the ONE biggest concert, but the answer appeared twice: headline "Rock in Rio, January 1985: 250,000 fans", and again in the drawing as "Rock in Rio, Rio de Janeiro / 12 January 1985 / 250,000".
  - Hyde Park and Knebworth were unclear.
  - The owner wants, as rules: the information answering the question is the clear number 1 in the hierarchy; no repetition (each fact once, very clear); secondary information clearly secondary.
- **Prompt (`POSTER_RULES`):**
  - **Rule 1:** the answer (the number, place, date, name or thing asked for) is level 1: largest, boldest, in the accent colour, where the eye lands first, with nothing competing.
  - **Rule 4, "Every fact once, in three clear levels":**
    - Each fact appears exactly once on the page. The headline answers in words, and the drawing carries the key number once as its largest label. Every other label, the caption and the closing line only add; no number, name, place or date is repeated.
    - **Level 2** (comparison or runners-up) appears only if it helps, at most 3 items. Its numbers are at most half the size of the answer's, in the muted secondary ink, smaller or simpler, placed after or below the answer, under one short heading saying what it is (for example "For comparison: Queen's next-biggest shows"), one line per item ("Hyde Park, London, 1976 · 150,000+").
    - **Level 3:** notes, units and source, smallest.
  - **Rule 10 failure modes:** a repeated number, name, place or date; a supporting item as big, bold or bright as the answer; a comparison with no heading.
  - **Format hints:** the figcaption and closing line must add something new, never repeat.
- **Examples fixed to follow the rule:**
  - The periods example's headline "Periods add up to about seven years." repeated the drawing's "≈ 7 years"; it is now "Gathered together, periods fill years of a life."
  - The coffee example's caption repeated the Key's "5 mg"; it is now "Typical servings".
- **App check:** `checkNumbers()` also returns `repeated`, the numbers (same rules as the number check, so "1 in 5", 100% and small whole numbers are ignored) that appear more than once in visible text, excluding the Key and hidden symbol definitions. The stage shows "Shown more than once: … Each fact should appear once" when there are any.


### Lost circle and line positions (Claude Code, 2026-11-22)

- **Owner's report** (exported "Queen 2.html", Rock in Rio poster):
  1. The fan figures were headless, or their heads were in the wrong place.
  2. "Something weird on the left top."
- **Cause (a regression from the multi-line label fix, `a12d1de`):** adding `dx dy` to `SVG_ATTR` lost a space, so the list read `… x2 y2cx cy …`. `y2` and `cx` were no longer allowed, so the sanitizer removed every circle's `cx` and every line's `y2`.
  - The fans' head circles (`cx="16"`) fell to x = 0.
  - The stage lights and the singer's head piled up at the drawing's top-left corner.
  - This affected live version `1795115200-6af8`.
- **Fixes:**
  - The space is restored.
  - A guard after `SVG_ATTR` checks at load that the core geometry attributes are allowed (d, x, y, dx, dy, x1, y1, x2, y2, cx, cy, r, rx, ry, width, height, points, transform, viewBox, fill, stroke), and logs a console error naming any that are missing.


### Multi-line labels no longer overlap (Claude Code, 2026-11-19)

- **Owner's report** (with a screenshot of a fly agaric poster): two-line labels printed on top of themselves ("white spots" over "or warts", "gills free" over "of the stem"). "Make it never happen again ever! no matter where the text is on the page or what size it is."
- **Cause:** the sanitizer's `SVG_ATTR` allowed `x`/`y` but not `dx`/`dy`. Claude's line breaks (`<tspan x="…" dy="1.2em">`) lost their `dy`, so both lines sat on one baseline. `fitLabels()` compared whole `<text>` elements and couldn't see lines colliding inside one.
- **Fixes in `index.html`:**
  - `dx` and `dy` are now allowed on SVG elements.
  - `fitLabels()` normalises every label before fitting:
    - A `<text>` whose tspans each carry their own `y` is really several labels, so it is split into separate `<text>` elements (keeping fill, size, weight, anchor) and each is fitted independently.
    - Inside one label, lines (tspans with their own `x`) that land on each other get stacked with `dy="1.25em"`.
  - Line spacing for app-made and repaired breaks is 1.25em (was 1.15em, whose line boxes touched by about 2 px).
  - The pass limit is raised to texts² × 4 + 40. A label that has used its three steps can only move, so the loop always ends clean.
  - The live preview now runs `fitSoon()` too, so overlaps don't flash up while the poster is being written.


### Labels never overlap (Claude Code, 2026-11-19)

- **Owner's report:** in the last output, labels overlapped and were unreadable. "Make sure that if text doesn't fit you make it smaller or go down a row so that this won't happen ever."
- **`fitLabels()` in `index.html`** guarantees this in the app, not only in the prompt. After a poster is on screen, it measures every SVG `<text>` in the hero or illustration drawings. A label that overlaps another label, or crosses the drawing's left or right edge, is fixed in this order:
  1. 85% of its size
  2. broken into two balanced lines (`tspan`s at the same x, `dy="1.15em"`)
  3. 70% of its size, never below 10 units
  4. only then moved: down below the label it hits, or sideways back inside

  The smaller label gives way, so big numbers keep their size. If labels end up past the top or bottom, the drawing's `viewBox` grows. The fitter is safe to run repeatedly: the original size is kept in `data-fs0` and the step reached in `data-fit`.
- **`fitSoon()`** runs it after the poster is shown, again after web fonts finish loading (`document.fonts.ready`, `loadingdone`), and again when the phone "Infographic" tab is shown. It uses the next frame **or a 150 ms timer**, because frames don't run in background tabs; the first test missed this.
- Export copies the fixed drawing.
- **CSS:** the headline, question, closing line, caption and footer use `overflow-wrap:anywhere; hyphens:auto`, so a long word wraps instead of spilling out.
- **Prompt:** the failure-mode list now asks Claude to estimate label widths (about 0.55 × font-size per character, 0.62 for bold or wide fonts), keep 4 units between labels and inside the edges, and break long labels into two tspans.
- **Not handled:** text overlapping drawn shapes. That is often intended (a value on a bar); only text-on-text and text-off-edge are fixed. Labels in the round polar map's markers are fixed like any other text.


### Material Design colour palette (Claude Code, 2026-11-19)

- **Owner's request:** "expand the color palette using the material design color system so that the outputs will be more versatile and that the color will vary in accordance with context", linking m2.material.io's colour system page. The page was read in the browser pane (it needs JavaScript, so WebFetch only returned the title).
- **`index.html`, app side:**
  - `MATERIAL` holds the full 2014 palette exactly as published: 19 hues in colour-wheel order, 50 to 900 plus A100 to A700.
  - `MATERIAL_HEX` maps tokens such as `teal-700` to hex. `colorValue()` accepts hex or a token (and the `gray` spelling).
  - Tokens resolve in the sanitizer for SVG `fill`, `stroke`, `stop-color` and the map attributes, in `readTheme()`, in `expandMaps()` (including `data-fill` country colours) and in `posterSymbols()` (`data-color`).
- **`index.html`, prompt:** `READABILITY_AND_PALETTE_V2` becomes **`V3`**, and its palette paragraph is now a Material colour theme:
  - **Primary:** the bold field's hue comes from the subject's own world, with hue suggestions per kind of subject and "do not default to blue".
  - **Field tone:** set by the mood (300 to 900).
  - **Variants:** shadow and highlight tones are two to four steps darker or lighter in the same hue.
  - **Secondary:** the accent's harmony (analogous, complementary or triadic) follows the mood.
  - **Other roles:** a surface or cream colour, and real data colours kept.
  - **"On" colours:** a per-hue list of the lightest tone that carries white text at 4.5:1, computed at load from the palette with `luminance()`.
  - **Unchanged:** Codex's contrast and label-size rules. Map hints say tokens work there too.
- **Guide** section 9 has a new "Material Design colour theme (V3)" subsection. **README** mentions it.


### Bold colour field back (Claude Code, 2026-11-19)

- **Owner's choice,** asked directly after Codex's calm-palette rule (`744413c`) and the moodboard disagreed: "Bring back bold colours".
- **`index.html`:**
  - `READABILITY_AND_PALETTE_V1` is renamed `READABILITY_AND_PALETTE_V3` everywhere, so the change is visible.
  - Its palette paragraph ("calm palette… low to moderate saturation") is replaced by the moodboard field: ONE bold, saturated field (cobalt, sky, coral, teal, burnt orange, mustard, deep navy, deep plum, or a strong subject hue), 3 to 5 colours, a dark shadow tone, cream or white, one small warm accent, and real data colours kept.
  - New ink rule: cream or white on deep fields at any size; near-black or deep navy for small labels on bright fields, with cream there only for large text.
  - Codex's contrast thresholds and label-size rules are unchanged.
  - Rule 8's colour line and rule 6's wording say "bold" again.
- **Guide section 9** has the owner-decision note (V2). "Pick colours from the story" is rewritten for a bold field, and the calm sample palettes are replaced by bold pairs with computed WCAG ratios: navy/cream 13.20, teal/navy 7.25, burnt orange/near-black 4.78, and coral/cream 3.27 (large text only).
- **README** says "one bold, saturated colour field" again.


### Illustrated subjects back (Claude Code, 2026-11-19)

- **Combined with Codex's `744413c`** (readability and contextual palettes), which landed first. Kept Codex's palette, label and contrast rules, and my hero rule, maps-as-stage paragraph, 30,000-character guidance (now inside Codex's reworded SVG line) and coffee example (described without a colour, in line with Codex's example wording).
- **Open decision for the owner:** Codex's rule asks for calm, low-to-moderate saturation palettes, while the moodboard (twelfth change) and the coffee example use a bold saturated field (coral #C23F28). The examples now say the palette rule decides colours, but an example still steers. Either adjust the coffee example to a calmer field, or bring back the bold field if that is the wish.

- **Owner's report:** since the moodboard there had been more contextual graphics, but in the latest outputs they had mostly disappeared: "it's mostly maps and circles".
- **Likely causes, all in the prompt:**
  1. The polar-bear fix's strict "under about 15,000 characters" limit made a rich illustration the first thing to cut.
  2. "If one physical thing repeats many times, define it once" invited the hero itself to become a 32×32, 2–8-shape symbol.
  3. "Whenever the fact is about places, draw a map" with nothing requiring the subject to appear, so a map with dots was enough.
  4. Both prompt examples were abstract: a grid of tiles, and a row of circles from Earth to the Moon.
- **Changes in `index.html`:**
  - **Hero rule:** the subject itself (animal, object, person, vehicle, food, building) is drawn as a real illustration; a picture of only dots, circles, bars or a bare map is not an illustration.
  - **Repetition:** small repeated objects sit next to the hero, not instead of it.
  - **New failure mode:** "no recognisable subject".
  - **Symbols** are for SMALL repeated marks only and never for the hero.
  - **Length guidance** is now about 30,000 characters, with the detail spent on the hero and repeated marks kept cheap. The cut-off warning still catches long answers.
  - **Maps:** used only when WHERE is the answer, and "the map is the stage, not the picture": the subject appears as an illustrated hero on or beside the map, and markers can be small drawings of the subject. Size, amount, time or comparison facts draw the subject instead of a map.
  - **`EXAMPLE_SPACE` (circles) is replaced by `EXAMPLE_OBJECT`**, an object illustration in the moodboard's coffee style. It answers "Which has more caffeine: an espresso or a mug of coffee?" on a coral field: a mug and an espresso cup from above, with crema, a shine sliver and long hard shadows, and caffeine counted in coffee beans (a `bean` symbol placed with `<g data-sym>`, one bean = 5 mg): 19 for the mug (about 95 mg), about 13 for the espresso (63 mg). The fonts are Archivo + Inter, an approved pair. Source: USDA FoodData Central (brewed coffee 8 fl oz, espresso 1 fl oz).

### Text readability and contextual palettes (Codex, 2026-11-19)

- Added guide section 9 with WCAG contrast thresholds, mobile SVG label sizing, palette roles and three sample palettes.
- Added `READABILITY_AND_PALETTE_V1` to the shared poster rules. Generate, Change it and Try a different picture receive the policy. Updated the related layout instructions and removed the old saturated-field requirement and fixed SVG label minimum. Examples illustrate markup and composition.

### Typography pairs: Google Fonts only (Claude Code, 2026-11-19, after Codex's typography update)

- **Reviewed** Codex's `7dd59b1` (`TYPOGRAPHY_BY_SUBJECT_V1`, 12 pairs). It parses and doesn't touch the house style, maps or symbols.
- **Problem: General Sans would never load live.** It is only on Fontshare, and a claude.ai artifact only allows stylesheets from Google Fonts, so that pair would always fall back to Inter.
- **Replacement: Plus Jakarta Sans,** on the owner's request ("find replacements in google fonts but keep the font pairings similar"). Five fonts were compared side by side in the browser at 52 px: General Sans, Figtree, Plus Jakarta Sans, Hanken Grotesk and Onest. Plus Jakarta Sans was the closest (similar width, crisp geometric shapes, single-storey g, straight-tailed y), with Figtree a slightly rounder second. The pair is now **Space Grotesk + Plus Jakarta Sans**, updated in:
  - `TYPOGRAPHY_PAIRS`
  - the guide's table, with a note explaining why it was swapped
  - `TYPOGRAPHY_RULES` and the guide ("All catalogue families load from Google Fonts")
  - `fontLinks()`, whose Fontshare branch was removed
  - README
- **Other fixes:**
  - The prompt examples now use approved pairs: periods, Manrope + Inter; space, Space Grotesk + Plus Jakarta Sans. Before, they used DM Serif Display + DM Sans and Syne + Space Grotesk, which Claude might copy.
  - The leftover "Fraunces with DM Sans" suggestion in rule 6 (nature) was removed.
- **Note:** Special Gothic Condensed One and Secular One have only one weight. The app requests each weight separately, so that's harmless.


### Topic-aware typography (Codex, 2026-11-19)

- Added the 12 approved headline/text pairs and topic/tone selection rules to the guide, with the stable anchor `TYPOGRAPHY_BY_SUBJECT_V1`.
- Embedded the same catalogue and policy in `index.html` via `TYPOGRAPHY_PAIRS` / `TYPOGRAPHY_RULES` in `POSTER_FORMAT`, which reaches Generate, Change it and Try a different picture. It takes precedence over older mood menus and example fonts. Ordinary revisions preserve their current fonts unless typography or subject/tone changes.
- Added matching Claude/Codex session anchors and a README link. Script coverage takes priority; Hebrew gets defined sans-serif alternatives and RTL.
- SVG labels now inherit the text family instead of the display family. Added General Sans's Fontshare provider link (also used by export); Google Fonts remains the provider for the other pairs. Local fallbacks remain for offline use.
- No fixed grid or colour palette was introduced, and no illustration/map/source-processing behavior was changed.
- **Artifact not republished by Codex.** The live version recorded below still predates this typography update. Claude Code must publish the updated branch before the next live generation.

### Polar-bear bug fixes (Claude Code, 2026-11-19, thirteenth change)

- **Owner's report:** the polar-bear poster had "a weird line across the map and no polar bears". The house style itself "works well".
- **The line.** In the world-atlas data, Russia, Fiji and Antarctica jump from +180° to −180° longitude. On the flat Natural Earth map that jump was drawn as a straight line across the whole map, at the Bering Strait's latitude. `expandMaps()` now cuts each ring at the seam and closes each piece along the map's edge; a pole-enclosing ring (Antarctica) closes through the pole. Routes over the seam now keep going instead of jumping back across the map.
- **Round polar maps.** The flat map turns the Arctic into a thin strip, so `data-map="arctic"` / `"antarctic"` is new: an azimuthal equidistant map looking down on the pole, out to `data-rim` (default 55), with `data-rotate` (longitude at the bottom for the Arctic, at the top for Antarctica), a circular clip, sea and graticule. Markers and routes use the same `data-lon`/`data-lat`. The prompt tells Claude to use it for polar subjects and never to show polar regions on the flat map.
- **The missing bears, most likely cause.** An HTML tag inside `<svg>` (the prompt's own `<i data-sym>` symbol tag, or a `<b>` in a label) makes the browser's parser close the drawing there, so every shape after it is dropped. New `svgSafe()` runs before parsing:
  - `<i data-sym>` becomes `<g data-sym>`
  - `<b>`/`<strong>` and `<i>`/`<em>` become bold or italic `<tspan>`
  - `<span>` becomes `<tspan>`
  - `<br>`, `<p>`, `<div>` and `<small>` are removed

  It also handles an unclosed drawing (still streaming, or cut off).
- **Symbols inside drawings.** `<g data-sym="id" data-size="18" transform="translate(x y)">` (or with `data-lon`/`data-lat`) now draws the defined symbol centred there, coloured with its colour and with an accessible name. The prompt encourages this for things that repeat many times, which keeps answers short. It also says never to put HTML tags inside the svg, and to keep the answer under about 15,000 characters.
- **Cut-off answers.** Another possible cause: a long answer cut off before the bears. `ask()` now records `lastCut` (the runtime's `truncated` flag, or a kept partial answer). `wasCut()` also flags a figure or svg that was never closed. The version stores `cut`, and the stage shows a warning: "The drawing was cut off…".
- The numbers note is hidden when no numbers were checked, and it uses the singular for one number.
- **Not confirmed:** which of the two causes hit the owner's poster. The poster itself wasn't available, since it lives in the owner's browser storage.


### Moodboard house style (Claude Code, 2026-11-19, twelfth change)

- **Owner's request:** 17 reference images as "a moodboard for how I want the style of the infographics outputs".
- **What they share:**
  - flat mid-century poster illustration
  - one bold saturated colour field (cobalt, sky, coral, teal, orange, mustard, navy)
  - 3 to 5 colours
  - crisp hard-edged flat shapes, with no outlines, gradients or glows
  - light as hard geometry: lit and shade planes split by a clean edge, long hard diagonal cast shadows, one or two cream shine slivers
  - one large, simplified, often cropped hero object with lots of empty field
  - bold viewpoints (top-down, three-quarter, side, close-up)
  - repetition patterns (lemons, blueberries, umbrellas)
  - stripes as accents, a little wit, a fine print grain
- **In `index.html`:**
  - `DRAWING_RULES` rule 8 is now the house style (always used unless the user asks for another look). It replaces the 16-style menu from the eleventh change, which can be found in commit `f03bbaa`. The composition plan (7), craft (9) and failure checks (10) remain, re-aimed at the house style (for example, failure mode: gradients, glows, outlines or too many colours creeping in).
  - Rule 6 (art direction) now says that the subject chooses the colour field, palette, hero object and typefaces, not the drawing language. Its examples are rewritten as flat colour fields.
  - New `grain` texture: fine SVG noise drawn by the app as a data-URI background (Claude's own markup still can't use `url()`). It is listed first and suggested for the house style.
  - Both prompt examples were redrawn in the house style:
    - `EXAMPLE_POSTER`: sky field, 39 year tiles with hard shadows, 6.96 of them red
    - `EXAMPLE_SPACE`: navy field, a flat Earth with a hard night side, and a to-scale row of 30 Earths to the Moon
    They are about 7.7k characters together, down from 21.5k, so the prompt went from about 38.9k to 21.9k characters with a short source.
  - The SVG notes say that the colour field is the background and that gradients are normally unnecessary.


### Drawing method and styles from claude-drawing-skill (Claude Code, 2026-11-19, eleventh change)

- **Owner's request:** "implement this skill in the model", pointing at https://github.com/cloveric/claude-drawing-skill (MIT).
- **What that skill is:** a Python (numpy + Pillow) raster painting library with 83 styles, plus a method: plan the composition, script the scene, then render, look and fix 2–4 times against a per-style list of failure modes. The library can't run in the browser, so only the method and the style knowledge were adapted, as prompt rules for SVG.
- **In `index.html`:**
  - `DRAWING_STYLES` holds 16 styles that work as SVG shapes: flat vector, editorial print, blueprint, linocut, ukiyo-e, constructivist/Bauhaus, Art Deco, letterpress, isometric, stained glass, illuminated manuscript/old map, Greek black-figure, paper cut-out, golden-age comic, synthwave and a clean diagram sheet. Each has the subjects it fits and its rules, condensed from the skill's `docs/PRINCIPLES.md` and translated to SVG (for example, misregistration is a copy shifted 1–2 px, and Ben-Day dots are one path of tiny circles).
  - `DRAWING_RULES` replaces the old rule 7 ("Illustration craft") in `POSTER_RULES` with four rules:
    - 7: plan the composition (layers, one focal point, a third empty, the accent in 1–2 places, label placement)
    - 8: choose ONE style and keep to its rules
    - 9: craft within the style (gradients only where the style allows; hatching and dots as one path with many subpaths)
    - 10: check the drawing against real failure modes before writing (accidental reads, competing focal points, labels crossing things, too many colours, mechanical spacing, floating objects)
  - The prompt is about 5,400 characters longer (33.5k → 38.9k with a short source).
- **README** credits the skill.
- **Not done:** the skill's render-look-fix loop. The app makes one call, and the old screenshot review was removed for speed. It could come back as an optional "Polish the drawing" button that renders the SVG, shows it to Claude with the chosen style's failure list, and asks for one fix pass.


### Optimisation and clean-up (Claude Code, 2026-11-19, tenth change)

- **Faster opening.** pdf.js and mammoth.js (about 1 MB) no longer load before the app can respond. `loadLib()` adds them from cdnjs only when a PDF or Word file is first added. Schibsted Grotesk (no longer the UI font) was dropped from the start-up font link. Boot no longer renders the example poster hidden behind the start page.
- **Storage can't fill up.** Every draft and infographic used to stay in `localStorage` forever, with full source text, and none could be reopened since Recent was removed. `saveNow()` keeps the 12 most recent projects (newest first, the open one always kept). If the browser still refuses the save, it drops the oldest until it fits, and shows the "could not save" toast only if the open project alone doesn't fit.
- **Dead code removed (about 33 KB, 370 lines).** Removed: `RULES`, `FORMAT`, `planPrompt`, `composePrompt`, `sanitizePlan`, `EXAMPLE_HTML`, `EXAMPLE_ENTITIES`, the phone review (`reviewImages`, `inspectLayout`, `repairLayout`, `checkLayout`, `REVIEW_BUDGET_MS`), `coverageOf`/`planCovered`/`sourceMarkup`, `parseJSON`, `openProject`, the hidden title input and project picker, the review/coverage banners, and the `plan`/`review` fields. The `ig-*` CSS for long pages is kept, so older saved pages still render if a way back is added.
- **"Change it" prompt.** It is poster-only now and no longer repeats every symbol's SVG as JSON (the page's own `ig-symdefs` already has them). The JSON is only added for a page without symbol definitions.
- **"Try a different picture"** described the first `svg` on the page, which could be a symbol definition. It now uses the hero drawing's `aria-label`.
- **Live preview** skips a re-render when no new text has arrived.
- **README** rewritten to describe the one-call poster, not the removed plan/compose/review pipeline.
- `index.html`: 269.6 KB → about 234 KB (104 KB of that is the inline world map).


### Several links as sources (Claude, 2026-11-18, ninth change)

- **Owner's report.** After adding a link on the start page, dropping a second link "didn't process as a source, it was weird".
- **Cause, reproduced with a stand-in `mcp`.** Two links were read at the same time. The `tabId` regex didn't match the browser tool's "(tabId seed)" wording, so `get_page_text` read whichever tab was in front, and both sources got the second page's text.
- **Fixes.**
  - `readLinkQueued()` reads links one at a time.
  - The `tabId` regex also accepts a space separator.
  - A link already added is refused with a toast.
  - On the start page, a link dropped or pasted into the pill becomes a source at once (`insertFromDrop`/`insertFromPaste`). The drop handler runs in capture, prefers `text/uri-list` and stops the input from also inserting the text.
- **Verified** in headless Chromium with a stand-in `mcp`. Typed link + Enter, a dropped second link and a pasted third link gave calls in order (preview, get_page_text with `tabId`, then the next link), each source got its own page title, the duplicate was refused, and there were no page errors.
- Published to the Artifact as version `1794993578-72c4`.
- **Unverified:** a real drag of a link from another browser window in the Artifact, and real tab ids from the desktop browser tool beyond the first ("seed").

### Recent list removed (Claude, 2026-11-17, eighth change)

- The owner said the Recent list on the start page is unnecessary, so its markup, CSS and code are gone. Earlier projects stay in browser storage but can't be reopened from the UI; `openProject()` is kept, unused.
- **Verified:** `node --check`, plus the start page → Generate → workspace flow in headless Chromium at 1920 and 390 px (status "Done in 1 second.").
- Published to the Artifact as version `1794938489-34f5`.

### Start page proportions (Claude, 2026-11-17, seventh change)

- **Owner's request.** "Make everything a bit smaller in ratios more similar to the reference image."
- **How.** Every start-page size is now written in mockup pixels times `--s = clamp(0.6px, min(0.05208vw, 0.0926vh), 1.15px)`, that is, one 1920×1080 mockup pixel scaled to the window. Phones (under 700 px wide) get fixed readable sizes.
- **Verified in headless Chromium:**
  - at 1920×1080: pill 930×70, box 930×162, button 168×77, matching the mockup
  - at 1440×900 the measurements are 697×52, 121 and 126×58; at 1280×720 the screen is about two-thirds of the mockup size; a screenshot at 1440 was inspected
  - phone at 390 px: 342-wide fields
- Published to the Artifact as version `1794938424-3b19`.

### Start page and cleaner workspace (Claude, 2026-11-17, sixth change)

- **Owner's request.** The opening page should look like their mockup (`Info-to-Graphics_first_page.png`), and the sidebar should be much cleaner.
- **Start page `#home`.** It follows the mockup:
  - a full-screen brand blue `#1F5796` background, with the title "Info-to-Graphics" in Varela Round
  - a white pill "Drop file or link" with a paperclip to choose files
  - a translucent box "Name the information you're after"
  - a black "Generate" pill
- **How the start page behaves.**
  - A file can be dropped anywhere on the page. Pasting a link and pressing Enter adds a link source; other typed text, or a paste over 200 characters, becomes a text source. Added sources show as chips.
  - Generate waits for sources to finish reading, then opens the workspace and starts the run.
  - Earlier infographics are listed under "Recent".
  - Boot always opens the start page, and empty abandoned drafts are dropped from storage.
- **Workspace.**
  - The header is a blue bar with the wordmark (it returns to the start page), New and Export. The title input and project picker are hidden.
  - The sidebar has three unnumbered sections: Sources (compact chips, with "+ Add" revealing drop, link and paste), "The information you're after" with a black Generate pill, and "Change it" (a chat-style input with a send button, chips, and "Try a different picture").
  - Progress is a single line showing the current step, the timer and Stop. The long explanatory note was removed.
  - `addLink()` was split out of the link form so the start page can reuse it, and `newProject()` now opens the start page.

### Built-in world map and open-ended fonts (Claude, 2026-11-17, fifth change)

- **Owner feedback on three live outputs.** Apollo 11 was "really good"; red cars were good but "a bit schematic". Blue whales first came back as a list, and when asked for a map, the hand-drawn coastlines were poor. The owner always wants map-like visuals, but at higher quality, and wants more variety in fonts.
- **Built-in world map.** `WORLD_TOPO` is Natural Earth 1:110m countries from the `world-atlas@2` npm package (public domain, about 104 KB inline). `expandMaps()` replaces `<g data-map="world">` with real country shapes in the Natural Earth projection.
  - `data-view` sets the lon/lat crop and `data-box` sets the placement. Style comes from `data-land`, `data-sea`, `data-stroke` and `data-graticule`, and `data-fill="Country:#hex;…"` colours countries by name, with `COUNTRY_ALIAS` covering USA, UK, DRC and others.
  - Any element with `data-lon`/`data-lat` is translated to its projected position. `<path data-route="lon,lat …" data-curve>` gets a curved path.
  - Sea and clip are cropped to the projected view. The app adds the clip after sanitizing, and the map attributes are allow-listed.
- **Prompt changes.**
  - Whenever the fact is about places, the model must draw a map, never a list, and never draw coastlines itself.
  - It should crop tightly to the region that matters.
  - The craft rules now say to draw objects from their most recognisable view (a car from the side, not as a top-down box).
- **Fonts: any Google Fonts family.** `data-font`/`data-body` accept any family name matching `^[A-Za-z0-9 ]{2,39}$`.
  - `ensureFont()` loads regular, 700 and 900 as separate requests, so families missing a weight still load.
  - `FONT_GROUPS` lists about 100 families in 10 moods (including 14 Hebrew-capable fonts). It's shown to the model as ideas, with an instruction to pick a pairing for this subject and avoid habits.
  - `FONT_KIND` picks the fallback stack.
- **Export fixes.** The exported HTML is titled from the version's own headline; before, a stale project title such as "The source page never loaded…" leaked through. Font links are de-duplicated.

### Subject-themed art direction and illustration craft (Claude, 2026-11-17, fourth change)

- **Owner feedback.** Posters "look like a two year old's drawing". If the article is about space, the background, fonts and look should feel like space, and the same for any subject.
- **Theme in the reply.** The model sets the theme on `div.ig-symdefs`: `data-bg`, `data-bg2` (vertical gradient), `data-ink`, `data-muted`, `data-accent`, `data-font`, `data-body`, `data-texture` and `data-dir="rtl"`.
  - `readTheme()` and `applyTheme()` read it from the raw markup on every render, so each version keeps its own look. Only hex colours, the `FONTS` allow-list and the `TEXTURES` list are accepted.
  - If the ink doesn't contrast with the background, a light or dark ink is chosen automatically.
  - Dark backgrounds recolour the panel, track and ghost colours.
- **Fonts.** `FONTS` holds 22 Google families, including the Hebrew-capable Rubik, Heebo, Frank Ruhl Libre and Secular One. `ensureFont()` loads each one only when it's first used, and export links the theme's fonts.
- **Textures.** `TEXTURES` are CSS-only: stars, grid, dots, paper, lines, waves, glow and none.
- **Gradients are allowed in drawings.** The sanitizer now accepts `defs`, `linearGradient`, `radialGradient`, `stop`, `id` (on gradients only) and `fill`/`stroke="url(#id)"`. Gradient ids are prefixed per render so two renders never share them, and any other `url()` is still dropped.
- **Prompt changes.**
  - `POSTER_RULES` rule 6 maps subjects to art directions (space, ocean, food, history, sport, health, tech, nature), plus Hebrew handling.
  - Rule 7 sets the illustration craft: layered shapes with shadow and highlight, curved paths, one light direction, cast shadows, gradients, true proportions, depth, a restrained palette and leader-line labels.
  - The drawing element budget went from about 250 to about 400.
- **Two hand-made examples in the prompt.** `EXAMPLE_POSTER` (the periods poster, refined with gradients and shadows on a paper texture) and new `EXAMPLE_SPACE` ("Thirty Earths would fit in the gap": a dark star field, Orbitron with Space Mono, the Earth and Moon drawn with gradients and a to-scale strip; NASA figures 384,400 km, 12,742 km and 3,475 km).
- **Tier.** The poster, change and different-picture calls are back on `complex` first (better drawing), with a `default` fallback.

### One question, one picture (Claude, 2026-11-17, third change)

- **One Claude call per run.** `posterPrompt()` asks for a single poster: the question, a headline of at most 12 words, ONE central graphic in `figure.ig-hero` (preferably one free-form SVG drawing of the real subject, with a 400-wide viewBox), an optional closing line, and the source.
  - `POSTER_RULES` covers: one fact only, finding the real-world picture, no boxes, cards or panels, under 30 words outside the headline, and exact numbers.
  - It uses `modelTier: 'default'`, falling back to `complex`.
- **Symbols ride along in the same reply.** The model can define them in `div.ig-symdefs` (`svg[data-def][data-name][data-color]`, plus `data-accent`). `posterSymbols()` turns them into project entities, and CSS hides the block. When a poster has symbols, the key is titled "Key".
- **New example.** `EXAMPLE_POSTER` was made by hand from the Harvard notes: "Periods add up to about seven years." It shows 39 year-pages, each with a thin red strip, gathered into 7 red pages. It's the in-prompt standard and the bundled example (`exampleV: 2`, so stored old examples are replaced).
- **Validity and rendering.** `validPage` accepts `figure.ig-hero` in place of panels, and `renderIG` adds `.ig--poster`. SVG may use `font-style`.
- **UI changes.**
  - Step 2 is now "Ask for one thing to show", with a matching placeholder.
  - The progress steps are read, draw, check, with no plan step.
  - "New layout" is now "Different picture", which reruns with a note to use a different picture idea.
  - The change chips are new.
  - Refine uses the poster format when the current version is a poster.
- **No longer called** (code kept): `planPrompt`, `composePrompt`, `sanitizePlan`, `EXAMPLE_HTML`, `EXAMPLE_ENTITIES`, `coverageOf`, and the phone review functions.

### Faster, sturdier generation (Claude, 2026-11-17, second fix)

- **Why.** The owner reported that after the first fix "the model just isn't working" and asked for it to work and be quicker. A good run made up to five sequential Claude calls (plan, compose, inspect, repair, inspect), all on `modelTier: 'complex'`, with up to 170k characters of sources, and nothing visible happened until the very end.
- **The run is now two calls:** plan, then compose.
  - The plan uses `modelTier: 'default'` and up to 60k characters of sources (it was `complex` and 170k). Refine sends up to 50k (it was 120k).
  - Compose stays `complex`.
- **Fallback.** A new `ask()` helper makes each call. If a call fails (but not by stopping, refusal, consent or prompt size) or returns something unusable, it tries once on the other tier: plan goes default → complex, compose goes complex → default. A rejected call whose partial `e.text` is already usable is kept.
- **The plan is read as text** and parsed with `parseJSON()` instead of `sample.json`, so a stray sentence around the JSON no longer fails the run. The stage shows how many characters of the plan have arrived.
- **Live build.** Compose, refine and new layout stream with `onText`. `livePreview()` re-renders the partial page about every 0.7 s, so the infographic builds on screen as it is written. On error the stage is restored.
- **Phone screenshot review removed from the run.** `checkLayout`, `inspectLayout` and `repairLayout` are still in the file but are no longer called. Stored versions that carry review states still display them.
- **Errors** now include the code for unknown failures ("Something interrupted the request (code)"), and there is new copy for `timeout`.

### Fix: generation stopped discarding usable pages (Claude, 2026-11-17)

- **Problem.** After `42ec716`, a run threw away the whole infographic unless the composed page had exactly one `.ig-panel` per plan section, in order, each with its exact `data-section` ID. Otherwise it showed "Some planned sections are missing. Try again with a shorter brief." The owner reported that the app "doesn't work anymore". A stand-in sampler reproduced it: a well-formed page without exact IDs failed after three calls.
- **Coverage is now a note, not a gate.** `coverageOf()` lists planned sections whose IDs are absent from the page.
  - The page is always shown if it's usable (`validPage`), with a "Not on the page: …" note naming them.
  - A page with no IDs at all gets no note (coverage unknown).
  - `planCovered()` is kept as a wrapper.
- **Compose retries only when the page is unusable,** not for coverage. A good run is plan plus one compose before review.
- **Review time budget.** `REVIEW_BUDGET_MS` is 4 minutes from the start of the run.
  - Past it, the review is skipped ("skipped to keep the wait short").
  - If the budget runs out after the first inspection, the repair isn't attempted and the issues are reported.
  - If it runs out after the repair, there's no re-inspection ("fixed N sections; no time left to check the fixes").
- **New layout** no longer fails on coverage either; it carries the same note.

- Synced the research guide with the subject-shaped marks, visual-first opening, all-section review and prose reduction rules.
- The generator plans each section's relationship, visual encoding and direct labels. Composition checks that every planned section appears once in order. Complex drawings can use the existing safe SVG vocabulary with direct labels.
- The app captures mobile sections with and without explanatory prose. It sends the paired PNGs to Claude if images are available, replaces only flagged sections in one repair pass, and reviews again. The UI reports remaining issues or unavailable review.
- Kept named bar labels visible on phones. The exported HTML opens offline with fallback fonts and closed disclosures.

## What was verified

### Callouts, overlap regressions and pencil screen (Claude Code, 2026-11-23)

- Built-in Chromium pane, standalone page, stand-in `window.claude`:
  - **Wiring:** `fitSoon()` runs `fitLabels()` (ordinary labels; it skips `[data-callout]` text and treats `g[data-artwork]` and `g[data-callout]` as non-marks) and then `fitCallouts()`, which avoids artwork and ordinary text.
  - **Four earlier hard overlap cases,** under the strict per-line check with stroke widths counted: the owner's rebuilt Queen 4, the fly agaric two-line labels, lines without `dy` plus a multi-position text, and the deliberately messy poster. All had 0 overlaps, 0 bars crossing text and 0 text outside (6, 4, 7 and 12 lines). No regressions.
  - **The pencil screen** (with the stand-in slowed to 7 s): `#generationScreen` showed the pencil drawing a pie chart on the blue card with "Generating…", the timer and Stop, and the infographic stayed hidden. On "Try a different picture", Done appeared once at about 7.1 s for about a second, then the result was revealed (version 2) and the export buttons were enabled.
  - No console errors.
- Callout groups with real `data-callout` markup were not exercised beyond Codex's own fixture checks.


### Pencil generation screen (2026-11-23)

- Chromium with a stand-in sampler held a generation open across a complete drawing loop. Done appeared exactly once after the reply was accepted, and the infographic became visible afterward. Cancelled a revision and verified that its late answer could not replace the displayed infographic. Refusal and a truncated answer both skipped Done.
- Tested the result and confirmation on a 390 px mobile viewport and verified that reduced-motion mode leaves the drawing still. The live Claude Artifact has not yet been updated or verified.

### Label hierarchy and leaders (2026-11-23)

- Chromium rendered an annotated plate fixture in Presentation, Instagram and A4. A label initially overlapping the plate cleared it by 6 SVG units. The oil icon and its text moved together below the primary label with the same clearance. The evidence anchors stayed fixed, the other endpoints followed their label edges, and the two-tone lines and their endpoints survived in the export clone. Repeated fitting was stable at the final size.
- Confirmed both generation and adaptation prompts include priority groups and local contrast along the full leader. Production Claude generation remains unverified.

### Visual-only output, browser check (Claude Code, 2026-11-23)

- Built-in Chromium pane, standalone page, stand-in `window.claude`:
  - **A deliberately cluttered poster** (an `ig-q` question, an `ig-deck` paragraph, a figcaption, an aside inside the figure and another after it, and an `ig-take-t` closing line) came out with all of these removed. The headline, the SVG and the citation were kept, and no blocks were left outside the head, hero and footer.
  - **The updated `COMPARISON_EXAMPLES`,** run through the editor picker in Presentation, Instagram and Print: 0 label overlaps each. The Instagram version was inspected by eye: still the illustrated cups and beans, with the "1 bean = 5 mg of caffeine" key inside the drawing.
  - Earlier safeguards are still present in the prompt code: the hero rule, real colours, eye-holes, no-recognisable-subject, map-as-stage, chart-from-real-subject, the bold field, `fitLabels`, the repetition check and the `SVG_ATTR` guard.
  - No console errors.


### Visual-only output (2026-11-23)

- The inline script parsed and ran in a DOM test with a stand-in sampler. Tested the three format prompts and examples, the output filter, preservation of direct qualifiers and citations, the editor's Generate button, same-question format adaptation and all three locked canvas sizes.

### Restored examples and safeguards (2026-11-23)

- Built-in Chromium pane, standalone page, stand-in `window.claude` returning each illustrated example. The test used Codex's own flow: Generate as 16:9, then switch the editor picker to 4:5 and Generate, then to A4 and Generate (3 versions).
  - In each format the prompt contained that format's illustrated example (its viewBox and the "One bean = 5 mg" caption), no bar-chart example, the plain-shapes failure mode and the map rule.
  - Each render had 0 label overlaps and "All 2 numbers on the page appear in your sources". The 16:9 and A4 versions were inspected by eye.
  - No console errors.
- **Unverified:** real Claude output in the live artifact, especially the four-milestone A4 format switch Codex asks to check.


### Complete visual answer (2026-11-23)

- Inline JavaScript parses. A Node harness with a stand-in DOM and sampler exercised first generation, format-only adaptation of a four-part answer, ordinary edits, alternate illustrations, changes to the question and source text, source addition/removal, legacy records and retries. The runtime PNG canvas sizes and download wiring match the rollback point.
- Checked the same quantities and serving sizes in each of the three SVG examples, their proportional scales and label colours against the field. Headless Chromium could not start in this environment. Claude's output quality still needs a live Artifact test.

### Format adaptation (2026-11-23)

- Inline JavaScript parses. A Node harness with simulated DOM and sampler checked format-only Generate and Change it, alternate composition, whitespace-only question edits, question-only and combined changes, initial generation, legacy versions and retries. A prompt check confirmed that the previous illustration with all four milestones reaches Claude with the visual-preservation rule. Output dimensions and export handlers match the previous implementation.

### Format picker and per-version settings (2026-11-23)

- Built-in Chromium pane, standalone page, stand-in `window.claude`:
  - **Start page:** the compact format button reads "4:5" with a portrait icon beside the source field; its list shows 4:5, A4 and 16:9 with shape icons, and Escape closes it.
  - **Version 1:** generated as 4:5 with the question "Which has more caffeine, an espresso or a mug of coffee?".
  - **Version 2:** the editor picker set to 16:9 and the question changed; the next Generate made a Presentation version, and the prompt used the 16:9 rules.
  - **Back to version 1:** the question, the "4:5" button and the 4:5 artboard (ratio 0.80) were restored.
  - No console errors.
- **Unverified:** the same in the live artifact; exporting from a mixed-format history.


### Editor question and format (2026-11-23)

- The script parses. A Node harness with simulated DOM controls and sampler verified question-only, format-only and combined changes, revisions, alternate compositions, the live preview format, switching history, legacy versions, and retry after a failed request. An HTML parser confirmed one picker with its editor placement target. Output dimensions and export handlers were checked against the previous code.
- **Unverified (needs a Claude artifact test):** generating and revising across formats in the published Artifact, browser layout and exporting the displayed version from a mixed-format history.

### Compact format picker (2026-11-23)

- The script parses. A Node harness with stubbed DOM controls verified opening, choosing a format, saving and restoring the selection, arrow-key movement, focus return, and dismissal via Escape, outside clicks and focus leaving the picker. The HTML structure check confirmed the source form and its attachment button, the format control beside it, and the three visible symbols.
- Browser appearance and interaction in the published Claude Artifact are unverified.

### Monstera lessons (2026-11-22)

- Built-in browser pane, stand-in `window.claude`:
  - **The corrected slide** rendered in Presentation with 0 label overlaps and the drawing at 44% of the slide; inspected by eye.
  - **Generate in Presentation, Instagram and Print:** each prompt contained the hero rule, the real-colours rule and the eye-holes failure mode, and no Monstera wording outside the user's own sources and question. Prompt lengths were 30,076, 31,850 and 34,882 characters. No console errors.
- **Unverified:** a fresh real Monstera generation in the live artifact with these rules.


### Composition at the target aspect ratio (2026-11-22)

- The inline script parses. A Node harness verified that the composition rules reach the Generate and Change it prompts in Presentation, Instagram and Print and that the Presentation prompt includes the Monstera example. The canvas sizes are intact.

### Presentation layout (2026-11-22)

- Inline script syntax is valid. A Node regression harness with simulated DOM metrics checked the screenshot headline, a short headline, a wide numeric slide, repeat fitting, no cropping of overflowing drawings, and format isolation. The fixed-dimension export checks also passed with a canvas mock for all three sizes.
- **Browser check by Claude Code (2026-11-22),** built-in Chromium pane, standalone page, stand-in `window.claude`, Presentation format:
  - **A Monstera-like slide** with the long headline "Water your monstera only when the topsoil has dried out completely": 2 headline lines, no word split across lines (each word's line boxes measured), the header stacked across the top, the drawing 35% of the slide, 0 label overlaps, and the content fitting the 1920 × 1080 frame with no artboard scaling.
  - **`EXAMPLE_SLIDE`:** 0 split words, 0 overlaps, the drawing 47% of the slide, fits the frame, inspected by eye.
  - The order in `fitSoon()` is `fitPresentation` → `fitArtboard` → `fitLabels` → `fitPresentation` again if the viewBox grew → `fitArtboard`, so the two fitters cooperate.
  - **Change:** `EXAMPLE_SLIDE`'s headline was 9 words, against the new 3–6 word rule, and is now "Periods fill years of a life". "≈ 7 years" stays only in `ig-answer`.
- **Unverified:** a new Claude generation of the owner's Monstera slide in the live artifact.

### Fixed output dimensions (2026-11-22)

- Inline JavaScript parses. A local Node harness exercised the format sizes, preview scaling at two widths, fitting overflow, exact width and height passed to the PNG rasterization path, and the HTML proportions and print settings for all three formats.
- **Checked by Claude Code (2026-11-22), built-in Chromium browser pane, standalone page with the stand-in `window.claude` returning `EXAMPLE_FEED` in Instagram:**
  - the format labels read 1920 × 1080, 1080 × 1350 and 3508 × 4961 px
  - the preview frame ratio was 0.800 (4:5), and the labels had 0 overlaps after artboard scaling
  - the PNG button produced a 1080 × 1350 `image/png` of 1,386 KB, captured instead of downloaded; inspected by eye: headline in Archivo (font embedding worked locally), grain present, layout as in the preview, content uniformly scaled to fit
  - no console errors
- **Still unverified:** PNG export inside the claude.ai artifact (its content-security rules may block fetching fonts, so they fall back, or the foreignObject canvas may be treated differently); Presentation and Print PNGs; the Print HTML on one A4 page.

### Screen examples (2026-11-22)

- `node --check` (Node 14) on the extracted inline script: parses.
- Built-in browser pane, stand-in `window.claude`:
  - **Instagram** returned `EXAMPLE_FEED`: composition "feed", 4 lines, 0 overlaps, 0 text outside, all numbers found, inspected by eye. The prompt contained the drawn feed example, the bus text, and neither the slide example nor the Print pair.
  - **Presentation** returned `EXAMPLE_SLIDE`: composition "slide", `ig-answer` "≈ 7 years", 3 lines, 0 overlaps, 0 outside, inspected by eye. The prompt contained the drawn slide example and not the feed one.
  - The answer wraps to two lines only in the narrow browser pane.
- **Unverified:** real Claude output in the live artifact in both formats.


### Composition by format (2026-11-22)

- Inline script parses. A local Node harness checked different rules and examples for all three generation paths, retention of style and source rules, version metadata, streamed and saved layout hooks, symbol key order, and earlier-version and Print fallbacks. The export serializes those same rendered styles and attributes.
- Live Claude output and final on-screen layout remain unverified. The code checks confirm how the app requests and renders the roles, while the actual placement of illustrated shapes and labels inside the SVG is generated by Claude.

### Rewritten label fitter (2026-11-22)

- `node --check` (Node 14) on the extracted inline script: parses.
- Built-in browser pane, stand-in `window.claude`. The **owner's real Queen 4 drawing** was rebuilt as Claude wrote it: the old fitter's sizes, wraps, transforms and viewBox growth were removed, leaving the original 16/15 label sizes. Three earlier problem posters ran too (the fly agaric two-line labels; lines without `dy` plus a multi-position text; the deliberately messy one with stacks, an edge overflow and a long headline word).
- The strict check measured every line separately; marks were measured including half their stroke width:

  | Poster | Lines checked | Overlaps | Bars crossing text | Text outside | Bars outside |
  | --- | ---: | ---: | ---: | ---: | ---: |
  | Queen 4 | 6 | 0 | 0 | 0 | 0 |
  | Fly agaric | 4 | 0 | 0 | 0 | 0 |
  | Lines without dy | 7 | 0 | 0 | 0 | 0 |
  | Deliberately messy | 12 | 0 | 0 | 0 | 0 |

- Queen 4 kept its reading order (number, unit line, heading, Hyde Park, São Paulo, Knebworth) and every original font size, with each bar under its own item. Inspected by eye. No console errors.
- The first run of the new fitter left the last bar clipped at the bottom, because stroke widths weren't counted; this was fixed.
- **After rebasing onto Codex's output formats (`5b8213a`):** the same Queen 4 drawing in the **Instagram** and **Presentation** formats, 6 lines each: 0 overlaps, 0 bars crossing text, 0 text or bars outside, and no console errors. Print was not run.
- **Unverified:** a fresh real generation in the live artifact.

### Output formats (2026-11-22)

- Inline JavaScript parses. A Node harness exercised the selector state, the default for existing drafts, all three prompt paths, format metadata on the rendered article and the export markup, including A4 CSS only for Print. Legacy posters keep their original rendering mode.
- Browser layout and pagination are unverified in this session. Local Chromium could not launch in the execution environment. Live Claude generation is unverified.

### Hierarchy and repetition (2026-11-22)

- `node --check` (Node 14) on the extracted inline script: parses.
- Built-in browser pane, stand-in `window.claude` returning a poster that repeats like the owner's Queen poster (headline "Rock in Rio, January 1985: 250,000 fans" plus labels repeating 1985 and 250,000, and a Key with two "Fan, 10,000 people" symbols):
  - the stage showed "Shown more than once: 1985, 250,000", and 10,000 was not flagged
  - the prompt contained the level-1 rule, the once rule, the level-2 example heading and the new failure modes
  - the corrected periods headline and coffee caption were in the prompt; the old headline was gone
  - no console errors
- **Unverified:** whether real Claude output in the live artifact now follows the hierarchy (re-run the Queen question).


### Circle and line positions (2026-11-22)

- `node --check` (Node 14) on the extracted inline script: parses.
- Built-in browser pane, stand-in `window.claude` returning a Queen-style test poster (the fan symbol from the owner's file with `cx="16"` restored, stage lights, the singer's head and a `<line>` with `y2`):
  - the circles kept `cx` (120, 200, 280, 200)
  - the line kept `x2`/`y2`
  - all 10 placed fans and the key's fan have their head at `cx=16`
  - no console errors, so the guard found nothing missing
  - inspected by eye
- **Unverified:** a real run in the live artifact. Posters made with version `1795115200-6af8` keep their misplaced shapes when exported; re-generating or re-opening them in the fixed app re-sanitizes the saved markup. Exported files can't be repaired after the fact.


### Multi-line labels (2026-11-19)

- `node --check` (Node 14) on the extracted inline script: parses.
- Built-in browser pane, local server, stand-in `window.claude`. The check measured every line separately (each tspan with an `x`, otherwise the whole text) against every other line and against the drawing's edges:
  - **The owner's fly agaric case rebuilt** (two-line labels with `dy="1.2em"`): 4 lines, 0 overlaps, 0 outside, and it looked right by eye.
  - **Lines with `x` but no `dy`, plus one `<text>` holding three separately positioned tspans and an extra label on top:** 9 lines, 0 overlaps, 0 outside. The tspans were split into separate labels.
  - **During streaming:** sampled 4 times while the stand-in wrote the answer, with 0 overlaps each time.
  - No console errors.
- **Unverified:** the live artifact with real Claude output.


### Label fitting (2026-11-19)

- `node --check` (Node 14) on the extracted inline script: parses.
- Built-in browser pane, local server, stand-in `window.claude` returning a deliberately bad poster: two labels on top of each other, a stack of four, a label running past the right edge, a caption hitting a 40-unit number, two labels at the bottom edge, and a headline with a very long word.
  - **Before** `fitLabels()` ran: 9 overlapping pairs and 1 label outside.
  - **After:** 0 overlapping pairs, 0 labels outside, the big number untouched, the drawing grown from 300 to 354.1 units, and the headline inside the card. Inspected by eye.
  - The first attempt never ran because `requestAnimationFrame` doesn't fire in a background tab; this was fixed with the timer fallback.
- **Unverified:** a real overlapping output in the live artifact.


### Material palette (2026-11-19)

- `node --check` (Node 14) on the extracted inline script: parses.
- Built-in browser pane, local server, stand-in `window.claude` returning a poster written entirely in tokens. Each one resolved:

  | Token | Became |
  | --- | --- |
  | field `teal-800` | `#00695C` |
  | ink `teal-50` | `#E0F2F1` |
  | accent and symbol colour `amber-A200` | `#FFD740` |
  | gradient stops `cyan-A100` / `cyan-900` | `#84FFFF` / `#006064` |
  | `blue-gray-900` | `#263238` |
  | sea `light-blue-100` | `#B3E5FC` |
  | land `green-700` | `#388E3C` |
  | Norway `deep-orange-500` | `#FF5722` |

  The poster was inspected by eye. The prompt contains the Material theme rules and the computed "on" list (for example teal 700, blue 700, indigo 400; yellow, amber and orange none).
- **Unverified:** whether real Claude output in the live artifact now varies its colours with the subject and uses tokens correctly.


### Bold field back (2026-11-19)

- WCAG contrast computed in Node for 14 field/ink pairs; it is the basis of the ink rule (for example coral/cream 3.27, burnt orange/cream 3.33, coffee red #C23F28/cream 4.67).
- `node --check` (Node 14) on the extracted inline script: parses. No "calm", "low to moderate" or "V1" palette wording is left in the code, guide or README.
- Built-in browser pane, stand-in `window.claude`: the Generate and Change it prompts contain the bold-field rule, the ink rule, `READABILITY_AND_PALETTE_V3`, the 4.5:1 contrast rule and the hero rule; no V1 or calm wording; no console errors.
- **Unverified:** real output colours and label contrast in the live artifact.


### Illustrated subjects (2026-11-19)

- `node --check` (Node 14) on the extracted inline script: parses.
- Built-in browser pane, local server, stand-in `window.claude` returning the coffee example:
  - the prompt contains the hero rule, "The map is the stage", the coffee example and no "15,000"; its length was 27,038 characters
  - the poster rendered with 32 bean symbols drawn inside the svg, the app's Key box and "All 2 numbers on the page appear in your sources"
  - a first render had the mug's bottom bean row touching "≈95 mg" and a duplicate in-drawing bean note cut off at the edge; both were fixed, and a measured check found 0 bean/label overlaps
  - inspected by eye
- **Unverified:** whether real Claude output in the live artifact now draws illustrated subjects again (for example, a re-run of the polar-bear question).

- Readability and palette update: local inline JavaScript syntax and evaluated prompt checks for generation, revision and an alternate picture. Benchmarks and actual renderer contrast still need inspection in the live Artifact.

### Google-Fonts-only typography (2026-11-19)

- Every catalogue and Hebrew family was requested from the Google Fonts CSS API (curl): all return 200 except General Sans (400), which is why it was replaced.
- `node --check` (Node 14) on the extracted inline script: parses.
- Built-in browser pane on the local server: all 24 families (the 12 pairs plus the Hebrew pairs) loaded with the same per-weight URLs the app builds (`document.fonts.check` true for all).
- With the stand-in `window.claude`, the generated prompt contains `TYPOGRAPHY_BY_SUBJECT_V1` and "Space Grotesk + Plus Jakarta Sans", both examples' approved pairs, and no "General Sans", "Fontshare" or "Fraunces with". No console errors.
- **Unverified:** real Claude pair choice and fonts loading inside the live artifact; Hebrew; "Change it" keeping the pair.


### Typography anchor (2026-11-19)

- Local checks: inline JavaScript syntax; generated prompts for all three entry points contain the anchor and all 12 pairs; the guide catalogue matches the runtime catalogue; provider URL routing and font fallback stacks; `git diff --check`.
- **Unverified (needs a Claude Artifact test):** actual family/weight loading under CSP (especially Fontshare), real Claude pair selection, live Generate/Change it/Try a different picture behavior and exported-font appearance. No live generation or Artifact publication was performed by Codex.

### Polar-bear fixes (2026-11-19)

- `node --check` (Node 14) on the extracted inline script: parses.
- A Node scan of the map data found the seam jumps: Russia 4, Fiji 2, Antarctica 1.
- Built-in browser pane, local server, stand-in `window.claude` returning three test posters:
  - **An Arctic map** with 10 bears placed by `<i data-sym>` inside the svg and a `<b>` inside a `<text>`. All 10 bears were drawn and the text after them survived. The map was round (circle clip), with Greenwich at the bottom and the Bering Strait at the top, and was inspected by eye.
  - **A flat map** with view "-180 40 180 84". The longest straight segment in the country paths is 9 px (it was about 400 px), and no line was visible.
  - **An answer cut inside the svg.** The cut-off warning showed and all 10 bears were still drawn (the first version of the fix missed unclosed drawings and was corrected).
  - No console errors.
- **Unverified:** a real polar-bear run in the live artifact.


### House style (2026-11-19)

- `node --check` (Node 14) on the extracted inline script: parses.
- Built-in browser pane, local server, stand-in `window.claude` that returns the two new examples:
  - the prompt contains the house style and no longer the 16-style menu; its length was 21,898 characters
  - both examples rendered, with grain on the field; at first the grain was too strong (the sky field looked grey) and it was reduced
  - the periods poster: "All 6 numbers appear in your sources"
  - the space poster flags "30" as expected, since it is derived and not in the test source
  - both were inspected by eye
- **Unverified:** real Claude output in the live artifact (how closely it follows the house style), and whether the data-URI grain shows inside the claude.ai artifact (if it's blocked, the field is simply flat).


### Drawing styles (2026-11-19)

- `node --check` (Node 14) on the extracted inline script: parses.
- Built-in browser pane, local server, stand-in `window.claude`: the prompt sent to `sample` contains the composition plan, the style list (checked for Editorial print and Blueprint) and the failure-mode list. A hand-made preview poster that follows the new rules (the app's example question "How much of a life is spent on periods?", Editorial print style: 508 dots, one per period from age 12 to 51, and a lifeline with a solid ≈6.96-year block) rendered with "All 7 numbers on the page appear in your sources". It was checked by eye and fixed twice, for hatching coverage and an empty band above the drawing. The poster was drawn by Claude Code following the rules; it is **not** output from the app's model.
- **Unverified:** how real Claude output in the live artifact responds to the new rules (style choice, quality, speed).


### Optimisation pass (2026-11-19)

- `node --check` (Node 14, with `||=` rewritten for that old parser only) on the extracted inline script: parses.
- Claude desktop app's built-in browser (Chromium) on a local copy served by a small Node server, with a stand-in `window.claude` (streamed `sample` returning a themed map poster, and a fake `mcp` browser):
  - plain start: start page shown, no pdf.js or mammoth script loaded, no console errors
  - a generated test PDF added through the file picker: pdf.js loaded on demand and the text was read ("ready")
  - a typed link, a pasted second link and a duplicate: `preview_start`/`get_page_text` called in order with tab ids t1 then t2, each source titled from its own page, duplicate refused with a toast
  - Generate: poster rendered with theme, map (country paths, marker, curved route), prefixed gradient ids and "Numbers checked"
  - "Change it" and "Try a different picture" gave versions 2 and 3; the change prompt had the page and no old FORMAT; the different-picture note used the hero's aria-label
  - storage: 20 stored projects were capped to 12 on the next save, with the open draft kept; with `setItem` made to refuse anything over 4 million characters, saving dropped the oldest projects until it fit (12 → 3), kept the open one and showed no error
- **Unverified:** everything in the live artifact (real generation, fonts, links, and pdf.js loading under the artifact's CSP); phone width and export after this change (that code wasn't touched); the artifact was republished afterwards (see Branch / PR), but nothing was run in it.


- Sixth change (Claude, 2026-11-17):
  - `node --check` on the inline script.
  - Headless Chromium on the standalone `index.html` with a stand-in streaming sampler, at 1920×1080 and 390×844: start page → type a text source + Enter → question → Generate → workspace with the poster, status "Done". Screenshots were inspected against the mockup.
  - The make/again/change regression passes when the workspace is opened through "Recent".
  - Published to the Artifact as version `1794937804-8e38`.
  - **Unverified:** Varela Round loading in the Artifact (fonts were blocked in the test, so it fell back to Arial), drag-and-drop of real files onto the start page, and link reading from the start page in the Artifact.

- Fifth change (Claude, 2026-11-17):
  - `node --check` on the inline script.
  - Headless Chromium on the standalone `index.html`. A stand-in whale poster using `data-map` (whole world, graticule), three `data-lon/lat` markers and a `data-route` rendered with correct coastlines and borders, markers in the right oceans, and a curved route, at 1440 and 390 px; screenshots were inspected. The make/again/change regression passes, and both examples render with no errors.
  - Published to the Artifact as version `1794935983-59f8` with capabilities unchanged.
  - **Unverified:** whether real Claude output uses the map syntax well, Google font loading in the Artifact (font requests were blocked in the test), `data-fill` country matching beyond a few names, and regional crops near the poles or the antimeridian.

- Fourth change (Claude, 2026-11-17):
  - `node --check` on the inline script.
  - Headless Chromium on the standalone `index.html` (external requests blocked, so the fonts fell back):
    - the periods example renders on its paper texture
    - a stand-in reply of the space example renders with a dark gradient and stars, `--dsp` set to Orbitron, 5 gradients with prefixed ids, and no page errors or sideways scroll at 1440 and 390 px; screenshots were inspected
    - the make, different-picture and change flow still passes (`complex` calls)
  - Published to the Artifact as version `1794934447-98f7` with capabilities unchanged.
  - **Unverified:** Google fonts actually loading inside the Artifact, real Claude output quality and theme choices, and speed on the `complex` tier.

- Third change (Claude, 2026-11-17):
  - `node --check` on the inline script.
  - Headless Chromium on the standalone `index.html`. The new example renders at 1440 and 390 px with no page errors and no sideways scroll; screenshots were inspected.
  - Same setup, with a stand-in streaming sampler:
    - make → one call (`default:poster`); headline visible mid-stream; a 10-cell pictogram with 2 filled from the defined symbol; key "Menstrual cup"; symdefs hidden; the number check passes
    - default tier failing → `complex` fallback
    - "Different picture" and "Use fewer words" each make one call and add a version
  - Published to the Artifact as version `1794933475-7a83` with capabilities unchanged.
  - **Unverified:** real Claude output quality and speed for posters in the Artifact.

- Second fix (Claude, 2026-11-17):
  - `node --check` on the inline script.
  - Headless Chromium on the standalone `index.html` with a stand-in streaming sampler:
    - normal → calls `plan:default`, `page:complex`; done, with the half-written headline visible mid-stream
    - compose rate-limited on complex → retried on default, done
    - plan not JSON twice → calls `plan:default`, `plan:complex`, then "Claude’s plan came back incomplete"
    - compose rejected with a usable partial text → kept
    - unknown error → "Something interrupted the request (weird_thing)" and the previous page restored
  - Published to the Artifact as version `1794932535-04a8` with capabilities unchanged.
  - Tried to run the live Artifact in the owner's desktop browser pane. It loaded, but the pane isn't signed in to claude.ai, so Claude was unavailable there.
  - **Unverified:** a live Claude run in the Artifact (speed, quality, whether `onText` streams there as documented).

- Fix (Claude, 2026-11-17):
  - `node --check` and `git diff --check` passed.
  - Headless Chromium with a stand-in sampler (images off):
    - untagged page → shown, no note
    - page missing one planned section → shown with "Not on the page: By age"
    - fully tagged page → shown
    - unusable reply → one retry, then "The page came back empty"
  - The example still renders at 1440 and 390 px with no errors, all 61 numbers found, and no sideways scroll.
  - Published to the Artifact as version `1794931746-6e26` ("Never discard a usable page; time-capped review"), with capabilities unchanged.
  - **Unverified:** the review time-budget paths (not exercised), and the whole flow with live Claude in the Artifact.
- Inline JavaScript syntax and `git diff --check`.
- Standalone Chromium at 390 px. The bundled example renders and exports HTML with closed details and no external stylesheet.
- Before publishing to the Artifact (Claude, 2026-11-17): the standalone `index.html` at `42ec716` loaded in headless Chromium at 1440 px and 390 px with no page errors. The example rendered 5 panels, the number check reported all 61 numbers found, and the page width at 390 px was 390. The Artifact itself wasn't opened after publishing.
- Chromium using a mock of the Artifact sampler. Verified real PNG capture, section count, prose hiding, targeted replacement, second review, a missing-section composition retry, the review-unavailable state, and cancellation.

## Still open

- **Unverified (needs a Claude artifact test):** the generated A4 result after a format-only change. Check that all four core milestones are visible in the illustration or direct labels.

- **Unverified (needs a Claude artifact test):** generation with the new composition instructions. Review a fresh Monstera slide for its leaf silhouette and label alignment, and a wide chart for faithful comparisons.

- Readability and palette update published (`1795111960-fcd8`). The prompt does not measure rendered contrast. Inspect the actual rendered text colours and local SVG backgrounds during validation, including any colours adjusted by the theme code.

- Typography update published (`1795110419-3636`). Verify `TYPOGRAPHY_BY_SUBJECT_V1` in the actual prompt; check topic selection and Hebrew/font loading. GitHub changes alone do not update the live app.

- **Unverified (needs a Claude Artifact test)** Live sampling, receipt of generated PNG files, runtime iframe/canvas restrictions, end-to-end generation quality, latency and Artifact publication.
- Linked sources use a plain-text extraction. Add structured tables, figure captions and visual chart data to the source intake so coverage can be verified against the full source.
- The number check matches values, not their units, populations or source locations. Add evidence-linked validation for those claims and keep regression inputs for Apollo 11, the car color study and a new topic.

## Next step

Published as version 39. Run one real generation and one revision; check that the pencil runs through the wait, Done appears once, and the result then opens. Test Stop on a real generation.

Published as version 39. Regenerate the healthy-plate brief in Presentation and Instagram. Check the vegetable qualification is clear of the bottle, the main quantities keep their order, and the lines remain readable at the rim of the plate and visibly reach the correct label.

Published as version 38 (`1795455746-6776`). Retest the healthy-plate brief in Presentation, Instagram and A4 with the same sources. Confirm that the plate and labels contain the complete answer and the source citation follows the figure.

Published as version 37 (`1795449004-e33e`). From the four-milestone presentation, switch to A4 with the same question and sources and run Generate. Repeat from the presentation with Change it. Cover the notes below the illustration and locate head and chest lift, babbling, smiling back, and reaching and grasping in the illustration or its direct labels. Compare with the version recorded above if the new result is weaker.

Publish the editor picker to the existing Artifact. Generate 4:5, then generate 16:9 from the same question. Switch between versions and check that the editor shows the right question and format and that the resulting export has the selected version’s dimensions.

Publish the start-page format picker to the existing Claude Artifact and check it in a browser at phone and desktop widths. Choose each format and confirm its symbol is reflected in the button.

Published as version 34 (`1795343842-b59c`). Regenerate the Monstera on the same brief in Presentation and check that the leaf uses open space with its natural silhouette. Review a wide chart for intact scales, alignment and readable labels.

Published as version 33 (`1795343050-594e`). Regenerate the owner's Monstera slide using the same source and brief. Check the headline and illustration on the 1920 × 1080 PNG, then verify a wide numerical slide and a fresh Instagram output.

Published as version 32 (`1795341792-f077`). In the live artifact, generate and download a PNG in each mode, confirm the exact dimensions in file properties, and check the edges and source line on a long example. Confirm the standalone Print HTML fits on one A4 page.

The composition rules and drawn screen examples are published (see Branch / PR). Generate the same source and question in Presentation and Instagram, ideally the car colours brief. On a large screen check for one strongly emphasized answer and one dominant visual. On a phone check for a vertical reading path, labels attached to their marks, and a supporting comparison only if it helps. Inspect both the preview and the exported HTML.

Also generate the same brief in Print to compare density, and verify that a browser prints the A4 export on one page.

Published as `1795336706-fed6` (hierarchy and no-repetition rules on top of the earlier fixes). Re-run the Queen concert question: heads and stage lights in place, the answer once and on top, Hyde Park and Knebworth as a clearly labelled comparison. Re-run the poster whose labels overlapped to confirm they are now readable. Run three different subjects to see the colours vary with context, then re-run the polar-bear question and one object subject to check that illustrated subjects are back. For the readability and palette update, measure text contrast and inspect annotation size on a phone-sized Apollo or map example, plus a warm-toned subject. Check a colour/label revision and the HTML export.

**Done 2026-11-19:** the typography update is published (artifact version `1795110419-3636`, with Plus Jakarta Sans in place of General Sans). Still to do in the live artifact: Test two different topics, Change it (pair preserved unless requested), Try a different picture, and a Hebrew example. Confirm the selected fonts really load. Only then mark the live behavior verified.

Previous next step (retained for context):

The artifact is live at version `1795108283-d1d0`. Re-run the polar-bear poster (it should now use the round Arctic map and show the bears), then run a few real posters (one place-based, one food or object, one about people) to see how closely real output follows the moodboard house style, and whether the grain shows in the artifact. In it, add a PDF to confirm the on-demand reader loads there. Then carry on with the step below.

Earlier: 
The owner tries a few one-question posters in the live Artifact and reports how long they take and whether the pictures are good. Tune `POSTER_RULES` and the example from what comes back. A second hand-made example on a different subject may help stop the model copying the calendar idea. Older note: The owner tries a run in the live Artifact while signed in, and reports the time or the exact error text (it now includes the error code). If layout problems on phones come back, consider bringing the screenshot review back as an optional button rather than an automatic step. Then run the two benchmarks without manual corrections. Inspect the opening, middle and final sections on a phone. Confirm the review status, source coverage and timing before merging.
