import React from "react";
import { random } from "remotion";
import { tornEdge } from "../lib/paper";

// Colored construction paper is only dyed on the surface. Where you tear it,
// the pale core shows as a ragged light rim, thicker on some sides than
// others depending on which way it was torn. So each piece is two layers:
// a slightly bigger pale core with its own tear, and the colored face on top.
const CORE = "#F4EEE1";

export const PaperFace: React.FC<{ seed: string; drawing: number; color: string }> = ({ seed, drawing, color }) => {
  // Which way it was torn decides where the rim shows most.
  const rx = (random(`rimx-${seed}`) - 0.5) * 6;
  const ry = (random(`rimy-${seed}`) - 0.5) * 6;

  return (
    <>
      <div
        style={{
          position: "absolute",
          inset: -5,
          transform: `translate(${rx}px, ${ry}px)`,
          background: CORE,
          clipPath: tornEdge(`core-${seed}`, drawing, 18, 2.4, 0.5),
        }}
      />
      <div style={{ position: "absolute", inset: 0, background: color, clipPath: tornEdge(seed, drawing) }} />
    </>
  );
};

// Pieces don't sit equally flat, so the shadow distance and darkness vary a
// little per piece instead of every piece getting the same offset.
export const paperShadow = (seed: string) => {
  const dx = 5 + random(`sdx-${seed}`) * 9;
  const dy = 7 + random(`sdy-${seed}`) * 9;
  const a = 0.22 + random(`sa-${seed}`) * 0.18;
  return `drop-shadow(${dx.toFixed(1)}px ${dy.toFixed(1)}px 0 rgba(0,0,0,${a.toFixed(2)}))`;
};
