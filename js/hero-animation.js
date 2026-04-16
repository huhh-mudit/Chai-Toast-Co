/* Chai Toast Co. — first-load hero animation
   Redesigned to match the actual logo:
     1. Circular brush-stroke ring draws itself (SVG stroke-dasharray)
     2. Chai glass fades in with a bounce
     3. Toast piece slides from left and dips into glass
     4. Brand text "चाय Toast Co." pops in at center
     5. Everything crossfades to the full logo PNG
     6. Loader curtain wipes up to reveal the page

   Plays once per browser tab session (sessionStorage flag).
   Skippable on click. Honors prefers-reduced-motion.
*/
(function () {
  const KEY = 'ctc_hero_seen';
  const loader = document.getElementById('hero-loader');
  if (!loader) return;

  // Skip if already seen this session
  if (sessionStorage.getItem(KEY)) {
    loader.remove();
    return;
  }

  // Honor reduced motion
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (reduce) {
    // Immediately show logo, skip animations
    const stage = loader.querySelector('.stage');
    if (stage) {
      stage.innerHTML = '<div class="loader-logo" style="opacity:1;transform:scale(1)"><img src="assets/logo/logo.png" alt="Chai Toast Co." /></div>';
    }
    setTimeout(() => {
      loader.classList.add('lift');
      sessionStorage.setItem(KEY, '1');
      setTimeout(() => loader.remove(), 400);
    }, 1200);
    return;
  }

  // Timeline:
  // Phase 1 (0.0 – 1.6s): Ring draws
  // Phase 2 (1.2 – 1.9s): Chai glass appears
  // Phase 3 (1.8 – 2.6s): Toast slides in
  // Phase 4 (2.4 – 3.2s): Brand text pops
  // Phase 5 (3.0 – 3.9s): Full logo fades in (hides ring+glass+toast+text)
  // Phase 6 (3.8 – 4.5s): Loader wipes up

  // At 3.0s, hide the animated elements and show the full logo
  const logoEl = loader.querySelector('.loader-logo');
  const ringEl = loader.querySelector('.loader-ring');
  const glassEl = loader.querySelector('.loader-chai-glass');
  const toastEl = loader.querySelector('.loader-toast-piece');
  const textEl = loader.querySelector('.loader-brandtext');

  // Crossfade: at 2.9s, start fading out individual elements
  setTimeout(() => {
    [ringEl, glassEl, toastEl, textEl].forEach(el => {
      if (el) {
        el.style.transition = 'opacity 0.5s ease';
        el.style.opacity = '0';
      }
    });
  }, 2800);

  const totalMs = 4400;

  const dismiss = () => {
    loader.classList.add('lift');
    sessionStorage.setItem(KEY, '1');
    setTimeout(() => loader.remove(), 800);
  };

  loader.addEventListener('click', dismiss);
  setTimeout(dismiss, totalMs);
})();
