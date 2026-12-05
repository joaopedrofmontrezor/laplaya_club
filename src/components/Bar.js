/* ==========================================================================
   NA AREIA BAR COMPONENT
   ========================================================================== */
import { CONFIG } from '../config.js';
import { icon } from '../utils/html.js';

const BAR_FEATURES = [
  {
    icon: 'martini-glass-citrus',
    title: 'Drinks Autorais & Tropicais',
    text: 'Coquetelaria artesanal com frutas selecionadas, gin tônicas aromáticas, caipirinhas exclusivas e drinks autorais.'
  },
  {
    icon: 'beer-mug-empty',
    title: 'Chope Trincando & Cervejas',
    text: 'Chope servido na caneca estalando de gelada e rótulos de cerveja bem gelados para matar a sede do calor de Matão.'
  },
  {
    icon: 'burger',
    title: 'Porções & Petiscos Gourmet',
    text: 'Cardápio variado de petiscos gourmet, iscas de peixe crocantes, dadinhos de tapioca, filés e porções de praia artesanais.'
  },
  {
    icon: 'sun',
    title: 'Ambiente Lounge Pé na Areia',
    text: 'Mesas e lounges com sombreiros, iluminação acolhedora e o clima descontraído dos melhores beach clubs do litoral.'
  }
];

export function renderBar() {
  return `
    <section class="section bar-section" id="bar">
      <div class="container">
        <div class="section-header text-center">
          <span class="section-tag section-tag-bar">${icon('champagne-glasses')} ${CONFIG.INSTAGRAM_BAR_HANDLE.toUpperCase()}</span>
          <h2 class="section-title">Na Areia Bar - Gastronomia & Coquetelaria</h2>
          <p class="section-subtitle">
            Após o treino ou para curtir o fim de tarde com estilo. Drinks autorais refrescantes, chope trincando de gelado e porções gourmet artesanais.
          </p>
        </div>

        <div class="bar-features-grid">
          ${BAR_FEATURES.map(
            f => `
            <div class="bar-feature-card">
              <div class="bar-icon">${icon(f.icon)}</div>
              <h3>${f.title}</h3>
              <p>${f.text}</p>
            </div>`
          ).join('')}
        </div>

        <div class="bar-cta-wrapper">
          <div class="bar-cta-center">
            <button type="button" class="btn btn-solar btn-large" data-action="open-modal" data-modal="modal-menu">
              ${icon('utensils')} Ver Destaques do Cardápio
            </button>
            <button type="button" class="btn btn-primary btn-large" data-action="reserve" data-preset="Reserva no Bar">
              ${icon('whatsapp')} Reservar Mesa
            </button>
            <a href="${CONFIG.INSTAGRAM_BAR}" target="_blank" rel="noopener noreferrer" class="btn btn-outline-light btn-large">
              ${icon('instagram')} Siga ${CONFIG.INSTAGRAM_BAR_HANDLE}
            </a>
          </div>
        </div>
      </div>
    </section>
  `;
}
