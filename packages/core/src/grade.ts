export type Question =
  | { type: "mcq"; key: string }
  | { type: "tf4"; key: Record<string, boolean> }
  | { type: "short"; key: { accept: string[] } }
  | { type: "essay" };

const TF_SCALE = [0, 0.1, 0.25, 0.5, 1];

export function normalizeShort(s: string): string {
  const t = s.normalize("NFC").trim().replace(/\s+/g, "").replace("−", "-").replace(",", ".");
  return /^-?\d+(\.\d+)?$/.test(t) ? String(Number(t)) : t.toLowerCase();
}

/** points = điểm x100. Trả null nếu phải chấm tay. */
export function grade(q: Question, ans: unknown, points: number): number | null {
  if (q.type === "essay") return null;
  if (ans === undefined || ans === null || ans === "") return 0;
  if (q.type === "mcq") return ans === q.key ? points : 0;
  if (q.type === "tf4") {
    const a = ans as Record<string, boolean>;
    const right = Object.keys(q.key).filter((id) => a[id] === q.key[id]).length;
    return Math.round(points * TF_SCALE[right]);
  }
  return q.key.accept.map(normalizeShort).includes(normalizeShort(String(ans))) ? points : 0;
}
