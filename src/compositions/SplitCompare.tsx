import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { Frame } from "../components/Frame";
import { Paper } from "../components/Paper";
import { WordDrop } from "../components/WordDrop";
import { heldFrame } from "../lib/timing";
import { MONO } from "../lib/palette";
import type { Compare as Props, Side, Palette } from "../lib/types";

// Then vs now. Two paper panels slide in from opposite sides; each holds a
// little arrangement of cut shapes, so the comparison is shown as form, not
// with a picture. A verdict line lands last.
const Shape: React.FC<{ kind: Side["shapes"][number]; color: string; size: number }> = ({ kind, color, size }) => {
  const base: React.CSSProperties = { width: size, height: size, background: color };
  if (kind === "circle") return <div style={{ ...base, borderRadius: "50%" }} />;
  if (kind === "rounded") return <div style={{ ...base, borderRadius: size * 0.24 }} />;
  if (kind === "bar") return <div style={{ ...base, height: size * 0.35 }} />;
  if (kind === "triangle") return <div style={{ ...base, clipPath: "polygon(50% 0, 100% 100%, 0 100%)" }} />;
  return <div style={base} />;
};

const Panel: React.FC<{ side: Side; palette: Palette; tint: string; delay: number; showText: number }> = ({ side, palette, tint, delay, showText }) => (
  <div style={{ display: "flex", flexDirection: "column", height: "100%", padding: 40, boxSizing: "border-box" }}>
    <div style={{ fontSize: 64, fontWeight: 900, color: palette.ink }}>{side.era}</div>
    <div style={{ flex: 1, display: "flex", flexWrap: "wrap", gap: 26, alignContent: "center", justifyContent: "center" }}>
      {side.shapes.map((s, i) => (
        <Shape key={i} kind={s} size={120} color={[tint, palette.ink, palette.accent][i % 3]} />
      ))}
    </div>
    <div style={{ fontSize: 28, fontFamily: MONO, color: palette.ink, opacity: showText }}>{side.caption}</div>
  </div>
);

export const SplitCompare: React.FC<Props> = ({ heading, left, right, verdict, palette, seed }) => {
  const frame = heldFrame(useCurrentFrame());
  const text = interpolate(frame, [50, 65], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  return (
    <Frame bg={palette.bg}>
      <div style={{ position: "absolute", top: 120, left: 70, right: 70, fontSize: 32, letterSpacing: 6, fontFamily: MONO, fontWeight: 500, color: palette.paper }}>
        {heading}
      </div>
      <Paper seed={`cmp-l-${seed}`} x={50} y={240} w={980} h={560} color={palette.paper} from="left" tilt={-1.8}>
        <Panel side={left} palette={palette} tint={palette.cool} delay={0} showText={text} />
      </Paper>
      <Paper seed={`cmp-r-${seed}`} x={50} y={850} w={980} h={560} color={palette.paper} from="right" delay={12} tilt={1.4}>
        <Panel side={right} palette={palette} tint={palette.accent} delay={12} showText={text} />
      </Paper>
      <div style={{ position: "absolute", top: 1460, left: 70, right: 70 }}>
        <WordDrop text={verdict} start={90} size={66} color={palette.paper} shadow={palette.accent} />
      </div>
    </Frame>
  );
};
