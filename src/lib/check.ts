export type Clip = { id: string; data: Record<string, any> };
export const folders: Record<string, string> = {
  episodes: "EpisodeCard",
  "lower-thirds": "LowerThird",
  timelines: "Timeline",
  compares: "SplitCompare",
  quotes: "QuoteCard",
  grids: "GridReveal",
  outros: "Outro",
};
export const shapes = ["circle", "square", "triangle", "rounded", "bar"];
const copy: Record<string, Record<string, number>> = {
  EpisodeCard: { title: 49, kicker: 32, hook: 78 },
  LowerThird: { name: 32, role: 32, years: 18 },
  GridReveal: { heading: 39, caption: 75 },
  Timeline: { heading: 56 },
  QuoteCard: { quote: 74, who: 24, when: 24 },
  SplitCompare: { heading: 32, verdict: 58 },
  Outro: { next: 28, nextTitle: 40, cta: 26 },
};
export function validateCut(clips: Clip[]) {
  if (!Array.isArray(clips) || !clips.length || clips.length > 30)
    throw Error("Choose 1 to 30 scenes.");
  let frames = 0;
  clips.forEach((clip, index) => {
    function need(ok: unknown, why: string) {
      if (!ok) throw Error("Scene " + (index + 1) + " · " + why);
    }
    const d = clip?.data,
      id = clip?.id;
    need(
      Object.values(folders).includes(id) && d && typeof d === "object",
      "Unknown scene.",
    );
    const fields = [
      "seconds",
      "seed",
      "palette",
      ...Object.keys(copy[id]),
      ...((
        {
          EpisodeCard: ["number", "stats"],
          Timeline: ["events"],
          GridReveal: ["rows", "columns", "highlight"],
          SplitCompare: ["left", "right"],
        } as Record<string, string[]>
      )[id] || []),
    ];
    need(
      Object.keys(d).every((key) => fields.includes(key)),
      "Unexpected scene field.",
    );
    const int = (v: number, min: number, max: number) =>
      Number.isInteger(v) && v >= min && v <= max;
    const text = (v: string, max: number, label: string) =>
      need(
        typeof v === "string" && v.trim() && v.length <= max,
        label + " needs 1 to " + max + " characters.",
      );
    for (const [key, len] of Object.entries(copy[id])) text(d[key], len, key);
    for (const key of ["paper", "ink", "bg", "accent", "cool"])
      need(
        typeof d.palette?.[key] === "string" &&
          /^#[0-9a-f]{6}$/i.test(d.palette[key]),
        "Check " + key + " color.",
      );
    need(int(d.seed, 0, 999999), "Seed must be 0 to 999999.");
    let min = 3;
    const list = (v: any, n: number, m: number) =>
      Array.isArray(v) && v.length >= n && v.length <= m;
    if (id === "EpisodeCard") {
      need(
        int(d.number, 0, 999) && list(d.stats, 0, 3),
        "Check episode number or stats.",
      );
      d.stats.forEach((s: any) => {
        text(s?.label, 40, "Stat label");
        need(int(s.value, 0, 9999999), "Check stat value.");
      });
      min = 3 + d.stats.length;
    } else if (id === "GridReveal") {
      need(
        int(d.rows, 1, 10) &&
          int(d.columns, 1, 10) &&
          list(d.highlight, 0, 100) &&
          new Set(d.highlight).size === d.highlight.length &&
          d.highlight.every((v: number) => int(v, 0, d.rows * d.columns - 1)),
        "Check grid dimensions and highlighted cells.",
      );
      min = Math.ceil(
        (20 + (d.rows + d.columns + 2) * 4 + d.highlight.length * 8 + 75) / 60,
      );
    } else if (id === "Timeline") {
      need(list(d.events, 2, 8), "Use 2 to 8 dates.");
      d.events.forEach((e: any, i: number) => {
        text(e?.label, 32, "Event");
        need(
          int(e.year, 0, 9999) && (!i || e.year >= d.events[i - 1].year),
          "Put dates in chronological order.",
        );
      });
      min = Math.ceil((d.events.length * 40 + 90) / 60);
    } else if (id === "SplitCompare") {
      for (const s of [d.left, d.right]) {
        text(s?.era, 20, "Era");
        text(s.caption, 50, "Caption");
        need(
          list(s.shapes, 1, 3) &&
            s.shapes.every((v: string) => shapes.includes(v)),
          "Check shapes.",
        );
      }
      min = 5;
    } else if (id === "QuoteCard") {
      min = Math.max(3, Math.ceil((d.quote.split(" ").length * 8 + 110) / 60));
    } else if (id === "Outro") min = 4;
    need(
      Number.isFinite(d.seconds) && d.seconds >= min && d.seconds <= 60,
      "Set duration to " + min + "–60 seconds.",
    );
    frames += Math.round(d.seconds * 60);
  });
  return frames;
}
