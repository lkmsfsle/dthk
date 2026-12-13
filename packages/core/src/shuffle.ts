export function shuffle<T>(arr: readonly T[], rand: () => number): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/** Phương án ghim giữ nguyên vị trí. */
export function shuffleOptions<T extends { pinned?: boolean }>(opts: readonly T[], rand: () => number): T[] {
  const free = shuffle(opts.filter((o) => !o.pinned), rand);
  let k = 0;
  return opts.map((o) => (o.pinned ? o : free[k++]));
}

export interface Item { id: string; part: number; group?: string }

/** Đảo trong từng phần; câu chung đoạn dẫn đi liền nhau và giữ thứ tự. */
export function shuffleExam<T extends Item>(items: readonly T[], rand: () => number): T[] {
  const parts = [...new Set(items.map((i) => i.part))].sort((a, b) => a - b);
  return parts.flatMap((p) => {
    const blocks = new Map<string, T[]>();
    for (const it of items.filter((i) => i.part === p)) {
      const key = it.group ? `g:${it.group}` : `q:${it.id}`;
      blocks.set(key, [...(blocks.get(key) ?? []), it]);
    }
    return shuffle([...blocks.values()], rand).flat();
  });
}
