/** map lấy từ maps.json do tools/build_fonts.py sinh. CHỈ chạy ở server. */
export type FontMap = Record<string, string[]>;

export function obfuscate(text: string, map: FontMap, rand: () => number): string {
  return text
    .normalize("NFC")
    .split(/(\$\$[^$]+\$\$|\$[^$]+\$)/) // giữ nguyên công thức cho KaTeX
    .map((seg, i) =>
      i % 2 ? seg : Array.from(seg, (ch) => {
        const list = map[ch];
        return list ? list[Math.floor(rand() * list.length)] : ch;
      }).join(""),
    )
    .join("");
}
