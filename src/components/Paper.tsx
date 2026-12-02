import React from "react";
import { random, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { heldFrame, drawingIndex } from "../lib/timing";
import { tornEdge } from "../lib/paper";

type Props = {
  seed: string;
  x: number;
  y: number;
  w: number;
  h: number;
  color: string;
  delay?: number;
  from?: "left" | "right" | "top" | "bottom" | "drop";
  tilt?: number; // degrees; leave out for a random hand-placed tilt
  shadow?: boolean;
  children?: React.ReactNode;
};

// A general piece of cut paper. Every other scene is built out of these.
// It springs in from a side (or drops onto the table), holds on twos,
// and its torn edge boils a little each drawing.
export const Paper: React.FC<Props> = ({
  seed, x, y, w, h, color, delay = 0, from = "drop", tilt, shadow = true, children,
}) => {
  const live = useCurrentFrame();
  const frame = heldFrame(live);
  const { fps } = useVideoConfig();
  const t = spring({ frame: frame - delay, fps, config: { damping: 12, stiffness: 85 } });

  const restTilt = tilt ?? (random(`tilt-${seed}`) - 0.5) * 5;
  let dx = 0, dy = 0, scale = 1;
  if (from === "left") dx = -1400 * (1 - t);
  if (from === "right") dx = 1400 * (1 - t);
  if (from === "top") dy = -2000 * (1 - t);
  if (from === "bottom") dy = 2000 * (1 - t);
  if (from === "drop") scale = 1 + 0.35 * (1 - t);

  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y,
        width: w,
        height: h,
        opacity: from === "drop" ? Math.min(1, t * 3) : 1,
        transform: `translate(${dx}px, ${dy}px) scale(${scale}) rotate(${restTilt + (1 - t) * 6}deg)`,
        filter: shadow ? "drop-shadow(9px 12px 0 rgba(0,0,0,0.35))" : undefined,
      }}
    >
      <div style={{ position: "absolute", inset: 0, background: color, clipPath: tornEdge(seed, drawingIndex(live)) }} />
      <div style={{ position: "relative", width: "100%", height: "100%" }}>{children}</div>
    </div>
  );
};
