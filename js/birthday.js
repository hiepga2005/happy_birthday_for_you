// Sửa thông tin người được chúc ở đây
const BIRTHDAY = {
    name: 'Phạm Thị Hương Ly',
    date: '31 - 12',
    photos: ['images/anh1.jpg', 'images/anh2.jpg', 'images/anh3.jpg', 'images/anh4.jpg', 'images/anh6.jpg']
};

(() => {
    const balloons = '<i></i><i></i><i></i><i></i>';
    const box = document.createElement('section');
    box.className = 'birthday';
    box.innerHTML = `
    <div class="bd-title">
      <h2><span class="happy">Happy<b></b></span><span class="bday">Birthday</span></h2>
      <p class="pill">★<span id="bdDate"></span>★</p>
    </div>
    <div class="bd-person">
      <div class="balloons left">${balloons}</div>
      <div class="balloons right">${balloons}</div>
      <div class="circle"><img id="bdPhoto" alt="Ảnh người được chúc mừng"></div>
      <p class="pill">♥<span id="bdName"></span>♥</p>
    </div>`;
    document.body.appendChild(box);
    $('bdDate').textContent = BIRTHDAY.date;
    $('bdName').textContent = BIRTHDAY.name;

    const HOLD = 4000;  // thời gian mỗi ảnh đứng yên (ms)
    const FADE = 900;  // thời gian mờ đi và hiện lên (ms)
    const photo = $('bdPhoto');
    let index = 0;
    photo.onerror = () => console.log('Không tải được ảnh:', photo.src);
    function showPhoto() {
        photo.src = BIRTHDAY.photos[index];
        index = (index + 1) % BIRTHDAY.photos.length;

        const total = HOLD + FADE * 2;
        photo.animate(
            [
                { opacity: 0 },
                { opacity: 1, offset: FADE / total },        // hiện dần
                { opacity: 1, offset: 1 - FADE / total },    // đứng yên
                { opacity: 0 }                               // mờ dần
            ],
            { duration: total, fill: 'forwards' }
        ).onfinish = showPhoto;                          // chuyển ảnh tiếp theo
    }

    // Thay chức năng "Xem lại" cũ bằng màn sinh nhật
    $('again').onclick = () => {
        $('message').classList.remove('show');
        Garden.stop();
        box.classList.add('show');
        showPhoto();
        $('again').onclick = null;
    };
})();