const test = require("node:test");
const assert = require("node:assert/strict");
const { samples, run } = require("./rules.js");
const expected = {
  "G-141": ["done", "Draft started"],
  "G-142": ["stop", "Not eligible"],
  "G-143": ["review", "Worth a rush?"],
  "G-144": ["review", "Question for the funder drafted"],
  "G-145": ["stop", "Not eligible"],
};
for (const row of run()) {
  const item = samples.find((s) => s.id === row.id);
  test(row.id + ": " + item.in, () => {
    assert.deepEqual([row.result, row.out], expected[row.id]);
    assert.ok(row.why, "every decision gives a reason");
  });
}
test("moving the limit to 45 changes G-141", () => {
  const row = run(45).find((r) => r.id === "G-141");
  assert.deepEqual([row.result, row.out], ["review", "Worth a rush?"]);
});
