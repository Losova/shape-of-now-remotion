import React from "react";
import { AbsoluteFill, interpolate, random, useCurrentFrame, useVideoConfig } from "remotion";
import { Scanlines } from "./Scanlines";
import { FONT } from "../lib/palette";

// Wraps every scene: background, the occasional tape tracking kick,
// scanlines on top, and a short fade at the tail.
export const Frame: React.FC<{ bg: string; children: React.ReactNode; fade?: boolean }> = ({
  bg, children, fade = true,
}) => {
  const live = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const kick = random(`kick-${Math.floor(live / 6)}`) > 0.97 ? (random(`kickAmt-${live}`) - 0.5) * 14 : 0;
  const out = fade ? interpolate(live, [durationInFrames - 20, durationInFrames], [1, 0], { extrapolateLeft: "clamp" }) : 1;

  return (
    <AbsoluteFill style={{ background: bg, fontFamily: FONT, opacity: out }}>
      <AbsoluteFill style={{ transform: `translateX(${kick}px)` }}>{children}</AbsoluteFill>
      <Scanlines />
    </AbsoluteFill>
  );
};
