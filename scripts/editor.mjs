import { build } from "esbuild";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { createHash } from "node:crypto";
const read = (p) => readFileSync(p, "utf8");
const { outputFiles } = await build({
  entryPoints: ["editor/main.tsx"],
  bundle: true,
  write: false,
  minify: true,
  define: { "process.env.NODE_ENV": '"production"' },
});
const js = outputFiles[0].text.replace(/<\/script/gi, "<\\/script");
const hash = createHash("sha256").update(js).digest("base64");
const fonts = ["archivo", "ibm-plex-mono"]
  .flatMap((name) =>
    (name === "archivo" ? [400, 700, 800, 900] : [400, 500]).map((w) => {
      const file =
        "node_modules/@fontsource/" +
        name +
        "/files/" +
        name +
        "-latin-" +
        w +
        "-normal.woff2";
      return (
        "@font-face{font-family:'" +
        (name === "archivo" ? "Archivo" : "IBM Plex Mono") +
        "';font-weight:" +
        w +
        ";src:url(data:font/woff2;base64," +
        readFileSync(file).toString("base64") +
        ")}"
      );
    }),
  )
  .join("");
const credits = [
  "react/LICENSE",
  "react-dom/LICENSE",
  "scheduler/LICENSE",
  "@fontsource/archivo/LICENSE",
  "@fontsource/ibm-plex-mono/LICENSE",
  "remotion/LICENSE.md",
  "remotion/THIRD_PARTY_LICENSES.md",
  "@remotion/player/LICENSE.md",
]
  .map((f) => f + "\n" + read("node_modules/" + f))
  .join("\n\n")
  .replaceAll("&", "&amp;")
  .replaceAll("<", "&lt;");
mkdirSync("out", { recursive: true });
writeFileSync(
  "out/Shape-of-Now.html",
  `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta http-equiv="Content-Security-Policy" content="default-src 'none'; script-src 'sha256-${hash}'; font-src data:; img-src data: blob:; style-src 'unsafe-inline'; base-uri 'none'; form-action 'none'"><meta name="viewport" content="width=device-width,initial-scale=1"><title>The Shape of Now · Edit</title><style>${fonts}${read("editor/style.css")}</style></head><body><div id="app"></div><dialog id="credits"><form method="dialog"><button>Close</button></form><pre>${credits}</pre></dialog><script>${js}</script></body></html>`,
);
