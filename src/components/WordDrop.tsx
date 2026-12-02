import React from "react";
import { spring, useCurrentFrame, useVideoConfig } from "remotion";
import { heldFrame } from "../lib/timing";

// Text that lands one word at a time, each word with its own small tilt,
// like letters pasted down by hand. Used for titles and quotes.
export const WordDrop: React.FC<{
  text: string;
  start: number;
  size: number;
  color: string;
  shadow?: string;
  gap?: number;
  stagger?: number;
  weight?: number;
}> = ({ text, start, size, color, shadow, gap = 0.25, stagger = 5, weight = 900 }) => {
  const frame = heldFrame(useCurrentFrame());
  const { fps } = useVideoConfig();

  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: `0 ${size * gap}px`, fontSize: size, fontWeight: weight, lineHeight: 1.05, color }}>
      {text.split(" ").map((word, i) => {
        const t = spring({ frame: frame - start - i * stagger, fps, config: { damping: 13 } });
        const tilt = ((i * 37) % 7) - 3;
        return (
          <span
            key={i}
            style={{
              display: "inline-block",
              opacity: t > 0.02 ? 1 : 0,
              transform: `translateY(${(1 - t) * -80}px) rotate(${tilt * (0.4 + (1 - t))}deg)`,
              textShadow: shadow ? `${size * 0.06}px ${size * 0.06}px 0 ${shadow}` : undefined,
            }}
          >
            {word}
          </span>
        );
      })}
    </div>
  );
};
