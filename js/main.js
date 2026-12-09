/* =========================================================
   Amalo Tattoo — скрипти
   1. Мобільне меню (бургер)
   2. Згортання / розгортання галереї
   3. Лайтбокс — перегляд фото на весь екран
   Без JS сайт теж працює: меню видно завжди, галерея відкрита,
   фото відкриваються як звичайні посилання.
   ========================================================= */

/* ---------- 1. Мобільне меню ---------- */
const navToggle = document.querySelector('.nav-toggle');
const siteNav = document.getElementById('site-nav');

function setMenuOpen(isOpen) {
  navToggle.setAttribute('aria-expanded', String(isOpen));
  siteNav.classList.toggle('is-open', isOpen);
}

navToggle.addEventListener('click', () => {
  setMenuOpen(navToggle.getAttribute('aria-expanded') !== 'true');
});

// Закриваємо меню після переходу за пунктом
siteNav.addEventListener('click', (event) => {
  if (event.target.closest('a')) setMenuOpen(false);
});

// Закриваємо меню клавішею Esc
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && siteNav.classList.contains('is-open')) {
    setMenuOpen(false);
    navToggle.focus();
  }
});

/* ---------- 2. Згортання галереї ---------- */
const galleryToggle = document.querySelector('.gallery-toggle');
const gallery = document.getElementById('gallery');

// За замовчуванням (з JS) галерея згорнута, щоб не займати місце
gallery.hidden = true;

galleryToggle.addEventListener('click', () => {
  const willOpen = gallery.hidden;
  gallery.hidden = !willOpen;
  galleryToggle.setAttribute('aria-expanded', String(willOpen));
  // Тексти кнопки — у data-атрибутах в HTML (зручно перекладати)
  galleryToggle.textContent = willOpen
    ? galleryToggle.dataset.labelClose
    : galleryToggle.dataset.labelOpen;
});

/* ---------- 3. Лайтбокс ---------- */
const lightbox = document.getElementById('lightbox');
const lightboxImg = lightbox.querySelector('.lightbox-img');
const galleryLinks = Array.from(gallery.querySelectorAll('.gallery-item'));
let currentIndex = 0;

// Показати фото з номером index (по колу: після останнього — перше)
function showImage(index) {
  currentIndex = (index + galleryLinks.length) % galleryLinks.length;
  const link = galleryLinks[currentIndex];
  lightboxImg.src = link.href;
  lightboxImg.alt = link.querySelector('img').alt;
}

function openLightbox(index) {
  showImage(index);
  lightbox.showModal(); // модальне вікно: фокус усередині, Esc закриває
}

function closeLightbox() {
  lightbox.close();
}

// Повертаємо фокус на фото, з якого відкрили (зручно для клавіатури)
lightbox.addEventListener('close', () => {
  galleryLinks[currentIndex].focus();
});

galleryLinks.forEach((link, index) => {
  link.addEventListener('click', (event) => {
    event.preventDefault(); // замість переходу на файл — відкриваємо лайтбокс
    openLightbox(index);
  });
});

lightbox.querySelector('.lightbox-close').addEventListener('click', closeLightbox);
lightbox.querySelector('.lightbox-prev').addEventListener('click', () => showImage(currentIndex - 1));
lightbox.querySelector('.lightbox-next').addEventListener('click', () => showImage(currentIndex + 1));

// Стрілки на клавіатурі гортають фото
lightbox.addEventListener('keydown', (event) => {
  if (event.key === 'ArrowLeft') showImage(currentIndex - 1);
  if (event.key === 'ArrowRight') showImage(currentIndex + 1);
});

// Свайп вліво/вправо на телефоні гортає фото
let touchStartX = null;
lightbox.addEventListener('touchstart', (event) => {
  touchStartX = event.touches[0].clientX;
}, { passive: true });
lightbox.addEventListener('touchend', (event) => {
  if (touchStartX === null) return;
  const deltaX = event.changedTouches[0].clientX - touchStartX;
  if (Math.abs(deltaX) > 50) showImage(currentIndex + (deltaX < 0 ? 1 : -1));
  touchStartX = null;
});

// Клік по темному фону (не по фото чи кнопках) закриває лайтбокс
lightbox.addEventListener('click', (event) => {
  if (event.target === lightbox) closeLightbox();
});

/* ---------- Поточний рік у футері ---------- */
document.getElementById('year').textContent = new Date().getFullYear();
