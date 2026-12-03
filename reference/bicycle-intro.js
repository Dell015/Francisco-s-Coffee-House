(() => {
  const intro = document.querySelector('.bicycle-intro');
  if (!intro) return;
  const sessionKey = 'fch-bicycle-intro-seen';
  try {
    if (sessionStorage.getItem(sessionKey)) return;
  } catch { /* The intro also works when local storage is unavailable. */ }

  const video = intro.querySelector('video');
  const still = intro.querySelector('.bicycle-intro-still');
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  let finished = false;
  let timeout;
  function finish() {
    if (finished) return;
    finished = true;
    clearTimeout(timeout);
    video.pause();
    const restoreFocus = intro.contains(document.activeElement);
    intro.hidden = true;
    try { sessionStorage.setItem(sessionKey, '1'); } catch { /* Optional storage. */ }
    if (restoreFocus) document.querySelector('#start .btn')?.focus({preventScroll: true});
    reducedMotion.removeEventListener('change', onMotionChange);
  }
  function showStill() {
    if (finished) return;
    video.pause();
    video.hidden = true;
    still.hidden = false;
    clearTimeout(timeout);
    timeout = setTimeout(finish, 2400);
  }
  function onMotionChange(event) {
    if (event.matches) showStill();
  }
  intro.querySelector('.bicycle-intro-skip').addEventListener('click', finish);
  intro.addEventListener('keydown', event => {
    if (event.key === 'Escape') finish();
  });
  reducedMotion.addEventListener('change', onMotionChange);
  intro.hidden = false;
  if (reducedMotion.matches) {
    showStill();
    return;
  }
  video.addEventListener('ended', finish, {once: true});
  video.addEventListener('error', showStill, {once: true});
  video.src = video.dataset.src;
  timeout = setTimeout(finish, 6000);
  video.play().catch(showStill);
})();
