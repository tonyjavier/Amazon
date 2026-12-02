(() => {
  const KEY = 'as_cookie_consent';
  const get = () => document.cookie.split('; ').find(row => row.startsWith(`${KEY}=`))?.split('=')[1] || '';
  const set = () => { document.cookie = `${KEY}=essential; Max-Age=31536000; Path=/; SameSite=Lax`; };
  const banner = document.querySelector('#cookieBanner');
  const panel = document.querySelector('#cookiePanel');
  const open = () => { panel?.classList.add('open'); document.body.classList.add('locked'); panel?.querySelector('button')?.focus(); };
  const close = () => { panel?.classList.remove('open'); document.body.classList.remove('locked'); };
  const accept = () => { set(); banner?.classList.remove('visible'); close(); };
  if (!get()) banner?.classList.add('visible');
  document.querySelectorAll('[data-cookie-settings]').forEach(button => button.addEventListener('click', event => { event.preventDefault(); open(); }));
  document.querySelectorAll('[data-cookie-accept]').forEach(button => button.addEventListener('click', accept));
  document.querySelectorAll('[data-cookie-close]').forEach(button => button.addEventListener('click', close));
  panel?.addEventListener('click', event => { if (event.target === panel) close(); });
  document.addEventListener('keydown', event => { if (event.key === 'Escape' && panel?.classList.contains('open')) close(); });
})();
