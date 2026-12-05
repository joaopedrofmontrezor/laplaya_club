/* ==========================================================================
   ARENA & SPORTS COMPONENT
   ========================================================================== */
import { CONFIG } from '../config.js';
import { SPORTS } from '../data/sports.js';
import { icon, renderImage } from '../utils/html.js';
import { initTabs } from '../modules/tabs.js';
import { track } from '../modules/analytics.js';

const FEATURE_CARDS = [
  {
    icon: 'user-graduate',
    title: 'Aulas de Futevôlei',
    text: 'Professores dedicados para te orientar desde os primeiros toques na bola até técnicas avançadas de jogo.',
    cta: 'Agendar Aula Experimental',
    preset: 'Futevôlei'
  },
  {
    icon: 'clock',
    title: 'Locação Avulsa de Quadras',
    text: 'Monte o seu jogo de Beach Tennis, Futevôlei ou Vôlei de Praia. Reserve com rapidez no WhatsApp.',
    cta: 'Consultar Horários Disponíveis',
    preset: 'Locação Avulsa'
  },
  {
    icon: 'umbrella-beach',
    title: 'Day Use',
    text: 'Passe o dia no clube jogando com os amigos, aproveitando a estrutura de areia e o gastronômico Na Areia Bar.',
    cta: 'Saber mais sobre Day Use',
    preset: 'Day Use'
  }
];

function renderTabButton(sport, index) {
  const active = index === 0;
  return `
    <button type="button" class="tab-btn${active ? ' active' : ''}" role="tab"
      id="tabbtn-${sport.id}" data-tab="tab-${sport.id}"
      aria-controls="tab-${sport.id}" aria-selected="${active}" tabindex="${active ? 0 : -1}">
      ${icon(sport.icon)} ${sport.name}
    </button>`;
}

function renderTabPane(sport, index) {
  return `
    <div class="tab-pane${index === 0 ? ' active' : ''}" id="tab-${sport.id}" role="tabpanel" aria-labelledby="tabbtn-${sport.id}"${index === 0 ? '' : ' hidden'}>
      <div class="tab-grid">
        <div class="tab-info">
          <span class="tab-badge">${sport.badge}</span>
          <h3>${sport.name}</h3>
          <p>${sport.description}</p>
          <ul class="tab-checklist">
            ${sport.checklist.map(item => `<li>${icon('circle-check')} ${item}</li>`).join('')}
          </ul>
          <button type="button" class="btn btn-primary" data-action="reserve" data-preset="${sport.name}">
            ${icon('whatsapp')} ${sport.cta}
          </button>
        </div>
        <div class="tab-image-box">
          ${renderImage({ src: sport.image, alt: sport.imageAlt, className: 'tab-img' })}
          <div class="img-overlay-card">
            ${icon(sport.overlay.icon)} ${sport.overlay.text}
          </div>
        </div>
      </div>
    </div>`;
}

export function renderArena() {
  return `
    <section class="section arena-section" id="arena">
      <div class="container">
        <div class="section-header text-center">
          <span class="section-tag"><img src="${CONFIG.IMAGES.logo}" alt="" class="section-logo-icon" width="24" height="24" loading="lazy"> LA PLAYA CLUB</span>
          <h2 class="section-title">A Arena & Esportes de Areia</h2>
          <p class="section-subtitle">
            Evolua no esporte, jogue com amigos e sinta a energia da areia de alta qualidade com infraestrutura completa e iluminação noturna profissional.
          </p>
        </div>

        <div class="sports-tabs-wrapper">
          <div class="sports-tabs-header" role="tablist" aria-label="Modalidades">
            ${SPORTS.map(renderTabButton).join('')}
          </div>
          <div class="sports-tabs-content">
            ${SPORTS.map(renderTabPane).join('')}
          </div>
        </div>

        <div class="arena-cards-grid">
          ${FEATURE_CARDS.map(
            card => `
            <div class="arena-card">
              <div class="arena-card-icon">${icon(card.icon)}</div>
              <h3>${card.title}</h3>
              <p>${card.text}</p>
              <button type="button" class="card-link" data-action="reserve" data-preset="${card.preset}">
                ${card.cta} ${icon('arrow-right')}
              </button>
            </div>`
          ).join('')}
        </div>

        <div class="reception-banner">
          <div class="reception-content">
            <h3>Quer aprender Futevôlei ou Reservar uma Quadra?</h3>
            <p>Fale com nossa recepção para agendar sua <strong>Aula Experimental de Futevôlei</strong> ou garanta o horário da sua quadra!</p>
          </div>
          <button type="button" class="btn btn-solar btn-large" data-action="reserve" data-preset="Geral">
            ${icon('whatsapp')} Falar com a Recepção Agora
          </button>
        </div>
      </div>
    </section>
  `;
}

export function initArena() {
  initTabs(document.querySelector('.sports-tabs-wrapper'), {
    buttonSelector: '.tab-btn',
    paneAttr: 'data-tab',
    onChange: btn => track('aba_modalidade', { modalidade: btn.textContent.trim() })
  });
}
