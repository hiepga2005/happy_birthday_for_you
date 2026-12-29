(() => {
    // Sửa danh sách bài hát ở đây
    const SONGS = [
        { title: 'Happy Birthday to You', artist: 'Ca sĩ 2', src: 'music/hpbd.mp3' },
        { title: 'Người đầu tiên', artist: 'Ca sĩ 1', src: 'music/nguoi_dau_tien.mp3' },
        { title: 'Từng ngày yêu em', artist: 'Ca sĩ 2', src: 'music/tung_ngay_yeu_em.mp3' },
        { title: 'CHỜ CHÚT', artist: 'Ca sĩ 3', src: 'music/cho_chut.mp3' },
        { title: 'Yêu 5', artist: 'Ca sĩ 2', src: 'music/yeu_nam.mp3' },
    ];

    const style = document.createElement('style');
    style.textContent = `
    .di{position:fixed;top:calc(env(safe-area-inset-top,0px) + 10px);left:50%;translate:-50% 0;z-index:20;width:190px;height:38px;overflow:hidden;background:#000;color:#fff;border-radius:22px;box-shadow:0 8px 24px #0006;font-family:system-ui,sans-serif;transition:width .45s cubic-bezier(.3,1.3,.5,1),height .45s cubic-bezier(.3,1.3,.5,1),border-radius .45s}
    .di.open{width:min(92vw,360px);height:min(330px,80vh);border-radius:36px}
    .di button{border:0;background:none;color:inherit;font:inherit;cursor:pointer}
    .di-head{display:flex;align-items:center;gap:10px;height:38px;padding:0 10px;cursor:pointer}
    .di.open .di-head{height:68px;padding:0 20px}
    .di-disc{flex:none;width:24px;height:24px;border-radius:50%;display:grid;place-items:center;font-size:13px;background:linear-gradient(135deg,#ff7fb0,#8f7cff);animation:di-spin 4s linear infinite paused}
    .di.open .di-disc{width:42px;height:42px;font-size:20px}
    .di.playing .di-disc{animation-play-state:running}
    .di-info{flex:1;min-width:0;font-size:12px;white-space:nowrap;overflow:hidden}
    .di-info b,.di-info small{display:block;overflow:hidden;text-overflow:ellipsis}
    .di-info small{display:none;color:#aaa}
    .di.open .di-info{font-size:15px}
    .di.open .di-info small{display:block}
    .di-wave{display:flex;align-items:center;gap:2px;height:20px}
    .di-wave i{width:3px;height:4px;border-radius:3px;background:#ff8fc0}
    .di.playing .di-wave i{animation:di-wave .9s ease-in-out infinite alternate}
    .di-body{padding:0 18px}
    .di input{width:100%;accent-color:#ff8fc0}
    .di-ctrl{display:flex;justify-content:center;gap:34px;margin:4px 0 8px}
    .di-ctrl button{font-size:24px}
    .di-list{max-height:140px;overflow-y:auto}
    .di-list button{display:block;width:100%;text-align:left;padding:10px 12px;border-radius:14px;font-size:14px}
    .di-list button.on{background:#ffffff22;color:#ff9fca}
    @keyframes di-wave{to{height:20px}}
    @keyframes di-spin{to{rotate:360deg}}
  `;
    document.head.appendChild(style);

    const box = document.createElement('div');
    box.className = 'di';
    box.innerHTML = `
    <div class="di-head">
      <span class="di-disc">♪</span>
      <span class="di-info"><b></b><small></small></span>
      <span class="di-wave">${'<i></i>'.repeat(6)}</span>
    </div>
    <div class="di-body">
      <input type="range" min="0" max="100" value="0" aria-label="Tiến trình bài hát">
      <div class="di-ctrl">
        <button data-a="prev" aria-label="Bài trước">⏮</button>
        <button data-a="play" aria-label="Phát hoặc dừng">▶️</button>
        <button data-a="next" aria-label="Bài tiếp">⏭</button>
      </div>
      <div class="di-list"></div>
    </div>`;
    document.body.appendChild(box);
    box.querySelectorAll('.di-wave i').forEach((bar, i) => bar.style.animationDelay = `-${i * .23}s`);

    const q = s => box.querySelector(s);
    const audio = new Audio();
    audio.volume = 0;
    let current = 0;

    const TARGET_VOLUME = 0.3; // Âm lượng tối đa (30%)
    const FADE_DURATION = 6000; // Thời gian tăng âm lượng (6 giây)

    let fadeTimer = null;

    function fadeIn() {
        clearInterval(fadeTimer);

        audio.volume = 0;

        const steps = 50;
        const interval = FADE_DURATION / steps;
        let step = 0;

        fadeTimer = setInterval(() => {
            step++;

            audio.volume = Math.min(
                TARGET_VOLUME,
                TARGET_VOLUME * step / steps
            );

            if (step >= steps) {
                clearInterval(fadeTimer);
                fadeTimer = null;
            }
        }, interval);
    }

    const items = SONGS.map((song, i) => {
        const b = document.createElement('button');
        b.textContent = `${i + 1}. ${song.title} · ${song.artist}`;
        b.onclick = () => { load(i); play(); };
        q('.di-list').appendChild(b);
        return b;
    });

    function load(i) {
        current = (i + SONGS.length) % SONGS.length;
        audio.src = SONGS[current].src;
        q('.di-info b').textContent = SONGS[current].title;
        q('.di-info small').textContent = SONGS[current].artist;
        items.forEach((b, n) => b.classList.toggle('on', n === current));
    }
    const play = () => {
        audio.play().then(() => {
            fadeIn();
        }).catch(err => {
            console.log('Không phát được:', err);
        });
    };

    audio.onplay = () => { box.classList.add('playing'); q('[data-a=play]').textContent = '⏸️'; };
    audio.onpause = () => { box.classList.remove('playing'); q('[data-a=play]').textContent = '▶️'; };
    audio.onended = () => { load(current + 1); play(); };
    audio.ontimeupdate = () => q('input').value = audio.currentTime / audio.duration * 100 || 0;
    q('input').oninput = e => {
        if (audio.duration) audio.currentTime = e.target.value / 100 * audio.duration;
    };

    q('[data-a=prev]').onclick = () => { load(current - 1); play(); };
    q('[data-a=next]').onclick = () => { load(current + 1); play(); };
    q('[data-a=play]').onclick = () => audio.paused ? play() : audio.pause();

    // Chạm vào đảo để mở/thu, chạm ra ngoài để thu lại
    q('.di-head').onclick = () => box.classList.toggle('open');
    document.addEventListener('pointerdown', e => {
        if (!box.contains(e.target)) box.classList.remove('open');
    });

    load(0);
    document.getElementById('openBtn').addEventListener('click', play);
})();