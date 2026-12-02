import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { Frame } from "../components/Frame";
import { Paper } from "../components/Paper";
import { heldFrame } from "../lib/timing";
import { MONO } from "../lib/palette";
import type { LowerThird as Props } from "../lib/types";

// Name tag for whoever we're talking about. Two strips: a big name strip
// and a smaller accent strip for role and years, slapped on from the left.
// Rendered on a dark plate here; in the edit it sits over footage.
export const LowerThird: React.FC<Props> = ({ name, role, years, palette, seed }) => {
  const frame = heldFrame(useCurrentFrame());
  const sub = interpolate(frame, [30, 45], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  return (
    <Frame bg={palette.bg}>
      <Paper seed={`lt-name-${seed}`} x={50} y={1220} w={980} h={150} color={palette.paper} from="left" tilt={-1.5}>
        <div style={{ padding: "34px 44px", fontSize: 64, fontWeight: 900, whiteSpace: "nowrap", color: palette.ink }}>{name}</div>
      </Paper>
      <Paper seed={`lt-role-${seed}`} x={90} y={1400} w={940} h={100} color={palette.accent} from="left" delay={10} tilt={1.2}>
        <div style={{ padding: "28px 40px", fontSize: 28, letterSpacing: 2, fontFamily: MONO, fontWeight: 500, whiteSpace: "nowrap", textTransform: "uppercase", color: palette.paper, opacity: sub }}>
          {role} &nbsp;/&nbsp; {years}
        </div>
      </Paper>
    </Frame>
  );
};
