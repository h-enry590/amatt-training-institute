const toggle = document.getElementById('menu-toggle');
const nav = document.getElementById('nav-menu');
if (toggle && nav) {
  toggle.addEventListener('click', () => {
    const open = nav.classList.toggle('active');
    toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
  });
}
