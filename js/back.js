(() => {
    const birthday = document.querySelector('.birthday');
    const scene = document.querySelector('.cake-scene');
    const blow = scene.querySelector('.blow');
    const space = [...document.querySelectorAll('body > canvas')].pop();

    const btn = document.createElement('button');
    btn.textContent = '↩ Xem lại';
    btn.style.cssText = 'position:fixed;top:14px;left:10px;z-index:19;border:0;border-radius:99px;padding:8px 12px;background:#fffd;color:#8c2f55;font:600 13px system-ui,sans-serif;box-shadow:0 4px 12px #0003;cursor:pointer;display:none';
    document.body.appendChild(btn);

    // Chỉ hiện nút sau khi đã mở thư
    setInterval(() => {
        btn.style.display = $('envelope').classList.contains('open') ? 'block' : 'none';
    }, 200);

    // Đưa màn bánh về lúc chưa thổi nến
    function resetCake() {
        scene.classList.remove('show', 'blown');
        scene.querySelectorAll(':scope > span, :scope > b').forEach(e => e.remove());
        scene.querySelectorAll('button').forEach(e => e !== blow && e.remove());
        scene.querySelector('.who').textContent = BIRTHDAY.name;
        scene.appendChild(blow);
    }

    btn.onclick = () => {
        if (space.style.visibility === 'visible') {        // 3D → bánh
            space.style.opacity = 0;
            space.style.visibility = 'hidden';
            resetCake();
            scene.classList.add('show');
        } else if (scene.classList.contains('show')) {     // bánh → sinh nhật
            resetCake();
            birthday.classList.add('show');
        } else if (birthday.classList.contains('show')) {  // sinh nhật → lời chúc
            birthday.classList.remove('show');
            Garden.play(() => { });
            $('message').classList.add('show');
            $('again').onclick = () => {
                $('message').classList.remove('show');
                Garden.stop();
                birthday.classList.add('show');
            };
        } else {                                           // lời chúc → phong bì
            timers.forEach(clearTimeout);
            Garden.stop();
            $('message').classList.remove('show');
            $('envelope').classList.remove('open', 'show-letter', 'zoom', 'gone');
            $('openBtn').classList.remove('hide');
        }
    };
})();