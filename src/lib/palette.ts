import type { Palette } from "./types";

// House palette for the series. Any JSON can override it with its own.
export const HOUSE: Palette = {
  bg: "#14110F",
  paper: "#EADFC8",
  accent: "#E4572E",
  ink: "#1B1B1B",
  cool: "#2E86AB",
};

export const FONT = "Archivo, Helvetica, Arial, sans-serif";
export const MONO = "'IBM Plex Mono', Menlo, monospace";

// Reels, TikTok and Shorts cover roughly the bottom 320px with captions and
// buttons, so nothing important goes below this line.
export const SAFE_BOTTOM = 1600;
