// Renders every JSON under data/ with the scene type its folder maps to.
// Output: out/<folder>/<name>.mp4
import { readdirSync, mkdirSync } from "node:fs";
import { execSync } from "node:child_process";

const sceneFor = {
  "episodes": "EpisodeCard",
  "lower-thirds": "LowerThird",
  "timelines": "Timeline",
  "compares": "SplitCompare",
  "quotes": "QuoteCard",
  "grids": "GridReveal",
  "outros": "Outro",
};

const only = process.argv[2]; // optional: render just one folder

for (const [folder, scene] of Object.entries(sceneFor)) {
  if (only && only !== folder) continue;
  mkdirSync(`out/${folder}`, { recursive: true });
  for (const file of readdirSync(`data/${folder}`).filter((f) => f.endsWith(".json"))) {
    const name = file.replace(".json", "");
    console.log(`\n${scene}: ${name}`);
    execSync(
      `npx remotion render src/index.ts ${scene} out/${folder}/${name}.mp4 --codec=h264 --props=./data/${folder}/${file} --overwrite`,
      { stdio: "inherit" },
    );
  }
}
