// Renders every episode file in data/episodes to out/<name>.mp4
import { readdirSync } from "node:fs";
import { execSync } from "node:child_process";

const files = readdirSync("data/episodes").filter((f) => f.endsWith(".json"));

for (const file of files) {
  const name = file.replace(".json", "");
  console.log(`\nRendering ${name}`);
  execSync(
    `npx remotion render src/index.ts EpisodeCard out/${name}.mp4 --codec=h264 --props=./data/episodes/${file} --overwrite`,
    { stdio: "inherit" },
  );
}
