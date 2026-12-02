# Shape of Now: motion graphics kit

The motion graphics package for my short form vertical series, The Shape of Now, about design and art history. Built in Remotion (React). Every scene is a component, every use of it is a JSON file, and everything renders to 1080 x 1920, 60fps H.264.

## Scenes

| Scene | What it does | Data folder |
|---|---|---|
| `EpisodeCard` | Opening title card: paper strips, word by word title, hook, counting stats | `data/episodes` |
| `LowerThird` | Name tag strips that slap on from the left, for whoever the episode is about | `data/lower-thirds` |
| `Timeline` | A line draws down the frame and pins a paper tag on at each date. Spacing follows the real years | `data/timelines` |
| `SplitCompare` | Then vs now. Two panels of cut shapes slide in from opposite sides, then a verdict lands | `data/compares` |
| `QuoteCard` | A quote pasted down one word at a time, then the credit tag | `data/quotes` |
| `GridReveal` | Grid guides rule on one by one, then paper blocks drop into chosen modules | `data/grids` |
| `Outro` | A stack of strips falls in, the next episode title lands, then the call to action | `data/outros` |

## Making it feel cut out, not slick

The look comes from hand animation rules, written as code:

- **On twos.** It renders at 60fps, but `heldFrame()` in `src/lib/timing.ts` holds each drawing for 5 frames, so everything steps at 12 drawings a second instead of gliding.
- **Boiling edges.** Every piece of paper is clipped with a torn polygon (`src/lib/paper.ts`) that shifts slightly each held drawing, like a line being retraced.
- **Pasted type.** `WordDrop` lands titles and quotes one word at a time, each with its own tilt.
- **Worn tape.** Light scanlines and a random tracking kick sit over every scene (`Frame`).

## What drives the output

JSON only. Text, dates, stats, grid size and which modules fill, the shapes in each comparison panel, a five color palette, the length in seconds (turned into a frame count by `calculateMetadata`), and a `seed`. The seed feeds Remotion's deterministic `random()`, so tilt, strip sizes and torn edges repeat exactly on re-render but differ between uses.

To make a new graphic, copy a JSON file in the right folder and edit it. No code changes.

Facts in the included files are real (Bauhaus 1919, Futura 1927, Helvetica 1957, Macintosh 1984, Roboto 2014, Sullivan 1896, Müller-Brockmann 1914 to 1996). The stats on the two episode cards are placeholders for layout testing.

## Rendering

Remotion renders each frame in headless Chromium and encodes it with FFmpeg.

```
npm install
npm run studio                  # preview every scene and scrub the timeline
npm run render:all              # every JSON in data/ -> out/<folder>/<name>.mp4
node scripts/render-all.mjs quotes   # just one folder
```

## Layout

```
src/
  Root.tsx                 registers every scene
  compositions/            one file per scene type
  components/              Paper, Frame, WordDrop, CutoutSlab, Title, StatCounter, Scanlines
  lib/                     timing (on twos), paper (torn edges), palette, types
data/<scene folder>/       one JSON per graphic
scripts/render-all.mjs     batch render, folder maps to scene
```

## How it was made

I directed this and built it with Claude as my coding partner. I set the look, the animation rules (on twos, boiling edges, word by word drops), the scene list and the data structure, then reviewed every render frame by frame and sent back layout fixes.
