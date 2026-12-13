import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";
import { seeded } from "../src/random.ts";
import { shuffleExam, shuffleOptions } from "../src/shuffle.ts";
import { grade } from "../src/grade.ts";
import { attemptDeadline } from "../src/deadline.ts";
import { obfuscate } from "../src/obfuscate.ts";
import { can } from "../src/permission.ts";

test("đảo đề ổn định theo seed, không mất câu, giữ phần và nhóm", async () => {
  const items = [{ id: "a", part: 1 }, { id: "b", part: 1, group: "x" }, { id: "c", part: 1, group: "x" },
    { id: "d", part: 1 }, { id: "e", part: 2 }];
  const r1 = shuffleExam(items, await seeded("s:101")).map((i) => i.id);
  const r2 = shuffleExam(items, await seeded("s:101")).map((i) => i.id);
  assert.deepEqual(r1, r2);
  assert.deepEqual([...r1].sort(), ["a", "b", "c", "d", "e"]);
  assert.equal(r1.indexOf("c"), r1.indexOf("b") + 1);
  assert.equal(r1[4], "e");
});

test("phương án ghim đứng yên", async () => {
  const o = [{ id: 1 }, { id: 2 }, { id: 3 }, { id: 4, pinned: true }];
  for (let s = 0; s < 50; s++) assert.equal(shuffleOptions(o, await seeded(String(s)))[3].id, 4);
});

test("chấm điểm", () => {
  const tf = { type: "tf4" as const, key: { a: true, b: false, c: true, d: false } };
  assert.equal(grade(tf, { a: true }, 100), 10);
  assert.equal(grade(tf, { a: true, b: false }, 100), 25);
  assert.equal(grade(tf, { a: true, b: false, c: true }, 100), 50);
  assert.equal(grade(tf, tf.key, 100), 100);
  assert.equal(grade({ type: "short", key: { accept: ["2.5"] } }, " 2,50 ", 50), 50);
  assert.equal(grade({ type: "mcq", key: "o1" }, undefined, 25), 0);
  assert.equal(grade({ type: "essay" }, "bài văn", 400), null);
});

test("hạn nộp và gia hạn", () => {
  const a = { closeAt: 10_000_000, durationMin: 45, maxAttempts: 1 };
  assert.equal(attemptDeadline(0, a), 2_700_000);
  assert.equal(attemptDeadline(9_000_000, a), 10_000_000);
  assert.equal(attemptDeadline(9_000_000, a, { closeAt: 20_000_000, extraMin: 5 }), 12_000_000);
});

test("phân quyền", () => {
  const t = { id: "t1", role: "teacher" as const, subjects: ["van"] };
  assert.ok(can(t, "question.create", { subjectId: "van" }));
  assert.ok(!can(t, "question.create", { subjectId: "toan" }));
  assert.ok(!can(t, "score.edit", { ownerId: "t2" }));
  assert.ok(!can(t, "user.manage"));
});

test("xáo mã: chữ gốc biến mất, công thức và khoảng trắng giữ nguyên", { skip: !existsSync("/tmp/fonts/maps.json") }, async () => {
  const map = Object.values(JSON.parse(readFileSync("/tmp/fonts/maps.json", "utf8")))[0] as Record<string, string[]>;
  const src = "Đạo hàm của $x^2$ là";
  const out = obfuscate(src, map, await seeded("k"));
  assert.ok(out.includes("$x^2$"));
  assert.ok(!out.includes("hàm"));
  const back = new Map(Object.entries(map).flatMap(([c, l]) => l.map((p) => [p, c] as const)));
  assert.equal(Array.from(out, (ch) => back.get(ch) ?? ch).join(""), src);
});
