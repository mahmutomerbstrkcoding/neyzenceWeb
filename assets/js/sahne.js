// The page works without this file; it adds the sound sample and small conveniences.
const params = new URLSearchParams(location.search);
if (params.get('lang') === 'en' && location.pathname === '/') location.replace('/en/' + location.hash);

const sample = document.querySelector('.sample');
if (sample) {
  let audio;
  sample.hidden = false;
  const show = (on) => {
    sample.setAttribute('aria-pressed', on);
  };
  sample.addEventListener('click', async () => {
    audio ??= new Audio('/assets/audio/re-sesi.mp3');
    audio.onended = () => show(false);
    if (!audio.paused) {
      audio.pause();
      show(false);
      return;
    }
    audio.currentTime = 0;
    show(true);
    try {
      await audio.play();
    } catch {
      show(false);
    }
  });
}

// On a phone, "get the app" leads straight to its store.
const ua = navigator.userAgent;
const store = /android/i.test(ua) ? 'android' : /iphone|ipad|ipod/i.test(ua) ? 'ios' : null;
if (store) {
  const address = document.querySelector(`[data-store=${store}]`)?.href;
  if (address) document.querySelectorAll('[data-get-app]').forEach((link) => (link.href = address));
}
