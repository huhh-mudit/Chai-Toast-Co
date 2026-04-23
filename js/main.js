/* Chai Toast Co. — shared site behavior
   - Mobile nav (hamburger + slide-in panel)
   - Smooth scroll-reveal via IntersectionObserver
   - Testimonial carousel (auto-rotate, dots, swipe)
   - Gallery filter + lightbox (only initialized if those elements exist)
   - Current year in footer
*/
(function () {
  /* ---------------------- Year ---------------------- */
  document.querySelectorAll('[data-year]').forEach(el => {
    el.textContent = new Date().getFullYear();
  });

  /* ---------------------- Mobile nav ---------------------- */
  const burger   = document.getElementById('nav-burger');
  const panel    = document.getElementById('nav-panel');
  const backdrop = document.getElementById('nav-backdrop');
  const closeNav = () => {
    panel?.classList.remove('open');
    backdrop?.classList.remove('open');
    burger?.setAttribute('aria-expanded', 'false');
  };
  burger?.addEventListener('click', () => {
    const open = panel.classList.toggle('open');
    backdrop.classList.toggle('open', open);
    burger.setAttribute('aria-expanded', open ? 'true' : 'false');
  });
  backdrop?.addEventListener('click', closeNav);
  panel?.querySelectorAll('a').forEach(a => a.addEventListener('click', closeNav));

  /* ---------------------- Scroll reveal ---------------------- */
  const reveals = document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-stagger');
  if (reveals.length && 'IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          e.target.classList.add('visible');
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0.12 });
    reveals.forEach(r => io.observe(r));
  } else {
    reveals.forEach(r => r.classList.add('visible'));
  }

  /* ---------------------- Testimonials carousel ---------------------- */
  const carousel = document.querySelector('[data-carousel]');
  if (carousel) {
    const track    = carousel.querySelector('.carousel-track');
    const slides   = carousel.querySelectorAll('.carousel-slide');
    const dotsWrap = carousel.querySelector('[data-carousel-dots]');
    const prevBtn  = carousel.querySelector('[data-carousel-prev]');
    const nextBtn  = carousel.querySelector('[data-carousel-next]');
    let idx = 0, timer = null;

    // Build dots
    slides.forEach((_, i) => {
      const d = document.createElement('button');
      d.className = 'carousel-dot' + (i === 0 ? ' active' : '');
      d.setAttribute('aria-label', `Go to testimonial ${i + 1}`);
      d.addEventListener('click', () => { go(i); restart(); });
      dotsWrap?.appendChild(d);
    });
    const dots = dotsWrap?.querySelectorAll('.carousel-dot') || [];

    const go = (n) => {
      idx = (n + slides.length) % slides.length;
      track.style.transform = `translateX(-${idx * 100}%)`;
      dots.forEach((d, i) => d.classList.toggle('active', i === idx));
    };
    const start = () => { stop(); timer = setInterval(() => go(idx + 1), 5500); };
    const stop  = () => { clearInterval(timer); timer = null; };
    const restart = () => { stop(); start(); };

    prevBtn?.addEventListener('click', () => { go(idx - 1); restart(); });
    nextBtn?.addEventListener('click', () => { go(idx + 1); restart(); });

    carousel.addEventListener('mouseenter', stop);
    carousel.addEventListener('mouseleave', start);

    // Swipe
    let sx = 0;
    carousel.addEventListener('touchstart', (e) => { sx = e.touches[0].clientX; stop(); }, { passive: true });
    carousel.addEventListener('touchend',   (e) => {
      const dx = e.changedTouches[0].clientX - sx;
      if (Math.abs(dx) > 40) go(idx + (dx < 0 ? 1 : -1));
      start();
    });

    start();
  }

  /* ---------------------- Gallery filter + lightbox ---------------------- */
  const grid = document.getElementById('gallery-grid');
  if (grid) {
    const tiles = Array.from(grid.querySelectorAll('.gallery-tile'));
    const chips = document.querySelectorAll('.filter-chip');

    chips.forEach(chip => chip.addEventListener('click', () => {
      chips.forEach(c => c.classList.remove('active'));
      chip.classList.add('active');
      const f = chip.dataset.filter;
      tiles.forEach(t => {
        const show = f === 'all' || t.dataset.cat === f;
        t.style.display = show ? '' : 'none';
      });
    }));

    // Lightbox
    const lb = document.getElementById('lightbox');
    const lbImg = lb?.querySelector('img');
    let visibleTiles = () => tiles.filter(t => t.style.display !== 'none');
    let cur = 0;

    const open = (i) => {
      const list = visibleTiles();
      cur = i;
      lbImg.src = list[cur].querySelector('img').src;
      lbImg.alt = list[cur].querySelector('img').alt;
      lb.classList.add('open');
      document.body.style.overflow = 'hidden';
    };
    const close = () => { lb.classList.remove('open'); document.body.style.overflow = ''; };
    const step = (d) => {
      const list = visibleTiles();
      cur = (cur + d + list.length) % list.length;
      lbImg.src = list[cur].querySelector('img').src;
    };

    tiles.forEach((t, i) => t.addEventListener('click', () => open(visibleTiles().indexOf(t))));
    lb?.querySelector('.close')?.addEventListener('click', close);
    lb?.querySelector('.prev') ?.addEventListener('click', () => step(-1));
    lb?.querySelector('.next') ?.addEventListener('click', () => step( 1));
    lb?.addEventListener('click', (e) => { if (e.target === lb) close(); });
    document.addEventListener('keydown', (e) => {
      if (!lb?.classList.contains('open')) return;
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowLeft')  step(-1);
      if (e.key === 'ArrowRight') step( 1);
    });
  }

  /* ---------------------- Contact form ---------------------- */
  const form = document.getElementById('contact-form');
  if (form) {
    const msg = form.querySelector('.form-msg');
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      msg.className = 'form-msg';
      msg.textContent = '';
      try {
        const data = new FormData(form);
        // If the form action is still the placeholder, simulate success.
        const action = form.getAttribute('action') || '';
        if (!action || action.includes('YOUR_FORMSPREE_ID')) {
          await new Promise(r => setTimeout(r, 600));
          msg.textContent = 'Thanks! Your enquiry has been received. (Demo mode — wire up Formspree to actually deliver.)';
          msg.className = 'form-msg success';
          form.reset();
          return;
        }
        const res = await fetch(action, {
          method: 'POST',
          body: data,
          headers: { Accept: 'application/json' }
        });
        if (res.ok) {
          msg.textContent = 'Thanks! Your enquiry has been received. We\'ll get back to you soon.';
          msg.className = 'form-msg success';
          form.reset();
        } else {
          throw new Error('Network');
        }
      } catch {
        msg.textContent = 'Sorry — something went wrong. Please try again, or call us directly.';
        msg.className = 'form-msg error';
      }
    });
  }
})();
