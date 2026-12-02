import React from "react";
import { Composition } from "remotion";
import { EpisodeCard } from "./compositions/EpisodeCard";
import { FPS } from "./lib/timing";
import type { Episode } from "./lib/types";
import ep01 from "../data/episodes/ep01.json";

export const Root: React.FC = () => (
  <Composition
    id="EpisodeCard"
    component={EpisodeCard}
    width={1080}
    height={1920}
    fps={FPS}
    durationInFrames={ep01.seconds * FPS}
    defaultProps={ep01 as Episode}
    // Duration follows whatever JSON gets passed in with --props
    calculateMetadata={({ props }) => ({
      durationInFrames: Math.round((props as Episode).seconds * FPS),
    })}
  />
);
