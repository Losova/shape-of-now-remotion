import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import { validateCut, folders } from "../src/lib/check.ts";
const load = (path) => JSON.parse(readFileSync(path, "utf8"));
const { clips } = load("docs/example.json");
test("the sample cut runs exactly 15 seconds", () => {
  assert.equal(validateCut(clips), 900);
  assert.equal(
    validateCut([{ ...clips[0], data: { ...clips[0].data, seconds: 6.25 } }]),
    375,
  );
});
test("the full library passes the same checks as imported projects", () => {
  for (const [folder, id] of Object.entries(folders)) {
    for (const f of readdirSync("data/" + folder).filter((n) =>
      n.endsWith(".json"),
    )) {
      const data = load("data/" + folder + "/" + f);
      assert.equal(validateCut([{ id, data }]), data.seconds * 60);
    }
  }
});
test("reject oversized, malformed and incomplete projects", () => {
  for (const invalid of [
    [],
    Array(31).fill(clips[0]),
    [{ id: "Other", data: {} }],
  ])
    assert.throws(() => validateCut(invalid));
  for (const patch of [
    { title: "" },
    { seconds: 2 },
    { seed: -3 },
    { palette: { bg: "red" } },
    { stats: [null] },
    { name: {} },
  ]) {
    assert.throws(() =>
      validateCut([{ ...clips[0], data: { ...clips[0].data, ...patch } }]),
    );
  }
});
test("grid cells must fit and cannot repeat", () => {
  for (const highlight of [[-1], [24], [2, 2]])
    assert.throws(() =>
      validateCut([{ ...clips[1], data: { ...clips[1].data, highlight } }]),
    );
});
test("timeline accepts clustered dates but requires chronological order", () => {
  const data = load("data/timelines/type-history.json");
  data.events = [1900, 1999, 1999, 2000, 2001, 2002, 2003, 2004].map(
    (year) => ({ year, label: "Event" }),
  );
  assert.equal(validateCut([{ id: "Timeline", data }]), 420);
  data.events.reverse();
  assert.throws(() => validateCut([{ id: "Timeline", data }]));
});
