export type Palette = {
  bg: string;
  paper: string;
  accent: string;
  ink: string;
  cool: string;
};

export type Stat = { label: string; value: number };

export type Episode = {
  number: number;
  kicker: string;
  title: string;
  hook: string;
  stats: Stat[];
  palette: Palette;
  seconds: number;
  seed: number;
};
