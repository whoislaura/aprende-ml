import { test } from "node:test";
import assert from "node:assert/strict";
import { train, generate } from "../src/kmeans.ts";
test("tres medias y asignaciones reproducibles", () => {
  for (let n = 0; n < 50; n++) {
    const data = generate(),
      frames = train(data);
    assert.deepEqual(train(data), frames);
    const { centers, labels } = frames.at(-1);
    assert.equal(new Set(labels).size, 3);
    data.forEach(([x, y], i) => {
      const d = centers.map(([a, b]) => Math.hypot(x - a, y - b));
      assert.equal(d[labels[i]], Math.min(...d));
    });
    centers.forEach((c, k) =>
      c.forEach((x, j) => {
        const group = data.filter((_, i) => labels[i] === k);
        assert.equal(x, group.reduce((s, p) => s + p[j], 0) / group.length);
      }),
    );
  }
});
