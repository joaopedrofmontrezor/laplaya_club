/* ==========================================================================
   FOOTER COMPONENT
   ========================================================================== */
import { CONFIG } from '../config.js';
import { icon } from '../utils/html.js';

const FOOTER_NAV = [
  ['#inicio', 'Início'],
  ['#arena', 'A Arena & Esportes'],
  ['#bar', 'Na Areia Bar'],
  ['#programacao', 'Programação & Sunsets'],
  ['#localizacao', 'Localização']
];

const FOOTER_SPORTS = ['Beach Tennis', 'Futevôlei', 'Vôlei de Praia', 'Day Use'];

export function renderFooter() {
  return `
    <footer class="footer">
      <div class="container footer-container">
        <div class="footer-top">
          <div class="footer-brand">
            <div class="brand-logo">
              <img src="${CONFIG.IMAGES.logo}" alt="" class="brand-logo-img" width="48" height="48" loading="lazy">
              <div class="logo-text">
                <span class="logo-title">LA PLAYA CLUB</span>
                <span class="logo-subtitle">NA AREIA BAR</span>
              </div>
            </div>
            <p class="footer-desc">
              Seu complexo esportivo e gastronômico pé na areia em ${CONFIG.ADDRESS_CITY}. Aulas de futevôlei, locações de quadras, drinks autorais, chope trincando e os melhores sunsets.
            </p>
          </div>

          <nav class="footer-nav-col" aria-label="Navegação do rodapé">
            <h2>Navegação</h2>
            <ul>
              ${FOOTER_NAV.map(([href, label]) => `<li><a href="${href}">${label}</a></li>`).join('')}
            </ul>
          </nav>

          <div class="footer-nav-col">
            <h2>Esportes</h2>
            <ul>
              ${FOOTER_SPORTS.map(s => `<li><button type="button" class="footer-link-btn" data-action="reserve" data-preset="${s}">${s}</button></li>`).join('')}
            </ul>
          </div>

          <div class="footer-nav-col">
            <h2>Contato Rápido</h2>
            <p>${icon('location-dot')} Av. Baldan, 3050 - Matão/SP</p>
            <p><button type="button" class="footer-link-btn" data-action="reserve" data-preset="Geral">${icon('whatsapp')} Atendimento via WhatsApp</button></p>
            <div class="footer-social-row">
              <a href="${CONFIG.INSTAGRAM_CLUB}" target="_blank" rel="noopener noreferrer" aria-label="Instagram La Playa Club">${icon('instagram')}</a>
              <a href="${CONFIG.INSTAGRAM_BAR}" target="_blank" rel="noopener noreferrer" aria-label="Instagram Na Areia Bar">${icon('instagram')}</a>
            </div>
          </div>
        </div>

        <div class="footer-bottom">
          <div class="footer-legal">
            <span>&copy; <span id="current-year">${new Date().getFullYear()}</span> La Playa Club & Na Areia Bar. Todos os direitos reservados.</span>
            <span class="footer-cnpj">CNPJ: ${CONFIG.CNPJ} | ${CONFIG.COMPANY_NAME}</span>
            <span class="footer-privacy">
              <button type="button" class="footer-link-btn" data-action="open-modal" data-modal="modal-privacy">Política de Privacidade</button>
              <span aria-hidden="true">·</span>
              <button type="button" class="footer-link-btn" data-action="cookie-preferences">Preferências de cookies</button>
            </span>
          </div>
        </div>
      </div>
    </footer>
  `;
}
