/* ---------- Netlify badge ---------- */
(() => {
  const root = document.documentElement;
  const check = () => {
    const f = document.getElementById('nl-badge-frame') || document.getElementById('nl-hud-frame');
    const on = !!f || !!document.querySelector('script[data-nf-variant="public"]');
    root.classList.toggle('nfb', on);
    root.style.setProperty('--nfb', on ? '64px' : '0px');
  };
  check();
  addEventListener('DOMContentLoaded', check);
  new MutationObserver(check).observe(document.body, { childList: true });
})();
