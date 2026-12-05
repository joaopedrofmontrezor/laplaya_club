/* ==========================================================================
   HERO BANNER COMPONENT
   ========================================================================== */
import { CONFIG } from '../config.js';
import { icon, renderImage } from '../utils/html.js';

const HIGHLIGHTS = [
  { emoji: '🎾', text: 'Quadras de Areia' },
  { emoji: '🍹', text: 'Drinks Autorais & Cerveja Gelada' },
  { emoji: '🎶', text: 'Música ao Vivo & Sunsets' }
];

const STATS = [
  { num: '4', label: 'Quadras Oficiais' },
  { num: '3', label: 'Modalidades' },
  { num: '100%', label: 'Vibe Beach Club' }
];

export function renderHero() {
  return `
    <section class="hero" id="inicio">
      <div class="hero-bg-overlay"></div>
      <div class="hero-img-wrapper">
        ${renderImage({ src: CONFIG.IMAGES.hero, alt: 'Arena do La Playa Club ao pôr do sol', className: 'hero-img', fallbackClass: 'hero-img-placeholder', eager: true })}
      </div>

      <div class="container hero-container">
        <div class="hero-content">
          <div class="hero-badge-top">
            <span class="pulse-dot" aria-hidden="true"></span> Complexo Pé na Areia em Matão - SP
          </div>

          <h1 class="hero-title">
            Sua Experiência <span class="gradient-text-sand">Pé na Areia</span> em Matão
          </h1>

          <p class="hero-subtitle">
            O ponto de encontro perfeito que une <strong>esportes de areia</strong>, o gastronômico <strong>Na Areia Bar</strong>, drinks autorais trincando e os melhores sunsets da cidade.
          </p>

          <div class="hero-cta-group">
            <button type="button" class="btn btn-solar btn-large" data-action="reserve" data-preset="Geral">
              ${icon('calendar-check')} Reservar Quadra / Aulas
            </button>
            <a href="#bar" class="btn btn-outline-glass btn-large">
              ${icon('utensils')} Conhecer o Na Areia Bar
            </a>
          </div>

          <ul class="hero-badges-grid">
            ${HIGHLIGHTS.map(
              h => `
              <li class="hero-badge-pill">
                <span class="badge-icon" aria-hidden="true">${h.emoji}</span>
                <span class="badge-text">${h.text}</span>
              </li>`
            ).join('')}
          </ul>
        </div>

        <div class="hero-stats-card">
          ${STATS.map(
            s => `
            <div class="stat-item">
              <span class="stat-num">${s.num}</span>
              <span class="stat-label">${s.label}</span>
            </div>
            <div class="stat-divider" aria-hidden="true"></div>`
          ).join('')}
          <div class="stat-item stat-location">
            ${icon('map-pin')}
            <span>${CONFIG.ADDRESS_CITY}</span>
          </div>
        </div>
      </div>
    </section>
  `;
}
