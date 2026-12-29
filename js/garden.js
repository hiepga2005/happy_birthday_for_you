// Bố cục và chuyển động: bó hoa nhỏ -> tràn màn hình
const Garden = (() => {
  const cv = document.getElementById('garden');
  const g = cv.getContext('2d');
  const rand = (a, b) => a + Math.random() * (b - a);
  const clamp = v => Math.max(0, Math.min(1, v));
  let vw, vh, u, items = [], petals = [], start = 0, raf = 0, done;

  function build() {
    const d = Math.min(devicePixelRatio || 1, 2);
    vw = innerWidth; vh = innerHeight;
    cv.width = vw * d; cv.height = vh * d;
    g.setTransform(d, 0, 0, d, 0, 0);
    u = Math.max(.55, Math.min(vw / 1200, vh / 675)) * CONFIG.flowerSize;

    // Bố cục xoáy theo các vòng tròn, giống code gốc
    const maxR = Math.hypot(vw / 2, vh / 2) + 100 * u;
    const step = 43 * u;
    items = [];
    for (let radius = 0; radius < maxR; radius += step) {
      const count = Math.max(7, Math.floor(2 * Math.PI * Math.max(radius, step) / step));
      for (let j = 0; j < count; j++) {
        // vòng trong tạo bó hoa nhỏ, vòng ngoài lan ra sau
        const delay = radius < 135 * u
          ? .1 + radius / (135 * u) + rand(0, .3)
          : 2.8 + radius / maxR * 3 + rand(0, .3);
        items.push(Flowers.create(
          radius + rand(-5, 5) * u,
          j * Math.PI * 2 / count + radius * .006,
          rand(34, 49) * u,
          delay,
          Flowers.tones[Math.random() < .12 ? 4 : Math.floor(Math.random() * 4)]
        ));
      }
    }

    petals = Array.from({ length: 45 }, () => ({
      x: rand(0, vw), y: rand(-vh, 0), r: rand(5, 11), v: rand(35, 80), p: rand(0, 6.28)
    }));
  }

  function frame(now) {
    const t = (now - start) / 1000 * CONFIG.speed;
    g.clearRect(0, 0, vw, vh);

    for (const f of items) {
      const p = clamp((t - f.delay) / 1.6);
      if (!p) continue;
      const radius = f.radius * (1 - (1 - p) ** 3);
      const angle = f.angle + t * .20;   // xoay theo chiều kim đồng hồ
      Flowers.draw(g, f, vw / 2 + Math.cos(angle) * radius, vh / 2 + Math.sin(angle) * radius, p, t);
    }

    g.fillStyle = '#b9d6f5';
    for (const l of petals) {
      const y = (l.y + t * l.v) % (vh + 40);
      if (t < 3 || l.y + t * l.v < 0) continue;
      g.beginPath();
      g.ellipse(l.x + Math.sin(t + l.p) * 30, y, l.r, l.r * .6, t + l.p, 0, 6.29);
      g.fill();
    }

    if (t > 7.2 && done) { done(); done = null; }
    raf = requestAnimationFrame(frame);
  }

  return {
    play(onDone) {
      cancelAnimationFrame(raf);
      build();
      done = onDone;
      start = performance.now();
      raf = requestAnimationFrame(frame);
    },
    stop() {
      cancelAnimationFrame(raf);
      g.clearRect(0, 0, vw, vh);
    },
    resize() { if (items.length) build(); }
  };
})();
