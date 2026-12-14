# Shape of Now motion kit

This is the motion graphics kit for The Shape of Now, my short vertical series on design and art history. Every graphic in an episode (title card, name tags, timelines, comparisons, quotes, grid breakdowns, end card) comes out of this repo as a 1080x1920, 60fps MP4, built in Remotion.

The look is torn construction paper on a dark table, with a little worn VHS on top. I come from animation, so I didn't want it moving like a template. Most of the code is me trying to get paper to behave like paper.

![The Shape of Now motion desk](docs/editor.png)

## Edit a sequence

With Node 24 installed, run `npm ci` and `npm run editor`. Open `out/Shape-of-Now.html` in Chrome. The single file includes the preview player, typefaces and software notices. You can move it to another computer and edit offline.

1. Start with the 15 second sample or open [its editable cut](docs/example.json). Add up to 30 scenes. Use Earlier, Later, Duplicate and Remove to shape the sequence.
2. Edit the copy, colors, seconds and paper seed. On a grid, click the cells in the order you want them to appear. Use Last pose to inspect the composition and Rewind to review the entrance.
3. Select Full cut and press play. Safe area is a preview overlay. Check line wraps, color contrast and placement before final output. Long words and wide glyphs can still run outside the paper.
4. Save cut downloads JSON. Save before closing. There is no cloud storage or automatic recovery. Open cut restores the file.
5. Put the saved file in the repository folder and run `npm run cut -- shape-cut.json`. The command checks every scene and renders a silent 1080 × 1920 MP4 at 60 fps to `out/cut.mp4`. Move any previous export first. Rendering needs a local Node installation and may download Chromium on first use. Set CHROME_PATH to use a compatible installed browser.

The editor previews with the same Remotion components as the renderer. The portable editor embeds Latin fonts. Other scripts may use local fallback fonts. Review sample dates, statistics, quotes and rights before publishing. Software licenses and font credits are available inside the editor. See the [Remotion license](https://www.remotion.dev/license) for use of the renderer and player.

## The paper stuff

It renders at 60fps, but everything is held on twos: `heldFrame()` in `src/lib/timing.ts` snaps each frame to a 5 frame hold, so the pieces step 12 times a second like a stop motion or cutout shot, instead of gliding.

Each piece is clipped with a torn polygon (`src/lib/paper.ts`). The jitter re-rolls a tiny bit every held drawing, so the edges boil the way a retraced line does.

Colored paper is only dyed on the surface. When you tear it, the pale core shows along the edge. `PaperFace` fakes that with a slightly bigger off white layer with its own tear underneath the color, nudged per piece so the rim is thicker on one side. Shadows also vary per piece, because nothing you glue down sits perfectly flat.

Titles and quotes land a word at a time with their own small tilt (`WordDrop`), like they were pasted down.

## Scenes

- `EpisodeCard`: opener. Paper strips, title, hook, three counting stats
- `LowerThird`: name and role tag, slapped on from the left
- `Timeline`: a line draws down and pins a tag at each date, spaced by the actual years
- `SplitCompare`: then vs now, two panels of cut shapes and a one line verdict
- `QuoteCard`: quote pasted word by word, then the credit
- `GridReveal`: guides get ruled on, then blocks drop into the modules that matter
- `Outro`: a stack of strips falls in with the next episode title and a follow line

## Making a new graphic

You don't touch the code. Copy a JSON file in the right `data/` folder and change it: text, dates, stats, grid size and which cells fill, shapes per panel, palette, length in seconds, and a `seed`. The seed drives Remotion's `random()`, so the tilt, sizes and tears stay the same every time you re-render but change between graphics.

The dates and names in the sample files are real. The stats on the two episode cards are placeholders I used to test the layout.

Use the guide at y=1600 to check the lower margin for vertical video.

## Rendering

Remotion draws each frame in headless Chromium and FFmpeg encodes it. Fonts (Archivo and IBM Plex Mono) are installed from npm, so renders don't depend on a network fetch.

```
npm ci
npm test                             # types and project checks
npm run editor                       # build the portable editor
npm run cut -- docs/example.json     # render the sample sequence
npm run studio                       # preview and scrub
npm run render:all                   # everything in data/ -> out/<folder>/<name>.mp4
node scripts/render-all.mjs quotes   # one folder only
```

## Where things are

```
src/Root.tsx            registers every scene
src/compositions/       one file per scene
src/components/         Paper, PaperFace, Frame, WordDrop and the smaller pieces
src/lib/                timing, torn edges, palette, types
data/<folder>/          one JSON per graphic
scripts/render-all.mjs  batch render
```

## How it was made

I built this with Claude as my coding partner. I set the look, the scene list, the data structure and the animation rules (on twos, boiling edges, torn rims, word by word type), then reviewed every render frame by frame and sent fixes back until it looked right.

The sequence editor, validation and rendering updates were developed with Codex.
