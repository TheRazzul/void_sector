import assert from "node:assert/strict";
import test from "node:test";
import {
  OWNERSHIP,
  getConnectedSystemIds,
  getSystemById,
  getVisibleSystemDetails,
  mapRows,
  routes,
  systems,
} from "../shared/galaxy-data.js";

test("the galaxy has 30–40 systems with unique IDs and names", () => {
  assert.ok(systems.length >= 30 && systems.length <= 40);
  assert.equal(new Set(systems.map(({ id }) => id)).size, systems.length);
  assert.equal(new Set(systems.map(({ name }) => name)).size, systems.length);
});

test("all routes reference systems and the graph is connected", () => {
  const ids = new Set(systems.map(({ id }) => id));
  for (const [from, to] of routes) {
    assert.ok(ids.has(from), `route starts at unknown system ${from}`);
    assert.ok(ids.has(to), `route ends at unknown system ${to}`);
    assert.notEqual(from, to, "route must not be a self-loop");
  }

  const visited = new Set();
  const pending = [systems[0].id];
  while (pending.length) {
    const current = pending.pop();
    if (visited.has(current)) continue;
    visited.add(current);
    pending.push(...getConnectedSystemIds(current));
  }
  assert.equal(visited.size, systems.length);
});

test("the ASCII map layout includes every system exactly once", () => {
  const layoutIds = mapRows.flat();
  assert.equal(new Set(layoutIds).size, systems.length);
  assert.deepEqual(new Set(layoutIds), new Set(systems.map(({ id }) => id)));
  assert.ok(mapRows.every((row) => row.length === 7));
});

test("the dataset represents every ownership state and a single home system", () => {
  assert.deepEqual(new Set(systems.map(({ owner }) => owner)), new Set(Object.keys(OWNERSHIP)));
  assert.equal(systems.filter(({ home }) => home).length, 1);
});

test("inspection omits undiscovered classification and resources", () => {
  const unknown = systems.find(({ discovered }) => !discovered);
  const details = getVisibleSystemDetails(unknown);
  assert.equal(details.type, "UNKNOWN");
  assert.equal(details.resources, null);
  assert.equal(details.discovered, false);
  assert.equal(getVisibleSystemDetails(null), null);
});

test("system lookup and route neighbors are stable", () => {
  assert.equal(getSystemById("vega-09")?.home, true);
  assert.equal(getSystemById("missing"), null);
  assert.ok(getConnectedSystemIds("vega-09").includes("vega-02"));
});
