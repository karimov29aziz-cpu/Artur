/* =============================================
   VIDEO EDITOR PORTFOLIO — JavaScript
   =============================================
   1. Custom Cursor (Glow Effect)
   2. Scroll Animations (Intersection Observer)
   3. Navbar Show/Hide on Scroll
   4. Navbar Glassmorphism on Scroll
   5. Mobile Menu Toggle
   6. Smooth Scroll for Anchor Links
   7. Contact Form Handler
   ============================================= */


// =============================================
// 1. CUSTOM CURSOR (GLOW EFFECT)
// =============================================

const cursorGlow = document.getElementById('cursorGlow');
const cursorDot = document.getElementById('cursorDot');

// Позиция мыши
let mouseX = 0;
let mouseY = 0;

// Текущая позиция glow (для плавного следования с задержкой)
let glowX = 0;
let glowY = 0;

// Элементы, при наведении на которые курсор увеличивается
const hoverTargets = document.querySelectorAll(
  'a, button, .portfolio-card, .skill-card, .stat, .social-link, .form-input, textarea, input'
);

/**
 * Обновляем позицию курсора при движении мыши
 */
document.addEventListener('mousemove', (e) => {
  mouseX = e.clientX;
  mouseY = e.clientY;

  // Показываем курсор после первого движения
  cursorGlow.classList.add('is-visible');

  // Точка следует мгновенно
  cursorDot.style.left = `${mouseX}px`;
  cursorDot.style.top = `${mouseY}px`;
});

/**
 * Плавное следование glow за мышкой (requestAnimationFrame)
 */
function animateCursor() {
  // Линейная интерполяция для плавности (lag эффект)
  glowX += (mouseX - glowX) * 0.12;
  glowY += (mouseY - glowY) * 0.12;

  cursorGlow.style.left = `${glowX}px`;
  cursorGlow.style.top = `${glowY}px`;

  requestAnimationFrame(animateCursor);
}

// Запускаем анимацию курсора
animateCursor();

/**
 * Увеличение курсора при наведении на интерактивные элементы
 */
hoverTargets.forEach((target) => {
  target.addEventListener('mouseenter', () => {
    cursorGlow.classList.add('is-hover');
    cursorDot.classList.add('is-hover');
  });

  target.addEventListener('mouseleave', () => {
    cursorGlow.classList.remove('is-hover');
    cursorDot.classList.remove('is-hover');
  });
});


// =============================================
// 2. SCROLL ANIMATIONS (INTERSECTION OBSERVER)
// =============================================

/**
 * Настройки наблюдателя:
 * - threshold: 0.1 (10% элемента видно)
 * - rootMargin: ускоряет появление чуть раньше
 */
const observerOptions = {
  root: null,
  rootMargin: '0px 0px -60px 0px',
  threshold: 0.1,
};

/**
 * Callback при появлении элемента в области видимости
 */
const handleIntersection = (entries, observer) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('is-visible');
      // Перестаём наблюдать после появления (одноразовая анимация)
      observer.unobserve(entry.target);
    }
  });
};

// Создаём наблюдатель
const scrollObserver = new IntersectionObserver(
  handleIntersection,
  observerOptions
);

// Наблюдаем за всеми элементами с классом .animate-on-scroll
document.querySelectorAll('.animate-on-scroll').forEach((el) => {
  scrollObserver.observe(el);
});


// =============================================
// 3. NAVBAR SHOW/HIDE ON SCROLL
// =============================================

const navbar = document.getElementById('navbar');
let lastScrollY = 0;
let ticking = false;

/**
 * Скрываем/показываем navbar при скролле
 * - Скролл вниз → скрываем
 * - Скролл вверх → показываем
 */
function handleNavbarScroll() {
  const currentScrollY = window.scrollY;

  // Добавляем glassmorphism после 50px скролла
  if (currentScrollY > 50) {
    navbar.classList.add('is-scrolled');
  } else {
    navbar.classList.remove('is-scrolled');
  }

  // Определяем направление скролла
  if (currentScrollY > lastScrollY && currentScrollY > 100) {
    // Скролл вниз — скрываем
    navbar.classList.add('is-hidden');
  } else {
    // Скролл вверх — показываем
    navbar.classList.remove('is-hidden');
  }

  lastScrollY = currentScrollY;
  ticking = false;
}

window.addEventListener('scroll', () => {
  if (!ticking) {
    requestAnimationFrame(handleNavbarScroll);
    ticking = true;
  }
});


// =============================================
// 4. MOBILE MENU TOGGLE
// =============================================

const burger = document.getElementById('burger');
const mobileMenu = document.getElementById('mobileMenu');
const mobileLinks = mobileMenu.querySelectorAll('.navbar__mobile-link');

/**
 * Открытие/закрытие мобильного меню
 */
burger.addEventListener('click', () => {
  const isOpen = mobileMenu.classList.toggle('is-open');
  burger.classList.toggle('is-active');

  // Блокируем скролл при открытом меню
  document.body.style.overflow = isOpen ? 'hidden' : '';
});

// Закрываем меню при клике на ссылку
mobileLinks.forEach((link) => {
  link.addEventListener('click', () => {
    mobileMenu.classList.remove('is-open');
    burger.classList.remove('is-active');
    document.body.style.overflow = '';
  });
});


// =============================================
// 5. SMOOTH SCROLL FOR ANCHOR LINKS
// =============================================

/**
 * Плавный скролл для всех якорных ссылок
 * (CSS scroll-behavior: smooth может не работать во всех браузерах)
 */
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();

    const targetId = this.getAttribute('href');
    const targetEl = document.querySelector(targetId);

    if (targetEl) {
      // Учитываем высоту navbar
      const navbarHeight = navbar.offsetHeight;
      const targetPosition = targetEl.getBoundingClientRect().top + window.scrollY - navbarHeight;

      window.scrollTo({
        top: targetPosition,
        behavior: 'smooth',
      });
    }
  });
});


// =============================================
// 6. CONTACT FORM HANDLER
// =============================================

const contactForm = document.getElementById('contactForm');

contactForm.addEventListener('submit', function (e) {
  e.preventDefault();

  // Получаем кнопку отправки
  const submitBtn = this.querySelector('button[type="submit"]');
  const originalText = submitBtn.querySelector('span').textContent;

  // Показываем состояние отправки
  submitBtn.querySelector('span').textContent = 'Sending...';
  submitBtn.disabled = true;
  submitBtn.style.opacity = '0.7';

  // Имитация отправки (замените на реальный fetch/API вызов)
  setTimeout(() => {
    submitBtn.querySelector('span').textContent = 'Message Sent ✓';
    submitBtn.style.background = '#059669';
    submitBtn.style.boxShadow = '0 0 20px rgba(5, 150, 105, 0.3)';

    // Очищаем форму
    this.reset();

    // Возвращаем кнопку в исходное состояние
    setTimeout(() => {
      submitBtn.querySelector('span').textContent = originalText;
      submitBtn.disabled = false;
      submitBtn.style.opacity = '1';
      submitBtn.style.background = '';
      submitBtn.style.boxShadow = '';
    }, 3000);
  }, 1500);
});


// =============================================
// 7. PARALLAX EFFECT FOR HERO GLOW (OPTIONAL)
// =============================================

/**
 * Лёгкий параллакс для фоновых свечений в Hero
 */
const heroGlows = document.querySelectorAll('.hero__glow');

window.addEventListener('scroll', () => {
  if (window.innerWidth > 768) {
    const scrollY = window.scrollY;
    heroGlows.forEach((glow, index) => {
      const speed = index === 0 ? 0.3 : 0.2;
      glow.style.transform = `translateY(${scrollY * speed}px)`;
    });
  }
});


// =============================================
// 8. ACTIVE NAV LINK ON SCROLL
// =============================================

const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.navbar__link');

/**
 * Подсвечиваем активный пункт навигации
 * в зависимости от текущего раздела
 */
function highlightNavLink() {
  const scrollY = window.scrollY + 200;

  sections.forEach((section) => {
    const sectionTop = section.offsetTop;
    const sectionHeight = section.offsetHeight;
    const sectionId = section.getAttribute('id');

    if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
      navLinks.forEach((link) => {
        link.style.color = '';
        if (link.getAttribute('href') === `#${sectionId}`) {
          link.style.color = 'var(--accent-light)';
        }
      });
    }
  });
}

window.addEventListener('scroll', () => {
  requestAnimationFrame(highlightNavLink);
});


// =============================================
// INIT — проверяем, что DOM загружен
// =============================================

document.addEventListener('DOMContentLoaded', () => {
  console.log('🎬 Video Editor Portfolio loaded successfully');
});