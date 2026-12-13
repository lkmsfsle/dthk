/**
 * Chữ "bóng ma": nền là chấm nhiễu trôi xuống, trong nét chữ chấm trôi lên.
 * Đứng hình chỉ thấy nhiễu. Trong web thật, truyền `text` đã xáo mã và
 * `font` là font thi, để client không bao giờ giữ chữ gốc.
 */
function mountGhost(canvas, text, opt = {}) {
  const { width = 360, size = 34, font = "system-ui", dot = 2, speed = 40 } = opt;
  const lineH = Math.round(size * 1.35), pad = 12;
  const make = (w, h) => Object.assign(document.createElement("canvas"), { width: w, height: h });

  const probe = make(1, 1).getContext("2d");
  probe.font = `800 ${size}px ${font}`;
  const lines = [""];
  for (const word of text.split(/\s+/)) {
    const next = (lines.at(-1) + " " + word).trim();
    if (probe.measureText(next).width > width - pad * 2 && lines.at(-1)) lines.push(word);
    else lines[lines.length - 1] = next;
  }
  const height = lines.length * lineH + pad * 2;
  canvas.width = width; canvas.height = height;
  canvas.style.cssText = `width:${width}px;max-width:100%;image-rendering:pixelated`;

  // Mặt nạ chữ, ép về 0/255 để không lộ viền khi đứng hình
  const mask = make(width, height), m = mask.getContext("2d");
  m.font = probe.font; m.textBaseline = "top";
  lines.forEach((l, i) => m.fillText(l, pad, pad + i * lineH));
  const img = m.getImageData(0, 0, width, height);
  for (let i = 3; i < img.data.length; i += 4) img.data[i] = img.data[i] > 110 ? 255 : 0;
  m.putImageData(img, 0, 0);

  const noise = () => {
    const c = make(width, height), x = c.getContext("2d");
    for (let py = 0; py < height; py += dot)
      for (let px = 0; px < width; px += dot) {
        x.fillStyle = Math.random() < 0.5 ? "#111" : "#eee";
        x.fillRect(px, py, dot, dot);
      }
    return c;
  };
  const bg = noise(), fg = noise(), layer = make(width, height);
  const l = layer.getContext("2d"), out = canvas.getContext("2d");
  const scroll = (ctx, tex, y) => { ctx.drawImage(tex, 0, y); ctx.drawImage(tex, 0, y - height); };

  let raf;
  const frame = (t) => {
    const y = (Math.floor((t / 1000) * speed / dot) * dot) % height;
    scroll(out, bg, y);
    l.globalCompositeOperation = "source-over"; scroll(l, fg, (height - y) % height);
    l.globalCompositeOperation = "destination-in"; l.drawImage(mask, 0, 0);
    out.drawImage(layer, 0, 0);
    raf = requestAnimationFrame(frame);
  };
  raf = requestAnimationFrame(frame);
  return () => cancelAnimationFrame(raf);
}
