import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { Frame } from "../components/Frame";
import { Paper } from "../components/Paper";
import { heldFrame } from "../lib/timing";
import type { Grid as Props } from "../lib/types";

const X = 90, Y = 380, W = 900, H = 1100;

// For episodes about layout systems. Guide lines rule on one at a time like
// they're being drawn with a straightedge, then chosen modules get paper
// blocks dropped into them to show how the grid gets used.
export const GridReveal: React.FC<Props> = ({ heading, columns, rows, highlight, caption, palette, seed }) => {
  const frame = heldFrame(useCurrentFrame());
  const { fps } = useVideoConfig();
  const cw = W / columns, rh = H / rows;
  const lines = columns + rows + 2;
  const linesDone = 20 + lines * 4;

  const line = (i: number) => interpolate(frame, [20 + i * 4, 32 + i * 4], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const cap = spring({ frame: frame - (linesDone + highlight.length * 8 + 10), fps, config: { damping: 18 } });

  return (
    <Frame bg={palette.bg}>
      <div style={{ position: "absolute", top: 140, left: 90, right: 90, fontSize: 80, fontWeight: 900, color: palette.paper, lineHeight: 1.05 }}>
        {heading}
      </div>
      {Array.from({ length: columns + 1 }).map((_, i) => (
        <div key={`c${i}`} style={{ position: "absolute", left: X + i * cw - 1, top: Y, width: 3, height: H * line(i), background: palette.cool, opacity: 0.8 }} />
      ))}
      {Array.from({ length: rows + 1 }).map((_, i) => (
        <div key={`r${i}`} style={{ position: "absolute", left: X, top: Y + i * rh - 1, height: 3, width: W * line(columns + 1 + i), background: palette.cool, opacity: 0.8 }} />
      ))}
      {highlight.map((cell, i) => {
        const c = cell % columns, r = Math.floor(cell / columns);
        return (
          <Paper key={cell} seed={`g-${seed}-${cell}`} x={X + c * cw + 8} y={Y + r * rh + 8} w={cw - 16} h={rh - 16}
            color={i % 3 === 0 ? palette.accent : i % 3 === 1 ? palette.paper : palette.cool} delay={linesDone + i * 8} shadow={false} />
        );
      })}
      <div style={{ position: "absolute", top: 1560, left: 90, right: 90, fontSize: 40, color: palette.paper, opacity: cap, transform: `translateY(${(1 - cap) * 30}px)` }}>
        {caption}
      </div>
    </Frame>
  );
};
