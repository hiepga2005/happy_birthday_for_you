// Hoa cẩm tú cầu rơi phía sau phong bì
(() => {
    const cv = document.createElement('canvas');
    cv.id = 'rain';
    document.body.prepend(cv);
    const g = cv.getContext('2d');
    const rand = (a, b) => a + Math.random() * (b - a);
    let items = [];

    function build() {
        const d = Math.min(devicePixelRatio || 1, 2);
        cv.width = innerWidth * d;
        cv.height = innerHeight * d;
        g.setTransform(d, 0, 0, d, 0, 0);

        items = Array.from({ length: 40 }, (_, i) => ({
            flower: Flowers.create(0, 0, rand(14, 32), 0, Flowers.tones[i % 5]),
            x: rand(0, innerWidth),
            y: rand(0, innerHeight),
            speed: rand(30, 70),          // tốc độ rơi
            spin: rand(-.6, .6),
            start: rand(0, 6.28)
        }));
    }

    function frame(now) {
        const t = now / 1000;
        g.clearRect(0, 0, innerWidth, innerHeight);
        for (const item of items) {
            const f = item.flower;
            const y = (item.y + t * item.speed) % (innerHeight + 80) - 40;
            const x = item.x + Math.sin(t + f.phase) * 25;   // lắc nhẹ
            f.rotation = item.start + t * item.spin;
            Flowers.draw(g, f, x, y, 1, t);
        }
        requestAnimationFrame(frame);
    }

    addEventListener('resize', build);
    build();
    requestAnimationFrame(frame);
})();