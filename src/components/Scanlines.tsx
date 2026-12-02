import React from "react";
import { AbsoluteFill } from "remotion";

// Light VHS scanlines. Kept subtle so it sits on top of the cutouts
// instead of fighting them.
export const Scanlines: React.FC = () => (
  <AbsoluteFill
    style={{
      background:
        "repeating-linear-gradient(0deg, rgba(0,0,0,0.14) 0 2px, transparent 2px 5px)",
      mixBlendMode: "multiply",
      pointerEvents: "none",
    }}
  />
);
