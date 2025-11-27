// Menú móvil bonito
const menuToggle = document.querySelector('.menu-toggle');
const mobileMenu = document.getElementById('mobileMenu');
const closeMenu = document.querySelector('.mobile-menu__close');

menuToggle?.addEventListener('click', () => {
  mobileMenu.classList.add('open');
});

closeMenu?.addEventListener('click', () => {
  mobileMenu.classList.remove('open');
});

// Cerrar al hacer clic fuera (opcional)
mobileMenu?.addEventListener('click', (e) => {
  if (e.target === mobileMenu) mobileMenu.classList.remove('open');
});