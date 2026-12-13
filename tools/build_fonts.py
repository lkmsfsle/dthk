#!/usr/bin/env python3
"""Sinh N bộ font xáo mã (homophonic) để chống copy đề.
Chạy lúc build: python build_fonts.py Font.ttf out/ --count 20
Ra: out/<id>.woff2 (công khai) và out/maps.json (BÍ MẬT, chỉ để ở server).
"""
import argparse, json, secrets, random, unicodedata, pathlib
from fontTools.ttLib import TTFont
from fontTools.fontBuilder import FontBuilder
from fontTools.pens.recordingPen import DecomposingRecordingPen
from fontTools.pens.ttGlyphPen import TTGlyphPen

BASE = "abcdefghijklmnopqrstuvwxyz"
VOWELS = "aăâeêioôơuưy"
TONES = ["", "\u0300", "\u0301", "\u0309", "\u0303", "\u0323"]
def charset():
    s = set(BASE + BASE.upper() + "đĐ0123456789")
    for v in VOWELS:
        for t in TONES:
            c = unicodedata.normalize("NFC", v + t)
            s.add(c); s.add(c.upper())
    return sorted(s)

PUNCT = ".,;:!?()[]{}'\"+-*/=<>%&#@_|~^\\–—…“”‘’°×÷±≤≥≠√∞π−"
FREQUENT = set("aăâeênhtciogumrà")

def jitter(recording, rnd, amp):
    """Xê dịch nhẹ từng điểm để các bản sao của một chữ không giống hệt nhau."""
    out = []
    for op, pts in recording:
        out.append((op, tuple(None if p is None else
              (p[0] + rnd.randint(-amp, amp), p[1] + rnd.randint(-amp, amp)) for p in pts)))
    return out

def build(src, outdir, font_id):
    rnd = random.Random(secrets.randbits(128))
    font = TTFont(src)
    cmap, gs, hmtx = font.getBestCmap(), font.getGlyphSet(), font["hmtx"]
    upm = font["head"].unitsPerEm
    chars = [c for c in charset() if ord(c) in cmap]
    missing = [c for c in charset() if ord(c) not in cmap]
    if missing:
        raise SystemExit(f"Font thiếu {len(missing)} ký tự tiếng Việt: {''.join(missing[:20])}")

    jobs = [c for c in chars for _ in range(6 if c in FREQUENT else 3)]
    rnd.shuffle(jobs)                       # thứ tự glyph không lộ nhóm
    codes = rnd.sample(range(0xE000, 0xF8FF), len(jobs))

    glyphs, metrics, new_cmap, mapping = {}, {}, {}, {}
    def add(name, src_name, amp):
        rec = DecomposingRecordingPen(gs)
        gs[src_name].draw(rec)
        pen = TTGlyphPen(None)
        for op, pts in (jitter(rec.value, rnd, amp) if amp else rec.value):
            getattr(pen, op)(*pts)
        glyphs[name] = pen.glyph()
        metrics[name] = (hmtx[src_name][0], 0)

    order = [".notdef", "space"]
    add(".notdef", ".notdef", 0)
    add("space", cmap[32], 0)
    new_cmap[32] = "space"
    for ch in PUNCT:                        # dấu câu giữ mã gốc
        if ord(ch) in cmap:
            name = f"p{ord(ch)}"
            add(name, cmap[ord(ch)], 0)
            order.append(name)
            new_cmap[ord(ch)] = name
    for i, (c, code) in enumerate(zip(jobs, codes)):
        name = f"g{i}"
        add(name, cmap[ord(c)], max(1, upm // 400))
        order.append(name)
        new_cmap[code] = name
        mapping.setdefault(c, []).append(chr(code))

    family = f"x{font_id}"                  # đổi tên họ font (yêu cầu của OFL)
    fb = FontBuilder(upm, isTTF=True)
    fb.setupGlyphOrder(order)
    fb.setupCharacterMap(new_cmap)
    fb.setupGlyf(glyphs)
    for n in order:                         # lsb = xMin
        metrics[n] = (metrics[n][0], getattr(fb.font["glyf"][n], "xMin", 0))
    fb.setupHorizontalMetrics(metrics)
    hh = font["hhea"]
    fb.setupHorizontalHeader(ascent=hh.ascent, descent=hh.descent)
    fb.setupNameTable({"familyName": family, "styleName": "Regular"})
    fb.setupOS2(sTypoAscender=hh.ascent, sTypoDescender=hh.descent,
                usWinAscent=hh.ascent, usWinDescent=-hh.descent)
    fb.setupPost(keepGlyphNames=False)
    fb.font.flavor = "woff2"
    fb.save(outdir / f"{font_id}.woff2")
    return mapping

if __name__ == "__main__":
    ap = argparse.ArgumentParser()
    ap.add_argument("source"); ap.add_argument("outdir")
    ap.add_argument("--count", type=int, default=20)
    a = ap.parse_args()
    out = pathlib.Path(a.outdir); out.mkdir(parents=True, exist_ok=True)
    maps = {}
    for _ in range(a.count):
        fid = secrets.token_hex(6)
        maps[fid] = build(a.source, out, fid)
    (out / "maps.json").write_text(json.dumps(maps, ensure_ascii=False), encoding="utf-8")
    print(f"Đã sinh {a.count} font vào {out}")
