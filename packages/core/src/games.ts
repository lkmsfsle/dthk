/** Luật chơi thuần. State và đáp án nằm ở server; client chỉ gửi nước đi. */
export interface Bomb { lives: number; index: number; total: number; deadline: number; score: number; over: boolean }
const FUSE = 20_000;

export const startBomb = (total: number, now: number): Bomb =>
  ({ lives: 3, index: 0, total, deadline: now + FUSE, score: 0, over: total === 0 });

/** Sai hoặc quá giờ: bom nổ, mất 1 mạng. */
export function bombMove(s: Bomb, correct: boolean, now: number): Bomb {
  if (s.over) return s;
  const ok = correct && now <= s.deadline;
  const lives = s.lives - (ok ? 0 : 1);
  const index = s.index + 1;
  return { ...s, lives, index, score: s.score + (ok ? 1 : 0), deadline: now + FUSE, over: lives === 0 || index === s.total };
}

export interface Memory { pairOf: string[]; open: number[]; done: number[]; turns: number }

/** Lật thẻ tìm cặp. pairOf[i] là mã cặp của thẻ i (không gửi xuống client). */
export function flip(s: Memory, i: number): Memory {
  if (i < 0 || i >= s.pairOf.length || s.done.includes(i)) return s;
  const open = s.open.length === 2 ? [] : s.open;
  if (open.includes(i)) return s;
  const next = [...open, i];
  if (next.length < 2) return { ...s, open: next };
  const match = s.pairOf[next[0]] === s.pairOf[next[1]];
  return { ...s, turns: s.turns + 1, open: match ? [] : next, done: match ? [...s.done, ...next] : s.done };
}

/** Mở thư: mỗi thư là một câu, chỉ mở được một lần. */
export function openEnvelope(opened: number[], i: number, total: number): number[] {
  return i >= 0 && i < total && !opened.includes(i) ? [...opened, i] : opened;
}
