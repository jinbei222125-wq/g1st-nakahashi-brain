// スクロール連動のフェード / スライドイン
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.16 },
);

document
  .querySelectorAll('.reveal, .reveal-left, .reveal-right')
  .forEach((el) => revealObserver.observe(el));

// 数字カウンター
function animateCounter(el) {
  const target = Number(el.getAttribute('data-target') || '0');
  if (!target) return;
  let current = 0;
  const duration = 900;
  const start = performance.now();

  function tick(now) {
    const progress = Math.min((now - start) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    current = Math.floor(target * eased);
    el.textContent = current.toString();
    if (progress < 1) {
      requestAnimationFrame(tick);
    } else {
      el.textContent = target.toString();
    }
  }

  requestAnimationFrame(tick);
}

const counterObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        counterObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.5 },
);

document.querySelectorAll('[data-counter]').forEach((el) => counterObserver.observe(el));

// パララックス（軽量版）
const parallaxEls = Array.from(document.querySelectorAll('[data-parallax]'));

function onScroll() {
  const y = window.scrollY || window.pageYOffset;
  parallaxEls.forEach((el) => {
    const speed = Number(el.getAttribute('data-speed') || '0.3');
    const offset = y * speed * -0.4;
    el.style.transform = `translate3d(0, ${offset}px, 0)`;
  });
}

window.addEventListener('scroll', onScroll, { passive: true });

// スクロール連動フェード / スライドイン
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  },
  {
    threshold: 0.16,
  },
);

document.querySelectorAll('.reveal, .reveal-left, .reveal-right').forEach((el) => {
  observer.observe(el);
});

// 数字カウンター
function animateCounter(el) {
  const target = Number(el.getAttribute('data-target') || '0');
  if (!target) return;
  let current = 0;
  const duration = 900;
  const start = performance.now();

  function tick(now) {
    const progress = Math.min((now - start) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    current = Math.floor(target * eased);
    el.textContent = current.toString();
    if (progress < 1) {
      requestAnimationFrame(tick);
    } else {
      el.textContent = target.toString();
    }
  }

  requestAnimationFrame(tick);
}

const counterObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        counterObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.5 },
);

document.querySelectorAll('[data-counter]').forEach((el) => counterObserver.observe(el));

// パララックス（軽量版）
const parallaxElements = Array.from(document.querySelectorAll('[data-parallax]'));

function onScroll() {
  const scrollY = window.scrollY || window.pageYOffset;
  parallaxElements.forEach((el) => {
    const speed = Number(el.getAttribute('data-speed') || '0.3');
    const offset = scrollY * speed;
    el.style.transform = `translate3d(0, ${offset * -0.4}px, 0)`;
  });
}

window.addEventListener('scroll', onScroll, { passive: true });


