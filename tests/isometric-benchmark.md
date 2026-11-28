# Flat Isometric benchmark

A fixed set of test briefs for comparing versions of the Flat Isometric style. Run every case after a change, in the **test Artifact** first ("Info to Graphics (test)", https://claude.ai/artifact/W5yhe4sb99mtNeJP9fvsHF). Score each result with the checklist below, and compare the totals with the previous version's. Judge a change by its share of good results, not by one lucky picture: the same brief can come out differently each time.

## How to run a case

1. Create a new project named after the case (for example "B1 Coffee").
2. Paste the **Source** text into the source field and press Enter.
3. Type the **Question** into the brief field.
4. Choose **Isometric** and the case's **Format**, then press Generate.
5. Export a PNG and save it as `tests/results/<date>-<version>/<case>.png` (optional, for side-by-side comparison).
6. Fill one row of the score sheet.

The source texts below are short test inputs summarised from earlier runs. They are for testing the generator, not for publication.

## Cases

### B1 Coffee: facts side by side (16:9)
- **Question:** How do Americans drink coffee now?
- **Source:** National Coffee Association, National Coffee Data Trends Fall Report, September 2026. 48% of US adults drank a specialty coffee in the past day, a record. 47% drank an espresso-based drink in the past week. Among coffee drinkers, 38% drank coffee out of home in the past day versus 83% at home, the highest out-of-home share since 2020. 21% chose cold coffee, up from 16% in 2022.
- **Look for:** a specific object per fact (cup and saucer, a cafe with a takeaway cup, an iced glass with ice); coloured key numbers.

### B2 Books: change over time and groups (4:5)
- **Question:** Are Americans reading fewer books?
- **Source:** Gallup, "Americans Reading Fewer Books Than in Past", 10 January 2022. US adults read an average of 12.6 books in 2021, down from 15.6 in 2016 and 18.5 in 1999. 17% read no books in 2021, about the same since 2002. In 2021 women read 15.7 books on average, men 9.5; college graduates read 14.6.
- **Look for:** numbers shown as recognisable books (stacks or rows), not plain bars; a man for "men" and a woman for "women".

### B3 Pets: people and animals (16:9)
- **Question:** Why do people get pets, and do they prepare?
- **Source:** PDSA Animal Wellbeing (PAW) Report 2026, "Getting a pet". 42% of owners got their pet for company. 33% of dogs came from breeders. 32% of cats came from UK rescue centres. 21% of owners did no research before getting a pet (13% in 2024). 16% checked the costs first (24% in 2024).
- **Look for:** library dog and cat; people beside the animals, not instead of them; values in compact blocks under their own objects.

### B4 Trains: a series over time (A4)
- **Question:** How did trains get faster?
- **Source:** Steam locomotives ran in Japan until 1976. Electric trains on 25 kV AC overhead lines reached 110 km/h in 1958. The Shinkansen bullet train opened in 1964 at 210 km/h, on standard gauge with automatic train control. The superconducting maglev L0 set a record of 603 km/h.
- **Look for:** the trains large, side by side, no plinths or tiles; the whole page filled (no empty band under the headline); one leading colour for the record.

### B5 Orange juice: a process (4:5)
- **Question:** How do you make fresh orange juice at home?
- **Source:** Rinse room-temperature oranges. Cut each orange in half across the middle. Press and twist each half on a citrus reamer. Strain the juice for less pulp. About 8 oranges make 2 cups of juice. Keep it in the fridge for up to 3 days.
- **Look for:** library people or hands at every step; the juice in one colour at every step; step names with arrows; no objects pasted into hands.

### B6 Aviation: a timeline (16:9)
- **Question:** How did flight evolve from balloons to jets?
- **Source:** 1783: first hot-air balloon flight with people. 1852: first steam-powered dirigible. 1903: the Wright Flyer, the first powered aeroplane with a gasoline engine. 1933: the Boeing 247, an early all-metal airliner. 1958: the jet age of passenger airliners begins.
- **Look for:** library aircraft in the air, no ground plinths; one leading colour (the jet), the others quieter.

### B7 Apples: a share (A4)
- **Question:** How many apples are eaten fresh?
- **Source:** Of every 6 apples grown in the study region, 4 are eaten fresh and 2 are cooked or made into juice.
- **Look for:** a grid of identical apples, the share in one strong colour and the rest grey; one label per group.

### B8 Roots: anatomy of a living thing (4:5)
- **Question:** How deep do a tree's roots go compared with a houseplant's?
- **Source:** A mature oak's roots spread up to three times as wide as its crown, mostly in the top 60 cm of soil. A potted houseplant's roots fill its pot and rarely reach deeper than 20 cm.
- **Look for:** the root-cutaway and potted-plant assets, the roots in one strong colour, labels with short leaders.

## Checklist (score each 0, 1 or 2)

| # | Criterion | 2 = yes | 1 = partly | 0 = no |
| --- | --- | --- | --- | --- |
| 1 | The answer reads in 3 seconds | headline and key numbers carry it | needs effort | unclear |
| 2 | Telling objects | specific, recognisable objects for each fact | generic but fine | wrong or abstract (bars, blocks) |
| 3 | Fill and size | fills the canvas, objects large | some empty space | thin strip, tiny objects or an empty band |
| 4 | Colour | 3–4 natural hues, one clear leader, coloured key numbers | too many leaders or dull | grey, misleading or chaotic |
| 5 | Labels | each block under its own object, nothing overlaps | small drift | scattered, overlapping or a staircase |
| 6 | People | right person or hands where needed, beside the object | odd pose or missing | wrong person or pasted object |
| 7 | Craft | assets and own drawings blend in | one crude drawing | several crude drawings |

Maximum 14 per case, 112 for the whole set.

## Score sheet

| Date | Version | B1 | B2 | B3 | B4 | B5 | B6 | B7 | B8 | Total | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| | | | | | | | | | | | |
