import React from "react";
import { spring, useCurrentFrame, useVideoConfig } from "remotion";
import { heldFrame } from "../lib/timing";
import type { Palette } from "../lib/types";

// Words drop in one at a time, each with its own small tilt, like letters
// pasted down by hand instead of a single text box sliding in.
export const Title: React.FC<{ text: string; palette: Palette; start: number }> = ({
  text,
  palette,
  start,
}) => {
  const frame = heldFrame(useCurrentFrame());
  const { fps } = useVideoConfig();
  const words = text.split(" ");

  return (
    <div
      style={{
        position: "absolute",
        top: 760,
        left: 70,
        right: 70,
        display: "flex",
        flexWrap: "wrap",
        gap: "0 28px",
        fontSize: 104,
        fontWeight: 900,
        lineHeight: 1.04,
        color: palette.paper,
      }}
    >
      {words.map((word, i) => {
        const t = spring({ frame: frame - start - i * 5, fps, config: { damping: 13 } });
        const tilt = ((i * 37) % 7) - 3; // fixed per word, no two the same
        return (
          <span
            key={i}
            style={{
              display: "inline-block",
              opacity: t > 0.02 ? 1 : 0,
              transform: `translateY(${(1 - t) * -90}px) rotate(${tilt * (0.4 + (1 - t))}deg)`,
              textShadow: `7px 7px 0 ${palette.accent}`,
            }}
          >
            {word}
          </span>
        );
      })}
    </div>
  );
};
