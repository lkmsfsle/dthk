import { test } from "node:test";
import assert from "node:assert/strict";
import { gradeCloze, gradeMatch, gradeOrder } from "../src/grade-extra.ts";
import { startBomb, bombMove, flip, openEnvelope } from "../src/games.ts";

test("chấm điền ô, nối cặp, sắp xếp", () => {
  assert.equal(gradeCloze([["went"], ["2,5"]], ["Went", "3"], 100), 50);
  assert.equal(gradeMatch({ a: "1", b: "2" }, { a: "1" }, 100), 50);
  assert.equal(gradeOrder(["x", "y"], ["y", "x"], 100), 0);
});
test("bom nổ: quá giờ mất mạng, hết 3 mạng thì dừng", () => {
  let s = startBomb(5, 0);
  s = bombMove(s, true, 30_000);
  assert.equal(s.lives, 2);
  s = bombMove(bombMove(s, false, 30_001), false, 30_002);
  assert.ok(s.over);
});
test("lật thẻ và mở thư", () => {
  let m = { pairOf: ["p", "q", "p", "q"], open: [], done: [], turns: 0 };
  m = flip(flip(m, 0), 0) as typeof m;
  assert.equal(m.turns, 0);
  m = flip(m, 2) as typeof m;
  assert.deepEqual(m.done, [0, 2]);
  assert.deepEqual(openEnvelope(openEnvelope([], 1, 3), 1, 3), [1]);
});
