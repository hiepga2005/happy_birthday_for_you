// Sau 30 giây ở màn bánh 3D, hiện góc giấy gấp. Kéo góc để mở trang bó hoa.
(() => {
    const WAIT = 5;          // số giây chờ
    const CORNER = 122;        // cỡ góc giấy lúc đầu (px)
    const space = [...document.querySelectorAll('body > canvas')].pop();

    const style = document.createElement('style');
    style.textContent = `
    .peel-page,.peel-flap{position:fixed;inset:0;width:100%;height:100%;border:0;pointer-events:none}
    .peel-page{z-index:16;background:#050403}
    .peel-flap{z-index:17;filter:drop-shadow(-8px 8px 10px #0008)}
    .peel-flap i{position:absolute;inset:0}
    .peel-grip{position:fixed;top:0;right:0;width:110px;height:110px;z-index:18;touch-action:none;cursor:grab}
    .peel-tip{position:fixed;right:12px;top:86px;z-index:18;color:#fff;font:600 13px system-ui,sans-serif;text-shadow:0 0 8px #ff6ec8;pointer-events:none;animation:peel-tip 1.2s ease-in-out infinite alternate}
    .peel-close{position:fixed;bottom:22px;left:50%;translate:-50% 0;z-index:18;border:0;border-radius:99px;padding:10px 20px;background:#fffd;color:#8c2f55;font:600 14px system-ui,sans-serif;cursor:pointer}
    @keyframes peel-tip{to{transform:translate(-8px,8px)}}`;
    document.head.appendChild(style);

    let seen = 0, parts = null;
    let unlocked = false;     // đã chạm vào góc giấy lần nào chưa

    function create() {
        const make = (tag, cls) => {
            const e = document.createElement(tag);
            e.className = cls;
            document.body.appendChild(e);
            return e;
        };
        const page = make('iframe', 'peel-page');
        const flap = make('div', 'peel-flap');
        const paper = flap.appendChild(document.createElement('i'));
        const grip = make('div', 'peel-grip');
        const tip = make('div', 'peel-tip');
        tip.textContent = 'em thử kéo đi😉';
        tip.style.top = (CORNER + 12) + 'px';

        let d = CORNER, drag = false, anim = 0;

        // d là quãng đã lật, tính từ góc trên bên phải
        function set(value) {
            d = value;
            const w = innerWidth;
            page.style.clipPath = `polygon(${w - d}px 0, ${w}px 0, ${w}px ${d}px)`;
            paper.style.clipPath = `polygon(${w - d}px 0, ${w}px ${d}px, ${w - d}px ${d}px)`;
            paper.style.background = `linear-gradient(225deg, #fff 30%, #e9c3d2)`;
        }

        function glide(to, done) {
            cancelAnimationFrame(anim);
            const step = () => {
                set(d + (to - d) * .16);
                if (Math.abs(to - d) > 2) anim = requestAnimationFrame(step);
                else { set(to); if (done) done(); }
            };
            step();
        }

        function load() {
            if (!page.getAttribute('src')) page.src = 'bo-hoa-cuc.html';
        }

        function openFully() {
            grip.remove();
            tip.remove();
            glide(innerWidth + innerHeight + 40, () => {
                flap.style.display = 'none';
                page.style.clipPath = 'none';
                page.style.pointerEvents = 'auto';     // chạm để xem lại hoa
                const close = make('button', 'peel-close');
                close.textContent = 'em muốn xem lại bánh hửm';
                close.onclick = remove;                // đóng thì góc giấy hiện lại
                parts.push(close);
            });
        }

        grip.onpointerdown = e => {
            unlocked = true;
            drag = true;
            cancelAnimationFrame(anim);
            grip.setPointerCapture(e.pointerId);
            tip.style.display = 'none';
            load();
        };
        grip.onpointermove = e => {
            if (drag) set(Math.max(CORNER, innerWidth - e.clientX + e.clientY));
        };
        grip.onpointerup = grip.onpointercancel = () => {
            drag = false;
            if (d > Math.min(innerWidth, innerHeight) * .5) openFully();
            else { glide(CORNER); tip.style.display = ''; }
        };

        set(0);
        glide(CORNER);
        parts = [page, flap, grip, tip];
    }

    function remove() {
        if (parts) parts.forEach(e => e.remove());
        parts = null;
    }

    setInterval(() => {
        if (space.style.visibility !== 'visible') {   // rời màn 3D thì ẩn hết
            seen = 0;
            remove();
            return;
        }
        seen += .25;
        if (!parts && (unlocked || seen >= WAIT)) create();
    }, 250);
})();