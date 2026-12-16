import test from "node:test";
import assert from "node:assert/strict";
import { worlds, entries, education, projects } from "../src/data/profile.ts";
import { spot, walkable, validWorlds } from "../src/game/state.ts";
test("all seven worlds have interactive content", () => {
  assert.equal(worlds.length, 7);
  worlds.forEach((_, i) => assert.ok(entries(i).length));
  assert.equal(projects.length, 9);
  assert.equal(education.length, 4);
});
test("progress validation discards invalid worlds and duplicate discoveries", () =>
  assert.deepEqual(validWorlds([1, 1, -1, 8, 2, "3"]), [1, 2]));
test("exhibits block movement but have reachable approach positions", () => {
  for (let w = 0; w < 7; w++) {
    const points = entries(w).map((_, i, a) => spot(i, a.length, w));
    for (const [x, z] of points) {
      assert.equal(walkable(x, z, points), false);
      assert.equal(walkable(x, z + 1.4, points), true);
    }
  }
  assert.equal(walkable(15, 0, []), false);
});

test("world entry stays outside all exhibit colliders", () => {
  worlds.forEach((_, w) => {
    const points = entries(w).map((_, i, a) => spot(i, a.length, w));
    assert.equal(walkable(0, 9.5, points), true);
  });
});
