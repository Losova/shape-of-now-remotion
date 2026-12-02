# Shape of Now: episode cards in Remotion

Title cards for my short form vertical series, The Shape of Now. Each episode is a JSON file, and one React composition turns it into a 1080 x 1920, 60fps H.264 video.

## What it renders

An 8 second vertical card. Torn paper strips slide in from alternating sides, then the title drops in one word at a time, followed by a hook line and three counting stats. Light VHS scanlines and an occasional tracking kick sit on top.

I wanted it to feel like cutout animation, not motion graphics, so a few choices come from hand animation:

- **Shot on twos.** It renders at 60fps, but `heldFrame()` holds each drawing for 5 frames, so everything steps at 12 drawings a second instead of gliding.
- **Boiling edges.** The strips are clipped with a rough polygon that changes slightly each held drawing, like a line being retraced.
- **Pasted down type.** Each title word has its own drop and tilt instead of one text box moving as a block.

## What drives it

Everything lives in `data/episodes/*.json`:

| Field | Controls |
|---|---|
| `title`, `hook`, `kicker`, `number` | All on screen text |
| `stats` | Label and value pairs. Years tick in from 10 earlier instead of from zero |
| `palette` | Background, paper, accent and cool colors |
| `seconds` | Length. `calculateMetadata` sets the frame count from it |
| `seed` | Feeds Remotion's deterministic `random()`, so strip sizes, tilt and edges are repeatable per episode but differ between episodes |

The stats in the included episodes are sample data for testing layout, not research.

## Exporting to video

Remotion renders each frame in headless Chromium and encodes it with FFmpeg.

```
npm install
npm run studio      # preview and scrub in the browser
npm run render      # ep01.json -> out/ep01.mp4
npm run render:all  # every file in data/episodes -> out/<name>.mp4
```

## Layout

```
src/
  compositions/EpisodeCard.tsx   timeline and layout
  components/                    CutoutSlab, Title, StatCounter, Scanlines
  lib/timing.ts                  fps, holds, on twos helpers
  lib/paper.ts                   torn edge clip path
  lib/types.ts                   episode data shape
data/episodes/                   one JSON per episode
scripts/render-all.mjs           batch render
```

## How it was made

I directed this and built it with Claude as my coding partner. I set the look, the animation rules (on twos, boiling edges, word by word drops) and the data structure, then reviewed the renders frame by frame and revised the layout.
