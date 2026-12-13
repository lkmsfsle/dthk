/** PRNG sfc32 có seed: cùng seed cho cùng kết quả. */
export function sfc32(a: number, b: number, c: number, d: number) {
  return () => {
    a |= 0; b |= 0; c |= 0; d |= 0;
    const t = (((a + b) | 0) + d) | 0;
    d = (d + 1) | 0;
    a = b ^ (b >>> 9);
    b = (c + (c << 3)) | 0;
    c = (c << 21) | (c >>> 11);
    c = (c + t) | 0;
    return (t >>> 0) / 4294967296;
  };
}

export async function seeded(seed: string) {
  const h = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(seed));
  const v = new DataView(h);
  return sfc32(v.getUint32(0), v.getUint32(4), v.getUint32(8), v.getUint32(12));
}
