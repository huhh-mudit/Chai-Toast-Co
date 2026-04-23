/* Chai Toast Co. — first-load video splash screen
   - Plays a short intro video centred on the page
   - Fades out smoothly on video 'ended', on click/tap, or after a max timeout
   - Plays once per browser tab session (sessionStorage flag)
   - Honors prefers-reduced-motion (skips altogether)
*/
(function () {
  const KEY    = 'ctc_hero_seen';
  const loader = document.getElementById('hero-loader');
  if (!loader) return;

  // Already seen this session → skip entirely
  if (sessionStorage.getItem(KEY)) {
    loader.remove();
    return;
  }

  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const video  = loader.querySelector('video');
  const MAX_MS = 7000; // safety cap — covers slow video load

  let dismissed = false;
  const dismiss = () => {
    if (dismissed) return;
    dismissed = true;
    loader.classList.add('fade-out');
    sessionStorage.setItem(KEY, '1');
    // Allow the 700ms opacity transition (styles.css) to finish before removing
    setTimeout(() => loader.remove(), 750);
  };

  if (reduce || !video) {
    // Reduced motion or missing video: just flash briefly and leave
    setTimeout(dismiss, 400);
    return;
  }

  // Ensure autoplay works on mobile (requires muted + playsinline)
  video.muted = true;
  video.playsInline = true;

  // Fade out cleanly when the video finishes
  video.addEventListener('ended', dismiss, { once: true });

  // Allow tap-to-skip
  loader.addEventListener('click', dismiss);

  // Safety cap — in case the video never fires 'ended' (blocked autoplay, network hang)
  setTimeout(dismiss, MAX_MS);

  // Attempt to start playback (some browsers need an explicit call)
  const tryPlay = video.play();
  if (tryPlay && typeof tryPlay.catch === 'function') {
    tryPlay.catch(() => {
      // Autoplay was blocked — just dismiss quickly, no awkward freeze
      setTimeout(dismiss, 400);
    });
  }
})();
