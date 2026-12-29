(() => {
    // SỬA NGÀY SINH ĐÚNG Ở ĐÂY (ngày, tháng, năm)
    const ANSWER = { day: 31, month: 12, year: 2005 };

    const style = document.createElement('style');
    style.textContent = `
    .gate{position:fixed;inset:0;z-index:30;display:flex;align-items:center;justify-content:center;background:#ffdedd99;backdrop-filter:blur(6px);-webkit-backdrop-filter:blur(6px);font-family:system-ui,sans-serif;color:#7a3a58;transition:opacity .8s}
    .gate.done{opacity:0;pointer-events:none}
    .gate form{width:min(88vw,340px);padding:28px 22px;text-align:center;background:#fffaf8;border-radius:26px;box-shadow:0 20px 50px #a0507040}
    .gate h2{margin:0 0 6px;font-size:22px}
    .gate p{margin:0 0 16px;font-size:14px;min-height:20px}
    .gate input{width:100%;min-width:0;padding:12px;font-size:16px;text-align:center;border:2px solid #f2c4d0;border-radius:14px;outline:none;color:inherit;background:#fff}
    .gate input:focus{border-color:#e8628a}
    .gate .date{display:grid;grid-template-columns:1fr 1fr 1.5fr;gap:8px;margin:12px 0 16px}
    .gate button{width:100%;padding:13px;border:0;border-radius:99px;background:#e8628a;color:#fff;font-size:16px;font-weight:700;cursor:pointer}
  `;
    document.head.appendChild(style);

    const gate = document.createElement('div');
    gate.className = 'gate';
    gate.innerHTML = `
    <form autocomplete="off">
      <h2>Bí mật nho nhỏ 💌</h2>
      <p id="gateMsg">Cho mình biết ngày năm sinh của bạn nhóo</p>
      <input id="gName" placeholder="Tên của bạn là gì nào" required>
      <div class="date">
        <input id="gDay" inputmode="numeric" maxlength="2" placeholder="Ngày" aria-label="Ngày sinh" required>
        <input id="gMonth" inputmode="numeric" maxlength="2" placeholder="Tháng" aria-label="Tháng sinh" required>
        <input id="gYear" inputmode="numeric" maxlength="4" placeholder="Năm" aria-label="Năm sinh" required>
      </div>
      <button>Mở thư nè</button>
    </form>`;
    document.body.appendChild(gate);

    const q = id => gate.querySelector('#' + id);
    const form = gate.querySelector('form');
    const boxes = [q('gDay'), q('gMonth'), q('gYear')];

    // Chỉ nhận số, gõ đủ thì tự nhảy sang ô tiếp theo
    boxes.forEach((box, i) => box.oninput = () => {
        box.value = box.value.replace(/\D/g, '');
        if (box.value.length === box.maxLength && boxes[i + 1]) boxes[i + 1].focus();
    });

    form.onsubmit = e => {
        e.preventDefault();
        const [day, month, year] = boxes.map(b => Number(b.value));

        if (day === ANSWER.day && month === ANSWER.month && year === ANSWER.year) {
            q('gateMsg').textContent = `Chào ${q('gName').value.trim()}, mời bạn mở thư ♥`;
            document.activeElement.blur();
            setTimeout(() => gate.classList.add('done'), 1200);
            setTimeout(() => gate.remove(), 2100);
        } else {
            q('gateMsg').textContent = 'Chưa đúng rồi, thử lại nhé 🥺';
            form.animate(
                [0, -12, 12, -8, 8, 0].map(x => ({ transform: `translateX(${x}px)` })),
                { duration: 450 }
            );
        }
    };
})();