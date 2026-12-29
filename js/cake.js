(() => {
    const birthday = document.querySelector('.birthday');

    const next = document.createElement('button');
    next.className = 'next-btn';
    next.textContent = 'Tiếp tục xem nhé ♥';
    birthday.appendChild(next);

    const scene = document.createElement('section');
    scene.className = 'cake-scene';
    scene.innerHTML = `
    <div class="cake">
      <div class="candles"><i></i><i></i><i></i></div>
      <div class="tier top"></div>
      <div class="tier bottom"></div>
      <div class="plate"></div>
    </div>
    <h2>Happy Birthday!</h2>
    <p class="who"></p>
    <button class="blow">Ước đi rồi thổi nến 🌬️</button>`;
    document.body.appendChild(scene);
    scene.querySelector('.who').textContent = BIRTHDAY.name;

    function confetti() {
        const colors = ['#ff7fa5', '#ffd91a', '#7fb2ff', '#c9a4f2', '#fff'];
        for (let i = 0; i < 90; i++) {
            const c = document.createElement('b');
            c.style.background = colors[i % colors.length];
            scene.appendChild(c);
            const x = (Math.random() - .5) * innerWidth * 1.1;
            const y = -Math.random() * innerHeight * .5;
            c.animate([
                { transform: 'translate(0,0) rotate(0)', opacity: 1 },
                { transform: `translate(${x * .7}px,${y}px) rotate(360deg)`, opacity: 1, offset: .35 },
                { transform: `translate(${x}px,${innerHeight * .6}px) rotate(900deg)`, opacity: 0 }
            ], { duration: 2200 + Math.random() * 1500, easing: 'ease-out', fill: 'forwards' })
                .onfinish = () => c.remove();
        }
    }
    // Mưa bánh nhỏ, rơi chậm và xoay nhẹ như hoa
    function cakeRain() {
        const sweets = ['🧁', '🍰', '🎂'];
        for (let i = 0; i < 24; i++) {
            const s = document.createElement('span');
            s.textContent = sweets[i % sweets.length];
            s.style.cssText = `position:absolute;top:-60px;left:${Math.random() * 92}%;font-size:${20 + Math.random() * 22}px;pointer-events:none;z-index:-1`;
            scene.appendChild(s);

            const sway = 20 + Math.random() * 35;
            s.animate([
                { transform: 'translate(0, 0) rotate(-20deg)' },
                { transform: `translate(${sway}px, 35vh) rotate(15deg)` },
                { transform: `translate(${-sway}px, 75vh) rotate(-15deg)` },
                { transform: 'translate(0, 115vh) rotate(20deg)' }
            ], {
                duration: 5000 + Math.random() * 4000,
                delay: Math.random() * 4000,
                iterations: Infinity
            });
        }
    }
    next.onclick = () => {
        birthday.classList.remove('show');
        scene.classList.add('show');
    };

    const blow = scene.querySelector('.blow');
    blow.onclick = () => {
        scene.classList.add('blown');
        scene.querySelector('.who').textContent = 'Mong mọi điều ước của em thành sự thật ♥';
        blow.remove();
        confetti();
        cakeRain();
        setTimeout(confetti, 900);
    };
})();