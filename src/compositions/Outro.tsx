import React from "react";
import { Frame } from "../components/Frame";
import { Paper } from "../components/Paper";
import { WordDrop } from "../components/WordDrop";
import type { Outro as Props } from "../lib/types";
import { MONO } from "../lib/palette";

// End card. Strips fall in from the top like a stack being dropped, the next
// episode title lands on them, and the call to action comes in last.
export const Outro: React.FC<Props> = ({ next, nextTitle, cta, palette, seed }) => (
  <Frame bg={palette.bg} fade={false}>
    {[palette.cool, palette.accent, palette.paper].map((c, i) => (
      <Paper key={i} seed={`o-${seed}-${i}`} x={60 + i * 30} y={520 + i * 40} w={940 - i * 60} h={560} color={c} from="top" delay={i * 7} />
    ))}
    <div style={{ position: "absolute", top: 640, left: 150, right: 120 }}>
      <div style={{ fontSize: 30, letterSpacing: 6, fontFamily: MONO, fontWeight: 500, color: palette.ink, marginBottom: 24 }}>{next}</div>
      <WordDrop text={nextTitle} start={40} size={96} color={palette.ink} />
    </div>
    <Paper seed={`o-cta-${seed}`} x={180} y={1260} w={720} h={130} color={palette.ink} from="bottom" delay={85} tilt={-2}>
      <div style={{ padding: "34px 0", textAlign: "center", fontSize: 50, fontWeight: 800, color: palette.paper, letterSpacing: 2 }}>{cta}</div>
    </Paper>
  </Frame>
);
