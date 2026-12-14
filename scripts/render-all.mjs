import {
  readFileSync,
  readdirSync,
  mkdirSync,
  statSync,
  writeFileSync,
  rmSync,
  mkdtempSync,
} from "node:fs";
import { spawnSync } from "node:child_process";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { folders, validateCut } from "../src/lib/check.ts";
const [only, file] = process.argv.slice(2);
function read(path) {
  if (!statSync(path).isFile() || statSync(path).size > 250000)
    throw Error("Expected JSON under 250 KB");
  return JSON.parse(readFileSync(path, "utf8"));
}
const jobs = [];
if (only === "cut") {
  const { clips } = read(file);
  validateCut(clips);
  jobs.push(["Cut", "out/cut.mp4", { clips }]);
} else {
  for (const [dir, id] of Object.entries(folders)) {
    if (only && only !== dir) continue;
    for (const name of readdirSync("data/" + dir)
      .sort()
      .filter((n) => n.endsWith(".json"))) {
      const data = read(join("data", dir, name));
      validateCut([{ id, data }]);
      jobs.push([id, join("out", dir, name.slice(0, -5) + ".mp4"), data]);
    }
  }
}
if (!jobs.length) throw Error("No scenes found. Check your folder name.");
if (process.env.CHECK_ONLY === "1") {
  console.log(jobs.length + " valid jobs");
  process.exit(0);
}
const temp = mkdtempSync(join(tmpdir(), "shape-"));
try {
  for (const [id, output, props] of jobs) {
    const path = join(temp, "props.json");
    writeFileSync(path, JSON.stringify(props));
    mkdirSync(join(output, ".."), { recursive: true });
    const args = [
      "node_modules/@remotion/cli/remotion-cli.js",
      "render",
      "src/index.ts",
      id,
      output,
      "--codec=h264",
      "--props=" + path,
      "--overwrite",
      "--muted",
      "--concurrency=3",
    ];
    if (process.env.CHROME_PATH)
      args.push("--browser-executable=" + process.env.CHROME_PATH);
    const run = spawnSync(process.execPath, args, { stdio: "inherit" });
    if (run.status !== 0)
      throw run.error || Error("Could not render " + output);
  }
} finally {
  rmSync(temp, { recursive: true, force: true });
}
