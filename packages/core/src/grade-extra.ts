import { normalizeShort } from "./grade.ts";

/** Điền ô trống: chia điểm theo số ô đúng. */
export function gradeCloze(accept: string[][], ans: string[] = [], points: number) {
  const right = accept.filter((a, i) => ans[i] && a.map(normalizeShort).includes(normalizeShort(ans[i]))).length;
  return accept.length ? Math.round((points * right) / accept.length) : 0;
}

/** Nối cặp: key và ans là {idTrái: idPhải}. */
export function gradeMatch(key: Record<string, string>, ans: Record<string, string> = {}, points: number) {
  const ids = Object.keys(key);
  return ids.length ? Math.round((points * ids.filter((i) => ans[i] === key[i]).length) / ids.length) : 0;
}

/** Sắp xếp: đúng toàn bộ mới được điểm. */
export function gradeOrder(key: string[], ans: string[] = [], points: number) {
  return key.length === ans.length && key.every((k, i) => ans[i] === k) ? points : 0;
}
