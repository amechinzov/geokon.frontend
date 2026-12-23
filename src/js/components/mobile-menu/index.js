const BURGER_SELECTOR = '[data-burger]';
const MENU_SELECTOR = '.header__menu';
const HEADER_SELECTOR = '.header';

export default {
  init: () => {
    const burger = document.querySelector(BURGER_SELECTOR);
    if (!burger) return;

    const menu = document.querySelector(MENU_SELECTOR);
    const header = document.querySelector(HEADER_SELECTOR);
    if (!menu || !header) return;

    const closeMenu = () => {
      menu.classList.remove('is-open');
      header.classList.remove('menu-open');
      burger.setAttribute('aria-expanded', 'false');
      burger.setAttribute('aria-label', 'Открыть меню');
      document.body.style.overflow = '';
    };

    burger.addEventListener('click', () => {
      const isOpen = menu.classList.toggle('is-open');
      header.classList.toggle('menu-open', isOpen);
      burger.setAttribute('aria-expanded', String(isOpen));
      burger.setAttribute('aria-label', isOpen ? 'Закрыть меню' : 'Открыть меню');
      document.body.style.overflow = isOpen ? 'hidden' : '';
    });

    menu.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', closeMenu);
    });
  },
};
