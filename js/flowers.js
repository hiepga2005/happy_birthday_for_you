// Hoa cẩm tú cầu: giữ nguyên hình cánh và bảng màu của bạn
const Flowers = (() => {
  const rand = (a, b) => a + Math.random() * (b - a);

  function petalSprite(h, sat, light) {
    const c = document.createElement('canvas');
    c.width = c.height = 220;
    const k = c.getContext('2d');
    k.translate(110, 200);
    k.beginPath();
    k.moveTo(0, 0);
    k.bezierCurveTo(-55, -30, -115, -105, -70, -155);
    k.bezierCurveTo(-45, -185, -18, -172, 0, -188);
    k.bezierCurveTo(22, -172, 55, -183, 75, -150);
    k.bezierCurveTo(112, -100, 55, -30, 0, 0);
    const f = k.createRadialGradient(0, 0, 5, 0, -80, 150);
    f.addColorStop(0, `hsl(${h},${sat}%,${light - 16}%)`);
    f.addColorStop(.55, `hsl(${h},${sat}%,${light}%)`);
    f.addColorStop(1, `hsl(${h},${sat}%,${Math.min(97, light + 9)}%)`);
    k.fillStyle = f;
    // bóng đổ vẽ sẵn vào cánh để chạy mượt trên điện thoại
    k.shadowColor = 'rgba(20,65,105,.3)';
    k.shadowBlur = 14;
    k.shadowOffsetY = 7;
    k.fill();
    k.shadowColor = 'transparent';
    k.clip();
    k.strokeStyle = `hsla(${h},${sat}%,${light - 26}%,.3)`;
    k.lineWidth = 1.6;
    for (let i = -3; i <= 3; i++) {
      k.beginPath();
      k.moveTo(0, 0);
      k.quadraticCurveTo(i * 8, -80, i * 27, -165 + Math.abs(i) * 12);
      k.stroke();
    }
    return c;
  }

  const tones = [[207, 72, 80], [212, 68, 72], [202, 65, 86], [218, 60, 76], [200, 35, 93]]
    .map(t => petalSprite(...t));

  const create = (radius, angle, r, delay, tone) => ({
    radius, angle, r, delay, tone,
    phase: rand(0, 6.28),
    rotation: rand(0, 6.28),
    petals: [0, 1, 2, 3].map(i => ({ a: i * 1.5708 + rand(-.14, .14), l: rand(.88, 1.12) }))
  });

  // Vẽ một bông tại (x, y); p chạy từ 0 đến 1
  function draw(g, f, x, y, p, t) {
    const open = 1 + 2.4 * (p - 1) ** 3 + 1.4 * (p - 1) ** 2;
    g.save();
    g.translate(x, y);
    g.rotate(f.rotation + Math.sin(t * .9 + f.phase) * .04);
    g.globalAlpha = Math.min(1, p * 3);
    for (const q of f.petals) {
      const len = f.r * q.l * (.25 + .75 * open);
      const wide = f.r * q.l * open * p;
      g.save();
      g.rotate(q.a * (.35 + .65 * p));
      g.drawImage(f.tone, -wide * .6, -len * 1.06, wide * 1.2, len * 1.17);
      g.restore();
    }
    g.fillStyle = '#f4f8e8';
    g.beginPath();
    g.arc(0, 0, f.r * .09 * p, 0, 6.29);
    g.fill();
    g.fillStyle = '#6f9ec4';
    g.beginPath();
    g.arc(0, 0, f.r * .035 * p, 0, 6.29);
    g.fill();
    g.restore();
  }

  return { tones, create, draw };
})();
