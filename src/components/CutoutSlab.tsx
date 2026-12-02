import React from "react";
import { random, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { heldFrame, drawingIndex } from "../lib/timing";
import { PaperFace, paperShadow } from "./PaperFace";

type Props = { index: number; seed: number; color: string };

// One strip of construction paper. Slides in from alternating sides with a
// little overshoot, then settles with a slow hand-pushed drift.
export const CutoutSlab: React.FC<Props> = ({ index, seed, color }) => {
  const frame = heldFrame(useCurrentFrame());
  const drawing = drawingIndex(useCurrentFrame());
  const { fps } = useVideoConfig();
  const key = `${seed}-${index}`;

  const enter = spring({
    frame: frame - index * 8,
    fps,
    config: { damping: 11, stiffness: 80, mass: 0.9 },
  });

  const width = 520 + random(`w${key}`) * 460;
  const height = 80 + random(`h${key}`) * 60;
  const restX = 70 + random(`x${key}`) * 280;
  const fromX = index % 2 === 0 ? -1300 : 1300;
  const x = fromX + (restX - fromX) * enter;
  const y = 180 + index * 130;

  // Tilt is set per strip, plus a tiny drift so it never sits perfectly still.
  const tilt = (random(`r${key}`) - 0.5) * 7 + Math.sin(frame / 50 + index) * 0.5;

  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y,
        width,
        height,
        transform: `rotate(${tilt}deg)`,
        filter: paperShadow(key),
      }}
    >
      <PaperFace seed={key} drawing={drawing} color={color} />
    </div>
  );
};
