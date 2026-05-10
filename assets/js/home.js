// ===== KONFIGURASI =====
const NOMOR_WA1 = '628567844955';
const NOMOR_WA2 = '6285169938118';

// ===== DATA MENU =====
const menuData = [
  // KUNIR
  { img: 'assets/images/menu/Kunir Murni.jpeg',      desc: 'Kunir Murni',        price: 'Rp. 8.000',  kategori: 'Kunir' },
  { img: 'assets/images/menu/Dimsum.png',             desc: 'Kunir Gula',         price: 'Rp. 8.000',  kategori: 'Kunir' },
  { img: 'assets/images/menu/MieHompipa.jpeg',        desc: 'Kunir Kencur',       price: 'Rp. 8.000',  kategori: 'Kunir' },
  { img: 'assets/images/menu/Kunir Asem.jpeg',        desc: 'Kunir Asem',         price: 'Rp. 8.000',  kategori: 'Kunir' },
  { img: 'assets/images/menu/MieSuit.png',            desc: 'Kunir Asem Sirih',   price: 'Rp. 8.000',  kategori: 'Kunir' },
  { img: 'assets/images/menu/Kunir Asem Lemon.jpeg',  desc: 'Kunir Asem Lemon',   price: 'Rp. 8.000',  kategori: 'Kunir' },
  // JAHE
  { img: 'assets/images/menu/Jahe Kencur.jpeg',       desc: 'Jahe Kencur',        price: 'Rp. 8.000',  kategori: 'Jahe' },
  { img: 'assets/images/menu/Jahe Rempah.jpeg',       desc: 'Jahe Rempah',        price: 'Rp. 8.000',  kategori: 'Jahe' },
  { img: 'assets/images/menu/esptekumpey.jpeg',       desc: 'Jahe Lemon',         price: 'Rp. 8.000',  kategori: 'Jahe' },
  // OTHER
  { img: 'assets/images/menu/Beras Kencur.jpeg',      desc: 'Beras Kencur',       price: 'Rp. 8.000',  kategori: 'Other' },
  { img: 'assets/images/menu/esTeh.jpg',              desc: 'Gula Asem',          price: 'Rp. 8.000',  kategori: 'Other' },
  { img: 'assets/images/menu/Empon Empon.png',        desc: 'Empon Empon',        price: 'Rp. 8.000',  kategori: 'Other' },
  { img: 'assets/images/menu/Rimpang.png',            desc: 'Rimpang',            price: 'Rp. 8.000',  kategori: 'Other' },
  { img: 'assets/images/menu/milo.jpg',               desc: 'Uyup Uyup',          price: 'Rp. 8.000',  kategori: 'Other' },
  { img: 'assets/images/menu/Paitan.jpeg',            desc: 'Paitan',             price: 'Rp. 8.000',  kategori: 'Other' },
  { img: 'assets/images/menu/Temulawak.png',          desc: 'Temulawak',          price: 'Rp. 8.000',  kategori: 'Other' },
  { img: 'assets/images/menu/Bunga Telang.jpeg',     desc: 'Bunga Telang',       price: 'Rp. 8.000',  kategori: 'Other' },
  { img: 'assets/images/menu/thaiTea.jpg',            desc: 'Rosela',             price: 'Rp. 8.000',  kategori: 'Other' },
  { img: 'assets/images/menu/vanilalatte.jpg',        desc: 'Seroja',             price: 'Rp. 8.000',  kategori: 'Other' },
  { img: 'assets/images/menu/Lemonade.jpeg',          desc: 'Lemonade',           price: 'Rp. 8.000',  kategori: 'Other' },
];

// ===== DATA REVIEW =====
const reviewData = [
  { nama: 'Andi S.',     bintang: 5, komentar: 'Kunir Asem-nya segar banget, cocok diminum pagi hari. Badan jadi lebih fit!' },
  { nama: 'Rina W.',     bintang: 5, komentar: 'Jahe Rempah favorit saya, hangat dan bikin badan segar. Pasti pesan lagi!' },
  { nama: 'Budi P.',     bintang: 4, komentar: 'Harga terjangkau, rasa autentik. Beras Kencur-nya recommended banget.' },
  { nama: 'Sari M.',     bintang: 5, komentar: 'Pesan via WA gampang banget, langsung direspon. Jamu Bunga Telang-nya cantik dan enak!' },
  { nama: 'Doni K.',     bintang: 4, komentar: 'Empon Empon juara, rasanya khas dan menyehatkan. Cocok buat imunitas.' },
  { nama: 'Lestari A.', bintang: 5, komentar: 'Jamu herbal terbaik! Rosela dan Seroja-nya unik, segar, dan bikin nagih.' },
];

// ===== RENDER MENU (per kategori) =====
function renderMenu() {
  const grid = document.getElementById('menu-grid');
  if (!grid) return;

  const kategori = ['Kunir', 'Jahe', 'Other'];
  const labelMap = { Kunir: '🌿 Kunir', Jahe: '🫚 Jahe', Other: '🌸 Lainnya' };

  grid.innerHTML = kategori.map(kat => {
    const items = menuData.filter(m => m.kategori === kat);
    const cards = items.map((item, i) => {
      const idx = menuData.indexOf(item);
      return `
        <div class="menu-item">
          <div class="menu-img"><img src="${item.img}" alt="${item.desc}"/></div>
          <h5>${item.desc}</h5>
          <p>${item.price}</p>
          <button onclick="openModal(${idx})" class="btn btn-lihat">Lihat</button>
        </div>
      `;
    }).join('');
    return `
      <div class="menu-kategori">
        <h3 class="menu-kat-label">${labelMap[kat]}</h3>
        <div class="menu-kat-grid">${cards}</div>
      </div>
    `;
  }).join('');
}

// ===== MODAL PRODUK =====
function openModal(idx) {
  const item = menuData[idx];
  document.getElementById('modal-img').src       = item.img;
  document.getElementById('modal-img').alt       = item.desc;
  document.getElementById('modal-nama').textContent     = item.desc;
  document.getElementById('modal-price').textContent    = item.price;
  document.getElementById('modal-kategori').textContent = item.kategori;

  const pesan = encodeURIComponent(`Halo, saya ingin memesan *${item.desc}* (${item.price}). Apakah tersedia?`);
  document.getElementById('modal-wa1').href = `https://wa.me/${NOMOR_WA1}?text=${pesan}`;
  document.getElementById('modal-wa2').href = `https://wa.me/${NOMOR_WA2}?text=${pesan}`;

  document.getElementById('modal-overlay').classList.add('show');
  document.body.style.overflow = 'hidden';
}

function closeModalBtn() {
  document.getElementById('modal-overlay').classList.remove('show');
  document.body.style.overflow = '';
}

function closeModal(e) {
  if (e.target === document.getElementById('modal-overlay')) closeModalBtn();
}

// ===== RENDER REVIEW =====
function renderReview() {
  const grid = document.getElementById('review-grid');
  if (!grid) return;
  grid.innerHTML = reviewData.map(r => {
    const bintang = '⭐'.repeat(r.bintang);
    return `
      <div class="review-card">
        <div class="review-stars">${bintang}</div>
        <p class="review-text">"${r.komentar}"</p>
        <p class="review-nama">— ${r.nama}</p>
      </div>
    `;
  }).join('');
}

// ===== TOMBOL WA UTAMA =====
function setupWAButton() {
  const btn = document.getElementById('wa-btn');
  if (!btn) return;
  const pesan = encodeURIComponent('Halo, saya ingin memesan. Boleh lihat menu lengkapnya?');
  btn.href = `https://wa.me/${NOMOR_WA1}?text=${pesan}`;
}

// ===== SLIDESHOW =====
let currentSlide = 0;
const slides = document.querySelectorAll ? null : null; // diinit di DOMContentLoaded

function initSlideshow() {
  const slides = document.querySelectorAll('.slide');
  const dotsContainer = document.getElementById('slide-dots');
  if (!slides.length || !dotsContainer) return;

  // buat dots
  slides.forEach((_, i) => {
    const dot = document.createElement('span');
    dot.className = 'dot' + (i === 0 ? ' active' : '');
    dot.onclick = () => goToSlide(i);
    dotsContainer.appendChild(dot);
  });

  // auto slide setiap 4 detik
  setInterval(() => changeSlide(1), 4000);
}

function goToSlide(n) {
  const slides = document.querySelectorAll('.slide');
  const dots = document.querySelectorAll('.dot');
  slides[currentSlide].classList.remove('active');
  dots[currentSlide].classList.remove('active');
  currentSlide = (n + slides.length) % slides.length;
  slides[currentSlide].classList.add('active');
  dots[currentSlide].classList.add('active');
}

function changeSlide(dir) {
  const slides = document.querySelectorAll('.slide');
  goToSlide(currentSlide + dir);
}

// ===== INIT =====
document.addEventListener('DOMContentLoaded', () => {
  initSlideshow();
  renderMenu();
  renderReview();
  setupWAButton();
});
