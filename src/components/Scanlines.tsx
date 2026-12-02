import React from "react";
import { AbsoluteFill } from "remotion";

// Light VHS scanlines. Kept subtle so it sits on top of the cutouts
// instead of fighting them.
export const Scanlines: React.FC = () => (
  <AbsoluteFill
    style={{
      background:
        "repeating-linear-gradient(0deg, rgba(0,0,0,0.07) 0 1px, transparent 1px 4px)",
      mixBlendMode: "multiply",
      pointerEvents: "none",
    }}
  />
);
