export type Palette = { bg: string; paper: string; accent: string; ink: string; cool: string };
export type Stat = { label: string; value: number };

export type Episode = {
  number: number; kicker: string; title: string; hook: string;
  stats: Stat[]; palette: Palette; seconds: number; seed: number;
};

export type LowerThird = { name: string; role: string; years: string; palette: Palette; seconds: number; seed: number };

export type TimelineEvent = { year: number; label: string };
export type Timeline = { heading: string; events: TimelineEvent[]; palette: Palette; seconds: number; seed: number };

export type Side = { era: string; caption: string; shapes: ("circle" | "square" | "triangle" | "rounded" | "bar")[] };
export type Compare = { heading: string; left: Side; right: Side; verdict: string; palette: Palette; seconds: number; seed: number };

export type Quote = { quote: string; who: string; when: string; palette: Palette; seconds: number; seed: number };

export type Grid = { heading: string; columns: number; rows: number; highlight: number[]; caption: string; palette: Palette; seconds: number; seed: number };

export type Outro = { next: string; nextTitle: string; cta: string; palette: Palette; seconds: number; seed: number };
