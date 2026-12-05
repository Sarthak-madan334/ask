// React-friendly adaptation of the supplied Pixel Sky Background HTML.
// All canvases, listeners and animation frames are owned by one cleanup function.
export function mountPixelSky(canvas: HTMLCanvasElement) {
  const context = canvas.getContext("2d", { alpha: false });
  if (!context) return () => {};
  const ctx = context;
  const media = window.matchMedia("(prefers-reduced-motion: reduce)");
  const lowPower = navigator.hardwareConcurrency <= 4;
  const height = 180; let width = 320; let tick = 0; let frameId = 0; let resizeId = 0; let previous = 0; let disposed = false;
  let reduced = media.matches;
  let sky = document.createElement("canvas"); let hills = document.createElement("canvas");
  type Cloud = { x: number; y: number; image: HTMLCanvasElement; speed: number; scale: number };
  type Heart = { x: number; y: number; speed: number; phase: number; white: boolean };
  type Star = { x: number; y: number; phase: number; big: boolean };
  let clouds: Cloud[] = []; let hearts: Heart[] = []; let stars: Star[] = [];
  const random = (min: number, max: number) => min + Math.random() * (max - min);
  const rgb = (hex: string) => [parseInt(hex.slice(1, 3), 16), parseInt(hex.slice(3, 5), 16), parseInt(hex.slice(5, 7), 16)];
  const bands = ["#c9a8ff", "#d9b0f5", "#eab4ea", "#f8b8e0", "#ffbed8", "#ffc8d2", "#ffd4cc", "#ffe0c8", "#ffecd0"].map(rgb);
  const sun = rgb("#fff4b8"), rim = rgb("#ffe08a"), glow = rgb("#ffe9d2"), halo = rgb("#ffdfe0");
  function bitmap(rows: string[], palette: Record<string, string>) {
    const image = document.createElement("canvas"); image.width = rows[0].length; image.height = rows.length;
    const g = image.getContext("2d");
    if (g) rows.forEach((row, y) => { for (let x = 0; x < row.length; x++) if (palette[row[x]]) { g.fillStyle = palette[row[x]]; g.fillRect(x, y, 1, 1); } });
    return image;
  }
  const cloudImages = [
    ["....XXXX........", "...XXXXXX..XXX..", "..XXXXXXXXXXXXX.", ".XXXXXXXXXXXXXXX", "XXXXXXXXXXXXXXXX", ".SSSSSSSSSSSSSS."],
    ["...XXX....", "..XXXXX.XX", ".XXXXXXXXX", "XXXXXXXXXX", ".SSSSSSSS."],
    ["..XXXX......", "XXXXXXXXXX..", "XXXXXXXXXXXX", ".SSSSSSSSSS."],
  ].map(rows => bitmap(rows, { X: "#ffffff", S: "#ffd9ea" }));
  const heartRows = [".X.X.", "XXXXX", "XXXXX", ".XXX.", "..X.."];
  const heartPink = bitmap(heartRows, { X: "#ff5c8d" }); const heartWhite = bitmap(heartRows, { X: "#ffffff" });
  const newHeart = (initial: boolean): Heart => ({ x: random(0, width), y: initial ? random(0, height) : height + 6, speed: random(.12, .3), phase: random(0, 6), white: Math.random() < .35 });
  function build() {
    width = Math.min(720, Math.max(110, Math.round(height * window.innerWidth / Math.max(1, window.innerHeight))));
    canvas.width = width; canvas.height = height; ctx.imageSmoothingEnabled = false;
    sky = document.createElement("canvas"); sky.width = width; sky.height = height;
    const g = sky.getContext("2d");
    if (g) {
      const image = g.createImageData(width, height), data = image.data; const sx = width * .72, sy = height * .58;
      for (let y = 0; y < height; y++) for (let x = 0; x < width; x++) {
        const position = y / height * (bands.length - 1), band = Math.floor(position); let color = bands[band];
        if (position - band > .7 && ((x + y) & 1) === 0) color = bands[Math.min(band + 1, bands.length - 1)];
        const distance = Math.hypot(x - sx, y - sy);
        if (distance < 20) color = sun;
        else if (distance < 24) color = rim;
        else if (distance < 36 && ((x + y) & 1) === 0) color = glow;
        else if (distance < 46 && (((x >> 1) + (y >> 1)) & 1) === 0) color = halo;
        const offset = (y * width + x) * 4; data[offset] = color[0]; data[offset + 1] = color[1]; data[offset + 2] = color[2]; data[offset + 3] = 255;
      }
      g.putImageData(image, 0, 0);
    }
    hills = document.createElement("canvas"); hills.width = width; hills.height = height;
    const h = hills.getContext("2d");
    if (h) [
      { color: "#ffb3cc", base: .80, amplitude: 16, frequency: .020, phase: 1 },
      { color: "#ff9dbd", base: .86, amplitude: 14, frequency: .030, phase: 2.3 },
      { color: "#f784ab", base: .93, amplitude: 10, frequency: .045, phase: 4 },
    ].forEach((layer, i) => {
      h.fillStyle = layer.color;
      for (let x = 0; x < width; x++) {
        const y = Math.floor(height * layer.base + Math.sin(x * layer.frequency + layer.phase) * layer.amplitude * .5 + Math.sin(x * layer.frequency * 2.7 + layer.phase * 2) * layer.amplitude * .2);
        h.fillRect(x, y, 1, height - y);
        if (i === 2 && x % 7 === 0 && Math.random() < .8) {
          const color = ["#ffffff", "#fff3a0", "#ffd1e3", "#ff5c8d"][Math.floor(Math.random() * 4)], fy = y + 2 + Math.floor(Math.random() * 8);
          h.fillStyle = "#4fae6a"; h.fillRect(x + 1, fy + 1, 1, 2); h.fillStyle = color; h.fillRect(x, fy, 3, 1); h.fillRect(x + 1, fy - 1, 1, 3); h.fillStyle = "#ffd24a"; h.fillRect(x + 1, fy, 1, 1); h.fillStyle = layer.color;
        }
      }
    });
    clouds = Array.from({ length: lowPower ? 5 : 9 }, (_, i) => { const layer = i % 3; return { x: random(0, width + 40), y: random(6, height * .5) * (.6 + layer * .25), image: cloudImages[i % 3], speed: .05 + layer * .06, scale: layer === 2 ? 2 : 1 }; }).sort((a, b) => a.speed - b.speed);
    hearts = Array.from({ length: lowPower ? 6 : 14 }, () => newHeart(true));
    stars = Array.from({ length: lowPower ? 12 : 26 }, () => ({ x: random(0, width), y: random(0, height * .55), phase: random(0, 6), big: Math.random() < .25 }));
  }
  function draw(step: number) {
    tick += step; ctx.globalAlpha = 1; ctx.drawImage(sky, 0, 0);
    stars.forEach(star => {
      const value = Math.sin(tick * .05 + star.phase); if (value < .2) return;
      const x = Math.floor(star.x), y = Math.floor(star.y); ctx.fillStyle = value > .8 ? "#ffffff" : "#fff6c4"; ctx.fillRect(x, y, 1, 1);
      if (value > .55) { ctx.fillRect(x - 1, y, 1, 1); ctx.fillRect(x + 1, y, 1, 1); ctx.fillRect(x, y - 1, 1, 1); ctx.fillRect(x, y + 1, 1, 1); }
      if (star.big && value > .85) { ctx.fillRect(x - 2, y, 1, 1); ctx.fillRect(x + 2, y, 1, 1); ctx.fillRect(x, y - 2, 1, 1); ctx.fillRect(x, y + 2, 1, 1); }
    });
    clouds.forEach(cloud => { cloud.x -= cloud.speed * step; const w = cloud.image.width * cloud.scale; if (cloud.x < -w) cloud.x = width + 4; ctx.drawImage(cloud.image, Math.floor(cloud.x), Math.floor(cloud.y), w, cloud.image.height * cloud.scale); });
    ctx.drawImage(hills, 0, 0);
    hearts.forEach((heart, i) => { heart.y -= heart.speed * step; ctx.globalAlpha = Math.min(1, Math.max(0, heart.y / 40)); ctx.drawImage(heart.white ? heartWhite : heartPink, Math.floor(heart.x + Math.sin(tick * .03 + heart.phase) * 5), Math.floor(heart.y)); if (heart.y < -6) hearts[i] = newHeart(false); });
    ctx.globalAlpha = 1;
  }
  function loop(now: number) {
    if (disposed || reduced || document.hidden) return;
    const elapsed = now - previous;
    if (!previous || elapsed >= (lowPower ? 1000 / 15 : 1000 / 30)) { draw(previous ? Math.min(4, elapsed / (1000 / 60)) : 0); previous = now; }
    frameId = requestAnimationFrame(loop);
  }
  function resume() { cancelAnimationFrame(frameId); previous = 0; if (!reduced && !document.hidden && !disposed) frameId = requestAnimationFrame(loop); else draw(0); }
  const resize = () => { cancelAnimationFrame(resizeId); resizeId = requestAnimationFrame(() => { if (!disposed) { build(); draw(0); } }); };
  const motionChange = () => { reduced = media.matches; resume(); };
  build(); draw(0); resume();
  window.addEventListener("resize", resize); document.addEventListener("visibilitychange", resume); media.addEventListener("change", motionChange);
  return () => { disposed = true; cancelAnimationFrame(frameId); cancelAnimationFrame(resizeId); window.removeEventListener("resize", resize); document.removeEventListener("visibilitychange", resume); media.removeEventListener("change", motionChange); };
}
