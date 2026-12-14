import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { Frame } from "../components/Frame";
import { Paper } from "../components/Paper";
import { heldFrame } from "../lib/timing";
import { MONO } from "../lib/palette";
import type { Timeline as Props } from "../lib/types";

const TOP = 420;
const BOTTOM = 1600;
const PER_EVENT = 40;
const MIN_GAP = 140; // smallest space between two tags, in px // frames between each date landing

// Vertical timeline. A string line draws down the frame, and each date is a
// paper tag that gets pinned on as the line reaches it. Spacing follows the
// actual years, so long gaps in history look long (with a minimum gap so
// close dates stay readable).
export const Timeline: React.FC<Props> = ({ heading, events, palette, seed }) => {
  const frame = heldFrame(useCurrentFrame());
  const first = events[0].year;
  const last = events[events.length - 1].year;
  const raw = events.map((e) => TOP + ((e.year - first) / Math.max(1, last - first)) * (BOTTOM - TOP - 140));
  // Keep tags from stacking on top of each other when dates are close.
  const ys = raw.reduce<number[]>((acc, y, i) => [...acc, i === 0 ? y : Math.min(BOTTOM-140-(events.length-1-i)*MIN_GAP,Math.max(y, acc[i - 1] + MIN_GAP))], []);
  const yFor = (i: number) => ys[i];

  const lineEnd = interpolate(frame, [20, 20 + events.length * PER_EVENT], [TOP, BOTTOM - 100], {
    extrapolateLeft: "clamp", extrapolateRight: "clamp",
  });

  return (
    <Frame bg={palette.bg}>
      <div style={{ position: "absolute", top: 130, left: 70, right: 70, fontSize: 84, fontWeight: 900, color: palette.paper, lineHeight: 1.05 }}>
        {heading}
      </div>
      <div style={{ position: "absolute", left: 200, top: TOP, width: 8, height: lineEnd - TOP, background: palette.accent }} />
      {events.map((ev, i) => {
        const y = yFor(i);
        const landed = lineEnd >= y;
        return (
          <React.Fragment key={i}>
            <div style={{
              position: "absolute", left: 186, top: y + 36, width: 36, height: 36, borderRadius: 18,
              background: landed ? palette.paper : "transparent", border: `6px solid ${palette.accent}`,
            }} />
            {landed && (
              <Paper seed={`tl-${seed}-${i}`} x={270} y={y} w={720} h={112} color={i % 2 ? palette.cool : palette.paper}
                from="right" delay={20 + i * PER_EVENT}>
                <div style={{ display: "flex", alignItems: "baseline", gap: 28, padding: "24px 36px" }}>
                  <span style={{ fontSize: 58, fontWeight: 900, color: palette.ink }}>{ev.year}</span>
                  <span style={{ fontSize: Math.min(30,720/ev.label.length), fontFamily: MONO, color: palette.ink }}>{ev.label}</span>
                </div>
              </Paper>
            )}
          </React.Fragment>
        );
      })}
    </Frame>
  );
};
