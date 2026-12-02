import React from "react";
import { Composition, Folder } from "remotion";
import "./fonts";
import { FPS } from "./lib/timing";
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
const scenes = [
  { id: "EpisodeCard", component: EpisodeCard, data: ep01 },
  { id: "LowerThird", component: LowerThird, data: lt01 },
  { id: "Timeline", component: Timeline, data: tl01 },
  { id: "SplitCompare", component: SplitCompare, data: cmp01 },
  { id: "QuoteCard", component: QuoteCard, data: q01 },
  { id: "GridReveal", component: GridReveal, data: g01 },
  { id: "Outro", component: Outro, data: out01 },
] as const;

export const Root: React.FC = () => (
  <Folder name="ShapeOfNow">
    {scenes.map(({ id, component, data }) => (
      <Composition
        key={id}
        id={id}
        component={component as React.FC<any>}
        width={1080}
        height={1920}
        fps={FPS}
        durationInFrames={data.seconds * FPS}
        defaultProps={data as any}
        calculateMetadata={({ props }) => ({
          durationInFrames: Math.round((props as { seconds: number }).seconds * FPS),
        })}
      />
    ))}
  </Folder>
);
