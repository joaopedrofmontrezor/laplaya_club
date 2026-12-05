/* ==========================================================================
   HEADER & NAVIGATION COMPONENT
   ========================================================================== */
import { CONFIG } from '../config.js';
import { icon } from '../utils/html.js';

const NAV_LINKS = [
  { href: '#inicio', label: 'Início', drawerLabel: 'Início', icon: 'fa-solid fa-house' },
  { href: '#arena', label: 'A Arena & Esportes', drawerLabel: 'A Arena & Esportes', icon: 'fa-solid fa-volleyball' },
  { href: '#bar', label: 'Na Areia Bar', drawerLabel: 'Na Areia Bar', icon: 'fa-solid fa-martini-glass-citrus' },
  { href: '#programacao', label: 'Programação', drawerLabel: 'Programação & Sunsets', icon: 'fa-solid fa-calendar-days' },
  { href: '#localizacao', label: 'Localização', drawerLabel: 'Localização & Contato', icon: 'fa-solid fa-location-dot' }
];

export function renderHeader() {
  return `
    <a href="#conteudo" class="skip-link">Pular para o conteúdo</a>
    <header class="header" id="header">
      <div class="container header-container">
        <a href="#inicio" class="brand-logo" aria-label="La Playa Club - voltar ao início">
          <img src="${CONFIG.IMAGES.logo}" alt="" class="brand-logo-img" width="48" height="48">
          <div class="logo-text">
            <span class="logo-title">LA PLAYA CLUB</span>
            <span class="logo-subtitle">${icon('fa-solid fa-martini-glass-citrus')} NA AREIA BAR</span>
          </div>
        </a>

        <nav class="nav-menu" aria-label="Navegação principal">
          <ul class="nav-list">
            ${NAV_LINKS.map((l, i) => `
              <li class="nav-item"><a href="${l.href}" class="nav-link${i === 0 ? ' active' : ''}">${l.label}</a></li>`).join('')}
          </ul>
        </nav>

        <div class="header-actions">
          <button type="button" class="btn btn-primary btn-header" data-action="reserve" data-preset="Geral">
            ${icon('fa-brands fa-whatsapp')} Agendar / Reservar Quadra
          </button>

          <button type="button" class="hamburger-btn" id="hamburger-btn" aria-label="Abrir menu" aria-expanded="false" aria-controls="mobile-drawer">
            <span></span>
            <span></span>
            <span></span>
          </button>
        </div>
      </div>
    </header>

    <!-- Mobile Drawer Menu -->
    <div class="mobile-drawer" id="mobile-drawer" aria-label="Menu" inert>
      <div class="drawer-header">
        <div class="brand-logo">
          <img src="${CONFIG.IMAGES.logo}" alt="" class="brand-logo-img" width="48" height="48">
          <div class="logo-text">
            <span class="logo-title">LA PLAYA CLUB</span>
            <span class="logo-subtitle">NA AREIA BAR</span>
          </div>
        </div>
        <button type="button" class="drawer-close" id="drawer-close" aria-label="Fechar menu">&times;</button>
      </div>
      <ul class="drawer-list">
        ${NAV_LINKS.map(l => `
          <li><a href="${l.href}" class="drawer-link">${icon(l.icon)} ${l.drawerLabel}</a></li>`).join('')}
      </ul>
      <div class="drawer-footer">
        <button type="button" class="btn btn-primary btn-full" data-action="reserve" data-preset="Geral">
          ${icon('fa-brands fa-whatsapp')} Agendar pelo WhatsApp
        </button>
        <div class="drawer-socials">
          <a href="${CONFIG.INSTAGRAM_CLUB}" target="_blank" rel="noopener noreferrer">${icon('fa-brands fa-instagram')} ${CONFIG.INSTAGRAM_CLUB_HANDLE}</a>
          <a href="${CONFIG.INSTAGRAM_BAR}" target="_blank" rel="noopener noreferrer">${icon('fa-brands fa-instagram')} ${CONFIG.INSTAGRAM_BAR_HANDLE}</a>
        </div>
      </div>
    </div>
    <div class="drawer-backdrop" id="drawer-backdrop"></div>
  `;
}

export function initHeader() {
  const header = document.getElementById('header');
  const hamburgerBtn = document.getElementById('hamburger-btn');
  const drawer = document.getElementById('mobile-drawer');
  const backdrop = document.getElementById('drawer-backdrop');
  if (!header || !drawer) return;

  const setDrawer = (open) => {
    drawer.classList.toggle('open', open);
    backdrop?.classList.toggle('active', open);
    drawer.inert = !open;
    hamburgerBtn?.setAttribute('aria-expanded', String(open));
    document.body.style.overflow = open ? 'hidden' : '';
    if (open) drawer.querySelector('.drawer-close')?.focus();
  };
  const closeDrawer = () => {
    if (!drawer.classList.contains('open')) return;
    setDrawer(false);
    hamburgerBtn?.focus();
  };

  hamburgerBtn?.addEventListener('click', () => setDrawer(true));
  document.getElementById('drawer-close')?.addEventListener('click', closeDrawer);
  backdrop?.addEventListener('click', closeDrawer);
  drawer.addEventListener('click', (e) => {
    if (e.target.closest('.drawer-link, [data-action]')) setDrawer(false);
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeDrawer();
  });

  // Cabeçalho compacto ao rolar
  const onScroll = () => header.classList.toggle('scrolled', window.scrollY > 40);
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  initScrollSpy();
}

/** Destaca no menu a seção visível na tela. */
function initScrollSpy() {
  const links = [...document.querySelectorAll('.nav-link')];
  const sections = links
    .map(link => document.querySelector(link.getAttribute('href')))
    .filter(Boolean);
  if (!sections.length || !('IntersectionObserver' in window)) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      links.forEach(link => {
        const active = link.getAttribute('href') === `#${entry.target.id}`;
        link.classList.toggle('active', active);
        if (active) link.setAttribute('aria-current', 'location');
        else link.removeAttribute('aria-current');
      });
    });
  }, { rootMargin: '-45% 0px -50% 0px' });

  sections.forEach(section => observer.observe(section));
}
