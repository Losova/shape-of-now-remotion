import React from "react";
import { Series } from "remotion";
import { FPS } from "./lib/timing";
import type { Clip } from "./lib/check";
import { EpisodeCard } from "./compositions/EpisodeCard";
import { LowerThird } from "./compositions/LowerThird";
import { Timeline } from "./compositions/Timeline";
import { SplitCompare } from "./compositions/SplitCompare";
import { QuoteCard } from "./compositions/QuoteCard";
import { GridReveal } from "./compositions/GridReveal";
import { Outro } from "./compositions/Outro";

import ep01 from "../data/episodes/ep01.json";
import lt01 from "../data/lower-thirds/muller-brockmann.json";
import tl01 from "../data/timelines/type-history.json";
import cmp01 from "../data/compares/bauhaus-vs-app-icons.json";
import q01 from "../data/quotes/sullivan.json";
import g01 from "../data/grids/swiss-grid.json";
import out01 from "../data/outros/next-episode.json";

// Every scene type is 1080x1920 at 60fps, and its length comes from the
// `seconds` field of whatever JSON is passed in with --props.
export const scenes = [
  { id: "EpisodeCard", component: EpisodeCard, data: ep01 },
  { id: "LowerThird", component: LowerThird, data: lt01 },
  { id: "Timeline", component: Timeline, data: tl01 },
  { id: "SplitCompare", component: SplitCompare, data: cmp01 },
  { id: "QuoteCard", component: QuoteCard, data: q01 },
  { id: "GridReveal", component: GridReveal, data: g01 },
  { id: "Outro", component: Outro, data: out01 },
] as const;

export const starter: Clip[] = [
  {
    id: "EpisodeCard",
    data: {
      ...ep01,
      title: "Making a paper title",
      hook: "A little drift keeps the edges alive.",
      stats: [
        { label: "Paper strips", value: 4 },
        { label: "Drawings per second", value: 12 },
        { label: "Frames per second", value: 60 },
      ],
      seconds: 6,
    },
  },
  {
    id: "GridReveal",
    data: {
      ...g01,
      heading: "Start with a rhythm",
      caption: "Set the frame. Then break the pattern.",
      seconds: 5,
    },
  },
  {
    id: "Outro",
    data: {
      ...out01,
      next: "THE SHAPE OF NOW",
      nextTitle: "Cut, shift, repeat.",
      cta: "Duat Realm Studio",
      seconds: 4,
    },
  },
];
export const Cut = ({ clips }: { clips: Clip[] }) => (
  <Series>
    {clips.map(({ id, data }, i) => {
      const Scene = scenes.find((s) => s.id === id)!
        .component as React.ComponentType<any>;
      return (
        <Series.Sequence
          key={i}
          durationInFrames={Math.round(data.seconds * FPS)}
        >
          <Scene {...data} />
        </Series.Sequence>
      );
    })}
  </Series>
);
