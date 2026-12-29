(() => {
    // Lời chúc bay trong không gian, sửa thoải mái
    const WORDS = ['Happy Birthday', BIRTHDAY.name, 'Mãi vui vẻ nhé ♥', 'Thương em🩵'];
    const MAX = 45;                  // số ảnh tối đa, giảm nếu máy giật
    const F = 500, FAR = 1400, TAU = Math.PI * 2;
    const rand = (a, b) => a + Math.random() * (b - a);

    const cv = document.createElement('canvas');
    cv.style.cssText = 'position:fixed;inset:0;width:100%;height:100%;z-index:7;pointer-events:auto;touch-action:manipulation;opacity:0;visibility:hidden;transition:opacity 1.5s';
    document.body.appendChild(cv);
    const g = cv.getContext('2d');
    let vw, vh, k;

    function resize() {
        const d = Math.min(devicePixelRatio || 1, 2);
        vw = innerWidth; vh = innerHeight;
        cv.width = vw * d; cv.height = vh * d;
        g.setTransform(d, 0, 0, d, 0, 0);
        k = Math.max(.8, Math.min(vw / 390, vh / 700));
    }
    const project = (x, y, z) => {
        const s = F / (F + z);
        return [vw / 2 + x * s * k, vh / 2 + y * s * k, s * k];
    };

    // Vẽ sẵn ảnh bo tròn viền trắng
    const sprites = BIRTHDAY.photos.map(src => {
        const c = document.createElement('canvas');
        c.width = c.height = 300;
        const x = c.getContext('2d');
        const circle = r => { x.beginPath(); x.arc(150, 150, r, 0, TAU); };
        x.fillStyle = '#fff'; circle(150); x.fill();
        circle(138); x.clip();
        x.fillStyle = '#f4a6c0'; x.fillRect(0, 0, 300, 300);
        const img = new Image();
        img.onload = () => {
            const m = Math.min(img.width, img.height);
            x.drawImage(img, (img.width - m) / 2, (img.height - m) / 2, m, m, 0, 0, 300, 300);
        };
        img.src = src;
        return c;
    });

    const newPhoto = (z = FAR) => ({
        x: rand(-500, 500), y: rand(-750, 750), z, vx: 0, vy: 0,
        size: rand(100, 160), img: Math.floor(rand(0, sprites.length))
    });
    const photos = Array.from({ length: 18 }, (_, i) => newPhoto(i / 18 * FAR));
    const words = WORDS.map((text, i) => ({ text, x: rand(-300, 300), y: rand(-650, 650), z: i / WORDS.length * FAR }));

    // Bánh: hai tầng bằng hạt sáng
    const tiers = [{ r: 120, top: -80, h: 120 }, { r: 190, top: 40, h: 140 }];
    const dots = [], drips = [];
    for (const t of tiers) {
        for (let i = 0; i < t.r * 9; i++) {
            const onTop = i % 4 === 0;
            dots.push({
                a: rand(0, TAU),
                r: onTop ? t.r * Math.sqrt(Math.random()) : t.r,
                y: onTop ? t.top : t.top + rand(0, t.h)
            });
        }
        for (let i = 0; i < 22; i++) {
            drips.push({ t, a: i / 22 * TAU, len: rand(25, 85), speed: rand(.15, .4), p: Math.random() });
        }
    }

    function drawCake(time) {
        const turn = time * .35, Z = 500;
        const at = (a, r, y) => project(Math.cos(a + turn) * r, y, Z + Math.sin(a + turn) * r * .6);

        for (const d of dots) {
            const [x, y, s] = at(d.a, d.r, d.y);
            g.fillStyle = Math.sin(time * 3 + d.a * 40) > .8 ? '#fff' : 'rgba(240,130,200,.65)';
            g.fillRect(x, y, 3 * s, 3 * s);
        }

        g.lineCap = 'round';
        for (const t of tiers) {          // viền kem lượn sóng
            g.strokeStyle = '#ff7fd0';
            g.lineWidth = 3 * k;
            g.beginPath();
            for (let i = 0; i <= 90; i++) {
                const a = i / 90 * TAU;
                const [x, y] = at(a, t.r, t.top + Math.sin((a + turn) * 12) * 6);
                i ? g.lineTo(x, y) : g.moveTo(x, y);
            }
            g.stroke();
        }

        for (const d of drips) {          // kem chảy mãi
            const p = (d.p + time * d.speed) % 1;
            const len = d.len * Math.min(1, p * 1.6);
            const [x, y, s] = at(d.a, d.t.r, d.t.top);
            g.strokeStyle = g.fillStyle = '#ff9bdc';
            g.lineWidth = 7 * s;
            g.beginPath(); g.moveTo(x, y); g.lineTo(x, y + len * s); g.stroke();
            if (p > .6) {                   // giọt kem rơi
                g.globalAlpha = (1 - p) / .4;
                g.beginPath();
                g.arc(x, y + (len + (p - .6) * 250) * s, 4.5 * s, 0, TAU);
                g.fill();
                g.globalAlpha = 1;
            }
        }

        const [x, y, s] = project(0, -80, Z);
        g.fillStyle = '#fff';
        g.fillRect(x - 5 * s, y - 75 * s, 10 * s, 75 * s);
        g.save();
        g.shadowColor = '#ffb52e'; g.shadowBlur = 30;
        g.fillStyle = '#ffd84d';
        g.beginPath();
        g.ellipse(x + Math.sin(time * 9) * 2, y - 93 * s, 10 * s, (20 + Math.sin(time * 14) * 3) * s, 0, 0, TAU);
        g.fill();
        g.restore();
    }
    // Vẽ sẵn một đốm sáng
    const glow = document.createElement('canvas');
    glow.width = glow.height = 64;
    const gx = glow.getContext('2d');
    const light = gx.createRadialGradient(32, 32, 0, 32, 32, 32);
    light.addColorStop(0, '#fff');
    light.addColorStop(.2, '#ffd6f0');
    light.addColorStop(.5, 'rgba(255,110,200,.35)');
    light.addColorStop(1, 'rgba(255,110,200,0)');
    gx.fillStyle = light;
    gx.fillRect(0, 0, 64, 64);

    const sparks = Array.from({ length: 70 }, () => ({
        a: rand(0, TAU),            // vị trí quanh bánh
        r: rand(140, 260),          // khoảng cách ban đầu
        y: rand(-190, 200),         // độ cao
        size: rand(10, 30),
        speed: rand(.08, .25),      // tốc độ toả ra
        p: Math.random()
    }));

    function drawSparks(time) {
        g.save();
        g.globalCompositeOperation = 'lighter';   // cho ánh sáng rực hơn
        for (const d of sparks) {
            const p = (d.p + time * d.speed) % 1;
            const a = d.a + time * .3;
            const r = d.r + p * 110;
            const [x, y, s] = project(Math.cos(a) * r, d.y - p * 90, 500 + Math.sin(a) * r * .6);
            const size = d.size * s * (1 + .3 * Math.sin(time * 6 + d.a * 9));
            g.globalAlpha = Math.sin(p * Math.PI);  // hiện dần rồi tắt dần
            g.drawImage(glow, x - size, y - size, size * 2, size * 2);
        }
        g.restore();
    }
    function drawPhoto(o) {
        const [x, y, s] = project(o.x, o.y, o.z);
        const size = o.size * s;
        g.globalAlpha = Math.min(1, (FAR - o.z) / 300);
        g.drawImage(sprites[o.img], x - size / 2, y - size / 2, size, size);
        g.globalAlpha = 1;
        o.hit = { x, y, r: Math.max(24, size / 2) };
    }

    let last = 0;
    let tapped = false;          // đã chạm vào ảnh lần nào chưa
    function frame(now) {

        const time = now / 1000;
        const dt = Math.min(.05, time - last);
        last = time;

        const bg = g.createRadialGradient(vw / 2, vh / 2, 0, vw / 2, vh / 2, Math.max(vw, vh));
        bg.addColorStop(0, '#2a0f3d');
        bg.addColorStop(1, '#07030f');
        g.fillStyle = bg;
        g.fillRect(0, 0, vw, vh);

        for (const w of words) {
            w.z -= 120 * dt;
            if (w.z < -200) w.z = FAR;
            const [x, y, s] = project(w.x, w.y, w.z);
            g.font = `${34 * s}px Pacifico, cursive`;
            g.textAlign = 'center';
            g.fillStyle = '#ffd1ea';
            g.fillText(w.text, x, y);
        }

        for (let i = photos.length - 1; i >= 0; i--) {
            const o = photos[i];
            o.z -= 120 * dt;                 // tốc độ lao tới
            o.x += o.vx * dt; o.y += o.vy * dt;
            o.vx *= .96; o.vy *= .96;
            if (o.z < -150) {
                if (photos.length > 18) photos.splice(i, 1);
                else Object.assign(o, newPhoto());
            }
        }
        photos.sort((a, b) => b.z - a.z);
        photos.filter(o => o.z > 500).forEach(drawPhoto);
        drawCake(time);
        drawSparks(time);
        photos.filter(o => o.z <= 500).forEach(drawPhoto);

        requestAnimationFrame(frame);
        if (!tapped) {
            g.save();
            g.globalAlpha = .65 + .35 * Math.sin(time * 4);   // nhấp nháy nhẹ
            g.font = `600 ${Math.min(16, vw / 24)}px sans-serif`;
            g.textAlign = 'center';
            g.fillStyle = '#fff';
            g.shadowColor = '#ff6ec8';
            g.shadowBlur = 12;
            g.fillText('👆 Chạm vào ảnh nhé', vw / 2, vh - 40);
            g.restore();
        }

    }

    // Chạm vào ảnh: nở thành 3 ảnh khác
    cv.onpointerdown = e => {
        for (let i = photos.length - 1; i >= 0; i--) {
            const o = photos[i], h = o.hit;
            if (!h || Math.hypot(e.clientX - h.x, e.clientY - h.y) > h.r) continue;
            photos.splice(i, 1);
            tapped = true;       // ẩn dòng gợi ý
            const start = rand(0, TAU);
            for (let n = 0; n < 3; n++) {
                const a = start + n * TAU / 3;
                photos.push({
                    x: o.x, y: o.y, z: Math.max(o.z, 150),
                    vx: Math.cos(a) * 450, vy: Math.sin(a) * 450,
                    size: o.size * .9,
                    img: (o.img + n + 1) % sprites.length
                });
            }
            if (photos.length > MAX) photos.splice(0, photos.length - MAX);
            break;
        }
    };

    // Thổi nến xong thì hiện nút, bấm mới sang không gian 3D
    document.querySelector('.blow').addEventListener('click', () => {
        const go = document.createElement('button');
        go.className = 'blow';          // dùng lại kiểu nút hồng
        go.textContent = 'Còn một bất ngờ nữa ✨';
        document.querySelector('.cake-scene').appendChild(go);
        go.style.animation = 'appear .8s 2s both';   // hiện sau 2 giây

        go.onclick = () => {
            go.remove();
            resize();
            addEventListener('resize', resize);
            cv.style.visibility = 'visible';
            cv.style.opacity = 1;
            if (!cv.dataset.on) {
                cv.dataset.on = 1;
                requestAnimationFrame(frame);
            }
        };
    });
})();