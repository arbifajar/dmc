(() => {
  const button = document.querySelector('.menu-button');
  const nav = document.querySelector('#nav');
  button.hidden = false;
  const close = () => { button.setAttribute('aria-expanded', 'false'); nav.classList.remove('open'); };
  button.addEventListener('click', () => {
    const open = button.getAttribute('aria-expanded') !== 'true';
    button.setAttribute('aria-expanded', String(open)); nav.classList.toggle('open', open);
  });
  nav.addEventListener('click', event => { if (event.target.closest('a')) close(); });
  document.addEventListener('keydown', event => { if (event.key === 'Escape' && nav.classList.contains('open')) { close(); button.focus(); } });
  document.addEventListener('click', event => { if (!event.target.closest('.nav-wrap')) close(); });
  matchMedia('(min-width: 1001px)').addEventListener('change', close);
})();
