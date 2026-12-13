export interface Assignment { closeAt: number; durationMin: number | null; maxAttempts: number }
export interface Override { closeAt?: number | null; extraMin?: number; extraAttempts?: number }

export function effective(a: Assignment, o: Override = {}) {
  return {
    closeAt: o.closeAt ?? a.closeAt,
    durationMin: a.durationMin === null ? null : a.durationMin + (o.extraMin ?? 0),
    maxAttempts: a.maxAttempts + (o.extraAttempts ?? 0),
  };
}

export function attemptDeadline(startedAt: number, a: Assignment, o: Override = {}): number {
  const e = effective(a, o);
  return e.durationMin === null ? e.closeAt : Math.min(startedAt + e.durationMin * 60_000, e.closeAt);
}
