const toggle = document.querySelector('header button');
const tools = document.querySelector('.tools');
function menu(open) {
  toggle.setAttribute('aria-expanded', String(open));
  document.body.classList.toggle('open', open);
  if (!open) tools.open = false;
}
toggle.onclick = () => menu(toggle.getAttribute('aria-expanded') !== 'true');
function dismiss(event) {
  if (!tools.contains(event.target)) tools.open = false;
}
document.addEventListener('click', dismiss);
document.addEventListener('focusin', dismiss);
document.addEventListener('keydown', event => {
  if (event.key !== 'Escape') return;
  if (tools.open) {
    tools.open = false;
    tools.querySelector('summary').focus();
  } else if (document.body.classList.contains('open')) {
    menu(false);
    toggle.focus();
  }
});
window.matchMedia('(max-width: 767px)').addEventListener('change', () => menu(false));
window.addEventListener('pageshow', () => menu(false));
