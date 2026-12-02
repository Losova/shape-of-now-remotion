import React from "react";
import { AbsoluteFill, interpolate, random, useCurrentFrame, useVideoConfig } from "remotion";
import { CutoutSlab } from "../components/CutoutSlab";
import { Title } from "../components/Title";
import { StatCounter } from "../components/StatCounter";
import { Scanlines } from "../components/Scanlines";
import { heldFrame } from "../lib/timing";
import { FONT, MONO } from "../lib/palette";
import type { Episode } from "../lib/types";

// Timeline (in frames at 60fps)
const TITLE_IN = 40;
const HOOK_IN = 100;
const STATS_IN = 150;
const STAT_GAP = 45;

export const EpisodeCard: React.FC<Episode> = (ep) => {
  const live = useCurrentFrame();
  const frame = heldFrame(live);
  const { durationInFrames } = useVideoConfig();
  const { palette } = ep;

  const fadeOut = interpolate(live, [durationInFrames - 20, durationInFrames], [1, 0], {
    extrapolateLeft: "clamp",
  });

  // Tracking wobble: every so often the whole frame kicks sideways for a
  // drawing or two, like a worn tape.
  const kick = random(`kick-${Math.floor(live / 6)}`) > 0.94
    ? (random(`kickAmt-${live}`) - 0.5) * 20
    : 0;

  const hookOpacity = interpolate(frame, [HOOK_IN, HOOK_IN + 25], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const slabColors = [palette.paper, palette.accent, palette.cool, palette.paper];

  return (
    <AbsoluteFill style={{ background: palette.bg, fontFamily: FONT, opacity: fadeOut }}>
      <AbsoluteFill style={{ transform: `translateX(${kick}px)` }}>
        {slabColors.map((color, i) => (
          <CutoutSlab key={i} index={i} seed={ep.seed} color={color} />
        ))}

        <div style={{ position: "absolute", top: 90, left: 70, fontSize: 32, letterSpacing: 6, fontFamily: MONO, fontWeight: 500, color: palette.paper }}>
          {ep.kicker} / EP {String(ep.number).padStart(2, "0")}
        </div>

        <Title text={ep.title} palette={palette} start={TITLE_IN} />

        <div style={{ position: "absolute", top: 1140, left: 70, right: 70, fontSize: 40, color: palette.paper, opacity: hookOpacity }}>
          {ep.hook}
        </div>

        <div style={{ position: "absolute", top: 1260, left: 70 }}>
          {ep.stats.map((s, i) => (
            <StatCounter key={s.label} stat={s} start={STATS_IN + i * STAT_GAP} palette={palette} />
          ))}
        </div>
      </AbsoluteFill>
      <Scanlines />
    </AbsoluteFill>
  );
};
