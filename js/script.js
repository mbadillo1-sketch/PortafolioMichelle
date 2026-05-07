/* ================================================
   MichBall — script.js
================================================ */

document.addEventListener('DOMContentLoaded', () => {

  /* ---- Hero Slider ---- */
  const slides   = document.querySelectorAll('.slide');
  const dots     = document.querySelectorAll('.dot');
  const prevBtn  = document.getElementById('sliderPrev');
  const nextBtn  = document.getElementById('sliderNext');
  const INTERVAL = 5000;
  let current    = 0;
  let timer      = null;
  let isPaused   = false;

  function goTo(index) {
    slides[current].classList.remove('active');
    dots[current].classList.remove('active');
    dots[current].setAttribute('aria-selected', 'false');
    current = (index + slides.length) % slides.length;
    slides[current].classList.add('active');
    dots[current].classList.add('active');
    dots[current].setAttribute('aria-selected', 'true');
  }

  function next() { goTo(current + 1); }
  function prev() { goTo(current - 1); }

  function startTimer() {
    clearInterval(timer);
    timer = setInterval(() => { if (!isPaused) next(); }, INTERVAL);
  }

  nextBtn.addEventListener('click', () => { next(); startTimer(); });
  prevBtn.addEventListener('click', () => { prev(); startTimer(); });

  dots.forEach(dot => {
    dot.addEventListener('click', () => {
      goTo(parseInt(dot.dataset.index, 10));
      startTimer();
    });
  });

  const heroSection = document.querySelector('.hero');
  heroSection.addEventListener('mouseenter', () => { isPaused = true; });
  heroSection.addEventListener('mouseleave', () => { isPaused = false; });

  let touchStartX = 0;
  heroSection.addEventListener('touchstart', e => { touchStartX = e.touches[0].clientX; }, { passive: true });
  heroSection.addEventListener('touchend', e => {
    const diff = touchStartX - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 40) { diff > 0 ? next() : prev(); startTimer(); }
  }, { passive: true });

  document.addEventListener('keydown', e => {
    if (e.key === 'ArrowLeft')  { prev(); startTimer(); }
    if (e.key === 'ArrowRight') { next(); startTimer(); }
  });

  startTimer();

  /* ---- Hamburger ---- */
  const hamburger = document.getElementById('hamburger');
  const mainNav   = document.querySelector('.main-nav');

  hamburger.addEventListener('click', () => {
    const open = mainNav.classList.toggle('open');
    hamburger.classList.toggle('open', open);
    hamburger.setAttribute('aria-expanded', open);
  });

  mainNav.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      mainNav.classList.remove('open');
      hamburger.classList.remove('open');
    });
  });

  /* ---- Active Nav on Scroll ---- */
  const sections = document.querySelectorAll('section[id], footer[id]');
  const navLinks = document.querySelectorAll('.main-nav a');

  new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        navLinks.forEach(link => {
          link.style.color = '';
          link.style.borderColor = '';
          if (link.getAttribute('href') === '#' + entry.target.id) {
            link.style.color = 'var(--pink-500)';
            link.style.borderColor = 'var(--pink-400)';
          }
        });
      }
    });
  }, { threshold: 0.4 }).observe && sections.forEach(s => new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        navLinks.forEach(link => {
          link.style.color = '';
          link.style.borderColor = '';
          if (link.getAttribute('href') === '#' + entry.target.id) {
            link.style.color = 'var(--pink-500)';
            link.style.borderColor = 'var(--pink-400)';
          }
        });
      }
    });
  }, { threshold: 0.4 }).observe(s));

  /* ---- Stagger scroll-in ---- */
  const cardObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        setTimeout(() => {
          entry.target.style.opacity = '1';
          entry.target.style.transform = 'translateY(0)';
        }, entry.target.dataset.delay || 0);
        cardObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });

  document.querySelectorAll('.service-card, .portfolio-item').forEach((el, i) => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 0.55s ease, transform 0.55s ease';
    el.dataset.delay = i * 90;
    cardObserver.observe(el);
  });

});