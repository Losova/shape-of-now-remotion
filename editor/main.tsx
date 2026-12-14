import React, { useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import { Player, type PlayerRef } from "@remotion/player";
import { Cut, scenes, starter } from "../src/Cut";
import { validateCut, shapes, type Clip } from "../src/lib/check";
const names: Record<string, string> = {
  EpisodeCard: "Opener",
  LowerThird: "Name strip",
  Timeline: "Timeline",
  SplitCompare: "Comparison",
  QuoteCard: "Quote",
  GridReveal: "Grid",
  Outro: "End card",
};
const label = (c: Clip) =>
  [
    c.data.title,
    c.data.heading,
    c.data.quote,
    c.data.name,
    c.data.nextTitle,
  ].find((v) => typeof v === "string" && v) || names[c.id];
const frames = (c: Clip) => Math.round(60 * c.data.seconds);
const stamp = (n: number) =>
  [Math.floor(n / 3600), Math.floor(n / 60) % 60, n % 60]
    .map((x) => String(x).padStart(2, "0"))
    .join(":");
function save(data: unknown, file: string) {
  const link = document.createElement("a");
  link.href = URL.createObjectURL(
    new Blob([JSON.stringify(data, null, 2)], { type: "application/json" }),
  );
  link.download = file + ".json";
  link.click();
  setTimeout(() => URL.revokeObjectURL(link.href), 30000);
}
function Editor() {
  const [clips, set] = useState(starter),
    [index, select] = useState(0),
    [guides, show] = useState(false),
    [error, report] = useState(""),
    [all, mode] = useState(false);
  const player = useRef<PlayerRef>(null),
    file = useRef<HTMLInputElement>(null),
    help = useRef<HTMLDialogElement>(null);
  const past = useRef<{ clips: Clip[]; index: number }[]>([]);
  const current = clips[index],
    d = current.data;
  let warning = "";
  try {
    validateCut(clips);
  } catch (e) {
    warning = (e as Error).message;
  }
  const total = clips.reduce((a, c) => a + frames(c), 0);
  const choose = (i: number) => {
    player.current?.pause();
    select(i);
    mode(false);
    report("");
  };
  function change(list: Clip[], i = index) {
    past.current.push({ clips, index });
    if (past.current.length > 75) past.current.shift();
    if (i !== index || list.length !== clips.length || all) choose(i);
    set(list);
    report("");
  }
  function update(patch: Record<string, any>) {
    change(
      clips.map((c, i) =>
        i === index ? { ...c, data: { ...d, ...patch } } : c,
      ),
    );
  }
  function move(delta: number) {
    const list = [...clips];
    list.splice(index, 1);
    list.splice(index + delta, 0, current);
    change(list, index + delta);
  }
  async function open(f?: File) {
    if (!f) return;
    try {
      if (f.size > 250000) throw Error("Open a cut under 250 KB.");
      const next = JSON.parse(await f.text()).clips;
      validateCut(next);
      change(next, 0);
      choose(0);
    } catch (e) {
      report("Could not open cut. " + (e as Error).message);
    }
  }
  const template = scenes.find((s) => s.id === current.id)!.data;
  function field(k: string, obj = d, apply = update) {
    const numeric = typeof obj[k] === "number";
    return (
      <label key={k}>
        {k.replace(/([A-Z])/g, " $1")}
        <input
          type={numeric ? "number" : "text"}
          value={obj[k]}
          onChange={(e) => {
            const v = numeric ? Number(e.target.value) : e.target.value;
            if (k === "columns" || k === "rows") {
              const n = Math.min(10, Math.max(1, Math.round(+v)));
              apply({
                [k]: n,
                highlight: d.highlight.filter(
                  (x: number) =>
                    x < n * d[k === "columns" ? "rows" : "columns"],
                ),
              });
            } else apply({ [k]: v });
          }}
        />
      </label>
    );
  }
  const visible = all ? clips : [current];
  const length = all ? total : frames(current);
  return (
    <>
      <header>
        <b>
          <i />
          The Shape of Now
        </b>
        <small>Motion desk</small>
        <div />
        <button
          disabled={!past.current.length}
          onClick={() => {
            const prev = past.current.pop()!;
            set(prev.clips);
            choose(prev.index);
          }}
        >
          ↶ Undo
        </button>
        <button onClick={() => help.current?.showModal()}>Render help</button>
        <input
          hidden
          type="file"
          accept=".json"
          ref={file}
          onChange={(e) => {
            open(e.target.files?.[0]);
            e.target.value = "";
          }}
        />
        <button onClick={() => file.current?.click()}>Open cut</button>
        <button
          className="hot"
          disabled={!!warning}
          onClick={() => save({ clips }, "shape-cut")}
        >
          Save cut ↓
        </button>
      </header>
      <main>
        <aside>
          <h2>
            Sequence <small>{stamp(total)}</small>
          </h2>
          {clips.map((clip, i) => (
            <button
              key={i}
              className="clip"
              aria-pressed={index === i && !all}
              onClick={() => choose(i)}
            >
              <strong
                style={{
                  background: clip.data.palette.paper,
                  color: clip.data.palette.ink,
                  borderBottom: "7px solid " + clip.data.palette.accent,
                }}
              >
                {String(i + 1).padStart(2, "0")}
              </strong>
              <span>
                <small>
                  {names[clip.id]} · {clip.data.seconds}s
                </small>
                {label(clip)}
              </span>
            </button>
          ))}
          <select
            aria-label="Add scene"
            value=""
            disabled={clips.length === 30}
            onChange={(e) => {
              const { id, data } = scenes[+e.target.value];
              change(
                [
                  ...clips,
                  { id, data: id === "EpisodeCard" ? starter[0].data : data },
                ],
                clips.length,
              );
            }}
          >
            <option disabled value="">
              ＋ Add scene
            </option>
            {scenes.map((s, i) => (
              <option key={i} value={i}>
                {names[s.id]}
              </option>
            ))}
          </select>
          <div className="row">
            <button disabled={!index} onClick={() => move(-1)}>
              ↑ Earlier
            </button>
            <button
              disabled={index === clips.length - 1}
              onClick={() => move(1)}
            >
              ↓ Later
            </button>
          </div>
          <div className="row">
            <button
              disabled={clips.length === 30}
              onClick={() => {
                let list = [...clips];
                list.splice(index, 0, current);
                change(list, index + 1);
              }}
            >
              Duplicate
            </button>
            <button
              disabled={clips.length === 1}
              onClick={() =>
                change(
                  clips.filter((_, i) => i !== index),
                  Math.max(0, index - 1),
                )
              }
            >
              Remove
            </button>
          </div>
          <p>Save your cut before closing. All edits stay on this device.</p>
          <button
            onClick={() =>
              (
                document.querySelector("#credits") as HTMLDialogElement
              ).showModal()
            }
          >
            Software & font credits
          </button>
        </aside>
        <section>
          <nav>
            <button aria-pressed={!all} onClick={() => choose(index)}>
              Scene
            </button>
            <button aria-pressed={all} onClick={() => mode(true)}>
              Full cut
            </button>
            <button aria-pressed={guides} onClick={() => show(!guides)}>
              Safe area
            </button>
          </nav>
          <div className="monitor">
            <div className="screen">
              {warning ? (
                <p role="alert">{warning}</p>
              ) : (
                <>
                  <Player
                    numberOfSharedAudioTags={0}
                    initiallyMuted
                    key={all ? "full" : index + "-" + current.id + "-" + length}
                    ref={player}
                    component={Cut}
                    inputProps={{ clips: visible }}
                    durationInFrames={length}
                    compositionWidth={1080}
                    compositionHeight={1920}
                    fps={60}
                    initialFrame={all ? 0 : Math.max(0, length - 52)}
                    controls
                    loop
                    showVolumeControls={false}
                    style={{ width: "100%", height: "100%" }}
                  />
                  {guides && <div className="guide" />}
                </>
              )}
            </div>
          </div>
          <footer>
            <small>1080 × 1920 / 60 fps</small>
            <button onClick={() => player.current?.seekTo(0)}>Rewind</button>
            <button
              onClick={() => player.current?.seekTo(Math.max(0, length - 52))}
            >
              Last pose
            </button>
          </footer>
        </section>
        <aside>
          <h2>
            {names[current.id]}{" "}
            <small>
              {index + 1} / {clips.length}
            </small>
          </h2>
          <label>
            Duration · seconds
            <input
              type="number"
              min="1"
              max="60"
              step=".5"
              value={d.seconds}
              onChange={(e) =>
                update({ seconds: Math.min(60, Math.max(1, +e.target.value)) })
              }
            />
          </label>
          {Object.keys(template)
            .filter(
              (k) =>
                !["seconds", "seed"].includes(k) && typeof d[k] !== "object",
            )
            .map((k) => field(k))}
          {["stats", "events"]
            .filter((k) => k in template)
            .map((k) => (
              <div key={k}>
                <h3>{k}</h3>
                {d[k].map((v: any, i: number) => (
                  <div key={i} className="pair">
                    {(k === "stats"
                      ? ["label", "value"]
                      : ["label", "year"]
                    ).map((key) =>
                      field(key, v, (patch) =>
                        update({
                          [k]: d[k].map((o: any, j: number) =>
                            i === j ? { ...o, ...patch } : o,
                          ),
                        }),
                      ),
                    )}
                    <button
                      aria-label={"Remove row " + (i + 1)}
                      disabled={k === "events" && d[k].length <= 2}
                      onClick={() =>
                        update({
                          [k]: d[k].filter((_: any, j: number) => i !== j),
                        })
                      }
                    >
                      ×
                    </button>
                  </div>
                ))}
                <button
                  disabled={d[k].length >= (k === "stats" ? 3 : 8)}
                  onClick={() =>
                    update({
                      [k]: [
                        ...d[k],
                        k === "stats"
                          ? { label: "Count", value: 1 }
                          : { label: "Event", year: d[k].at(-1).year },
                      ],
                    })
                  }
                >
                  ＋ Add row
                </button>
              </div>
            ))}
          {current.id === "GridReveal" && (
            <div
              className="grid"
              style={{ gridTemplateColumns: "repeat(" + d.columns + ",1fr)" }}
            >
              {Array.from({ length: d.columns * d.rows }, (_, i) => (
                <button
                  aria-label={"Cell " + (i + 1)}
                  key={i}
                  aria-pressed={d.highlight.includes(i)}
                  onClick={() =>
                    update({
                      highlight: d.highlight.includes(i)
                        ? d.highlight.filter((x: number) => x !== i)
                        : [...d.highlight, i],
                    })
                  }
                />
              ))}
            </div>
          )}
          {current.id === "SplitCompare" &&
            ["left", "right"].map((side) => (
              <div key={side}>
                <h3>{side === "left" ? "Top panel" : "Bottom panel"}</h3>
                {["era", "caption"].map((key) =>
                  field(key, d[side], (p) =>
                    update({ [side]: { ...d[side], ...p } }),
                  ),
                )}
                <div className="row">
                  {d[side].shapes.map((s: string, i: number) => (
                    <select
                      aria-label={"Shape " + (i + 1)}
                      key={i}
                      value={s}
                      onChange={(e) =>
                        update({
                          [side]: {
                            ...d[side],
                            shapes: d[side].shapes.map(
                              (x: string, j: number) =>
                                i === j ? e.target.value : x,
                            ),
                          },
                        })
                      }
                    >
                      {shapes.map((x) => (
                        <option key={x}>{x}</option>
                      ))}
                    </select>
                  ))}
                </div>
              </div>
            ))}
          <h3>Paper & ink</h3>
          <div className="row">
            {["bg", "paper", "accent", "cool", "ink"].map((k) => (
              <input
                key={k}
                title={k}
                type="color"
                value={d.palette[k]}
                onChange={(e) =>
                  update({ palette: { ...d.palette, [k]: e.target.value } })
                }
              />
            ))}
          </div>
          <button
            onClick={() =>
              change(
                clips.map((c) => ({
                  ...c,
                  data: { ...c.data, palette: d.palette },
                })),
              )
            }
          >
            Use palette across cut
          </button>
          {field("seed")}
          <button
            onClick={() => update({ seed: Math.floor(Math.random() * 999999) })}
          >
            Recut paper
          </button>
        </aside>
      </main>
      {error && (
        <button className="error" onClick={() => report("")}>
          {error} ×
        </button>
      )}
      <dialog ref={help}>
        <button onClick={() => help.current?.close()}>Close</button>
        <h2>Finish the cut</h2>
        <p>
          Use Full cut to preview. Check the type at Last pose. Safe area guides
          stay out of the movie.
        </p>
        <p>
          Save cut downloads the editable JSON. Move it into your Shape of Now
          project. From the project folder with Node 24 installed, run
        </p>
        <pre>npm ci{"\n"}npm run cut -- shape-cut.json</pre>
        <p>
          The renderer writes a silent vertical MP4 to out/cut.mp4, replacing
          the previous render. Review sample copy and permissions before
          publishing.
        </p>
      </dialog>
    </>
  );
}
createRoot(document.getElementById("app")!).render(<Editor />);
