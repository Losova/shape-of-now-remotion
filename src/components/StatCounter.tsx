import React from "react";
import { spring, useCurrentFrame, useVideoConfig } from "remotion";
import { heldFrame } from "../lib/timing";
import { MONO } from "../lib/palette";
import type { Palette, Stat } from "../lib/types";

// Counts up to the value. Years are treated differently: a year counting up
// from 0 looks silly, so it ticks in from ten years earlier instead.
export const StatCounter: React.FC<{ stat: Stat; start: number; palette: Palette }> = ({
  stat,
  start,
  palette,
}) => {
  const frame = heldFrame(useCurrentFrame());
  const { fps } = useVideoConfig();
  const t = spring({ frame: frame - start, fps, config: { damping: 20 } });

  const isYear = stat.value > 1000;
  const from = isYear ? stat.value - 10 : 0;
  const shown = Math.round(from + (stat.value - from) * t);

  return (
    <div style={{ opacity: t, transform: `translateY(${(1 - t) * 30}px)`, marginBottom: 22 }}>
      <div style={{ fontSize: 76, fontWeight: 800, color: palette.paper, lineHeight: 1 }}>{shown}</div>
      <div style={{ fontSize: 28, fontFamily: MONO, fontWeight: 500, color: palette.accent, letterSpacing: 2, textTransform: "uppercase" }}>
        {stat.label}
      </div>
    </div>
  );
};
