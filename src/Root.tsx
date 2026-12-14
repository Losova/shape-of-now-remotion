import React from "react";
import { Composition, Folder } from "remotion";
import { scenes, Cut, starter } from "./Cut";
import { validateCut } from "./lib/check";
import "./fonts";
import { FPS } from "./lib/timing";
export const Root: React.FC = () => (
  <Folder name="ShapeOfNow">
    <Composition
      id="Cut"
      component={Cut}
      width={1080}
      height={1920}
      fps={FPS}
      durationInFrames={900}
      defaultProps={{ clips: starter }}
      calculateMetadata={({ props }) => ({
        durationInFrames: validateCut(props.clips),
      })}
    />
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
          durationInFrames: validateCut([{ id, data: props }]),
        })}
      />
    ))}
  </Folder>
);
