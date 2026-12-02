import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { Frame } from "../components/Frame";
import { Paper } from "../components/Paper";
import { WordDrop } from "../components/WordDrop";
import { heldFrame } from "../lib/timing";
import { MONO } from "../lib/palette";
import type { Quote as Props } from "../lib/types";

// A quote pasted onto a big paper sheet, word by word, with a slower
// stagger than titles so it reads like someone saying it.
export const QuoteCard: React.FC<Props> = ({ quote, who, when, palette, seed }) => {
  const frame = heldFrame(useCurrentFrame());
  const words = quote.split(" ").length;
  const creditIn = 30 + words * 8 + 10;
  const credit = interpolate(frame, [creditIn, creditIn + 15], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  return (
    <Frame bg={palette.bg}>
      <Paper seed={`q-sheet-${seed}`} x={60} y={520} w={960} h={760} color={palette.paper} tilt={-1}>
        <div style={{ padding: "90px 70px" }}>
          <div style={{ fontSize: 220, lineHeight: 0.6, color: palette.accent, fontWeight: 900, fontFamily: "Georgia, serif" }}>“</div>
          <WordDrop text={quote} start={30} stagger={8} size={124} color={palette.ink} />
        </div>
      </Paper>
      <Paper seed={`q-credit-${seed}`} x={340} y={1220} w={640} h={130} color={palette.accent} from="right" delay={creditIn} tilt={2}>
        <div style={{ padding: "22px 36px", color: palette.paper, opacity: credit }}>
          <div style={{ fontSize: 44, fontWeight: 800 }}>{who}</div>
          <div style={{ fontSize: 26, letterSpacing: 2, fontFamily: MONO }}>{when}</div>
        </div>
      </Paper>
    </Frame>
  );
};
