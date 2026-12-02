import { random } from "remotion";

// Builds a clip-path polygon for a rectangle with a rough, hand-cut edge.
// `drawing` changes the jitter slightly each held drawing so the edge boils
// a little, the way a re-traced line does in hand animation.
export const tornEdge = (
  seed: string,
  drawing: number,
  steps = 14,
  roughness = 1.6,
  boil = 0.35,
) => {
  const pts: string[] = [];
  const j = (k: string) =>
    (random(`${seed}-${k}`) - 0.5) * roughness +
    (random(`${seed}-${k}-${drawing}`) - 0.5) * boil;

  for (let i = 0; i <= steps; i++) pts.push(`${(i / steps) * 100}% ${1.5 + j(`t${i}`)}%`);
  for (let i = 1; i <= 4; i++) pts.push(`${98.6 + j(`r${i}`) * 0.4}% ${(i / 4) * 100}%`);
  for (let i = steps; i >= 0; i--) pts.push(`${(i / steps) * 100}% ${98.5 + j(`b${i}`)}%`);
  for (let i = 3; i >= 1; i--) pts.push(`${1.4 + j(`l${i}`) * 0.4}% ${(i / 4) * 100}%`);

  return `polygon(${pts.join(", ")})`;
};
