# Info to Graphics

**Link, download and installation (Hebrew): [INSTALL.md](INSTALL.md)**

Drop in sources, say in a sentence or two what the infographic should show, and get back a finished infographic page. The app's job is to make one high-quality infographic per brief, at the standard of the hand-made reference in `references/harvard-period-products-visual/`.

## Using it

1. The app opens straight into the workspace with your last project. Use **New Project** to name a project. Click the current project name in the left panel to switch projects or rename the current one.
2. **Add your sources.** Drop files or choose them with the paperclip. Paste one or more links or source text into the same field, then press **Enter** or **Generate** to submit any text still in the field. Supported files include PDF, Word (.docx), text, CSV, JSON, and images. Open **Source Library** to see the sources for the current project. Long names fit on one line, with the full name available on hover.
3. **Name the information you're after**, for example “Where do blue whales feed?”. Choose the drawing style, **Poster** or **Vivid**. Every infographic is made for **Presentation, 1920 × 1080 px (16:9)**: show the shortest accurate answer in large type and one dominant visual (owner's decision, 29 November 2026; the 4:5 and A4 formats are no longer offered, though older results in those formats still open and export).
   - **Poster**: flat mid-century poster illustration with one soft colour field and a vivid subject and key numbers (the original house style).
   - **Vivid**: the Flat Isometric style below with a saturated palette (rich, never neon). It replaced the Isometric button on 29 November 2026 (owner's choice); older Isometric results still open, and **Generate** redraws them in Vivid.
   - **Isometric** (hidden, kept as Vivid's base): Flat Isometric illustration. Natural muted colours on a white background (people stay grey, the subject and its key numbers in the strongest tone); isometric buildings, vehicles and objects with flat side-view animals, plants and people; cutaways, exploded parts and magnified details; Corporate Memphis people; and Plus Jakarta Sans type. See [Flat Isometric style](docs/visual-communication-research.md#flat-isometric-style).
4. **Generate.** A Vivid capybara fairy walks in from the left and dances while Claude works. As soon as the infographic is ready, she bows, waves her wand and disappears into four-point stars; then the result opens. The dance never has to finish its loop. Use **Stop** to cancel.
5. **Keep working in the project.** Selecting a result in the right panel opens its preview and loads its question. An older 4:5 or A4 result is recomposed for 16:9 when you press **Generate**. When only the style changes, **Generate** redraws the same answer in the other style. Update the question or sources and click **Generate** to request a new result. The browser saves projects, sources, drafts, and version history locally.
6. **Export.** Click one or more results to select them. Pick **PDF**, **PNG**, or **JPEG** beside **Export**. PDF places each selected infographic on its own page. PNG and JPEG retain the original pixel dimensions. If you select multiple images, they are downloaded together in a ZIP.

## How it makes an infographic

1. **One Claude call.** The prompt holds the sources, the question, the poster rules, the selected format and an example of its composition. Claude identifies the complete answer, chooses a main visual that carries every essential fact, then composes it for the target format. A single answer can include both sides of a comparison or every step of a sequence. Places can use a built-in world map with real coastlines.
   The **Poster** style uses the house style taken from the owner's moodboard: flat mid-century poster illustration with one bold, saturated colour field (built as a Material Design colour theme from the 2014 Material palette, chosen for the subject and mood), hard-edged flat shapes, light and shadow as hard geometric shapes, 3 to 5 colours and a fine print grain. The subject guides the palette, the hero object and the typefaces. Large colour fields stay restrained, and the prompt asks Claude to check text against its local background. Before drawing, Claude plans the composition and afterwards checks the picture against a list of real failure modes, a method adapted from [claude-drawing-skill](https://github.com/cloveric/claude-drawing-skill) by cloveric (MIT).
2. **Generation screen.** The capybara animation follows the actual generation lifecycle: entrance, an indefinite dance at the approved 1.2× tempo, then a short bow and star-cloud exit on successful completion. Failure or cancellation removes it immediately. Reduced-motion preferences get a static character and a short reveal. See [Loading animation](docs/capybara-loading-animation.md).
3. **Check the answer.** All necessary facts belong in the graphic or its direct labels. The footer holds the citation. The prompt asks Claude to check completeness, contrast and label placement. The app separately looks up matching numbers in the source text.

The [visual communication guide](docs/visual-communication-research.md) describes the design criteria. [Typography by subject](docs/visual-communication-research.md#typography-by-subject) defines 12 topic-aware headline/text pairs (anchor `TYPOGRAPHY_BY_SUBJECT_V1`), selected for the story and tone rather than a fixed grid. This policy is embedded in the generation prompts. All catalogue families load from Google Fonts. [Text readability and contextual palettes](docs/visual-communication-research.md#text-readability-and-contextual-palettes) defines the contrast, mobile label sizing and palette rules used by those prompts. A published Claude Artifact must be updated from this branch before it uses these rules.

**Safety:** Claude's HTML is treated as untrusted. Only known tags, `ig-*` classes, safe inline styles and `http(s)` links survive. Scripts, event handlers, images and `url()` styles are removed.

## Where it runs

Info to Graphics is a single `index.html` with no build step.

Making and changing infographics, reading images and reading links all need Claude, so they only work when the page runs as an artifact on claude.ai (links also need the Claude desktop app). Opened anywhere else, the page can open the built-in example and its saved projects, reads PDF, Word and text files, and exports.

## Libraries

[pdf.js](https://mozilla.github.io/pdf.js/) and [mammoth.js](https://github.com/mwilliamson/mammoth.js) load from cdnjs only when a PDF or Word file is first added. Fonts come from Google Fonts: Varela Round and Inter for the app, and the poster's selected families. The world map is Natural Earth 1:110m (public domain) from the `world-atlas` package, inlined.
