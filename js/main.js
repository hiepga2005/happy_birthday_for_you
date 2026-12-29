// Sự kiện: mở thư 3 giai đoạn, hiện lời chúc, xem lại
const $ = id => document.getElementById(id);
let timers = [];

$('title').textContent = CONFIG.title;
$('text').textContent = CONFIG.text;

$('openBtn').onclick = () => {
  if ($('envelope').classList.contains('open')) return;
  $('envelope').classList.add('open');                  // giai đoạn 2
  $('openBtn').classList.add('hide');
  timers = [
    setTimeout(() => $('envelope').classList.add('show-letter'), 1200),  // kéo thư lên
    setTimeout(() => $('envelope').classList.add('zoom'), 2600),         // phóng to thư
    setTimeout(() => Garden.play(() => $('message').classList.add('show')), 19000), // hoa nở
    setTimeout(() => $('envelope').classList.add('gone'), 20000)
  ];
};

$('again').onclick = () => {
  timers.forEach(clearTimeout);
  Garden.stop();
  $('message').classList.remove('show');
  $('envelope').classList.remove('open', 'show-letter', 'zoom', 'gone');
  $('openBtn').classList.remove('hide');
};

addEventListener('resize', Garden.resize);
