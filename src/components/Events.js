/* ==========================================================================
   PROGRAMAÇÃO & EVENTOS COMPONENT
   ========================================================================== */
import { CONFIG } from '../config.js';
import { icon } from '../utils/html.js';

const PRIVATE_EVENT_PERKS = [
  'Quadras reservadas exclusivamente para seu grupo',
  'Cardápio e buffet personalizado pelo Na Areia Bar',
  'Estrutura de som, iluminação e lounges confortáveis',
  'Atendimento com garçons e suporte de recepção'
];

export function renderEvents() {
  return `
    <section class="section events-section" id="programacao">
      <div class="container">
        <div class="section-header text-center">
          <span class="section-tag">${icon('fa-solid fa-calendar-days')} EXPERIÊNCIA COMPLETA</span>
          <h2 class="section-title">Programação & Eventos</h2>
          <p class="section-subtitle">
            Sempre há um ótimo motivo para reunir os amigos no La Playa Club & Na Areia Bar.
          </p>
        </div>

        <div class="events-grid">
          <div class="events-main-card">
            <div class="events-card-header">
              <h3>${icon('fa-solid fa-fire')} Programação & Eventos da Semana</h3>
              <span class="badge-accent">Atualizado no Instagram</span>
            </div>

            <div class="social-agenda-body">
              <div class="agenda-icon-box">${icon('fa-brands fa-instagram')}</div>
              <h4>Confira a Programação Desta Semana no Nosso Instagram!</h4>
              <p>
                Toda semana preparamos uma agenda especial com <strong>música ao vivo no sunset, transmissões de jogos, happy hours e horários de torneios</strong> no La Playa Club e no Na Areia Bar.
              </p>
              <p class="agenda-subnote">
                Como nossa programação de atrações muda semanalmente, acompanhe os stories e publicações em tempo real!
              </p>

              <div class="agenda-social-btns">
                <a href="${CONFIG.INSTAGRAM_CLUB}" target="_blank" rel="noopener noreferrer" class="btn btn-primary">
                  ${icon('fa-brands fa-instagram')} Ver Agenda no ${CONFIG.INSTAGRAM_CLUB_HANDLE}
                </a>
                <a href="${CONFIG.INSTAGRAM_BAR}" target="_blank" rel="noopener noreferrer" class="btn btn-solar">
                  ${icon('fa-brands fa-instagram')} Ver Atrações no ${CONFIG.INSTAGRAM_BAR_HANDLE}
                </a>
              </div>
            </div>
          </div>

          <div class="private-events-card">
            <div class="private-events-badge">Espaço Exclusivo</div>
            <h3>Reserve nosso Espaço para seu Evento Privado</h3>
            <p>
              Aniversários, confraternizações de empresas, formaturas ou torneios fechados. Transforme seu evento em uma experiência pé na areia inesquecível em Matão!
            </p>

            <ul class="private-specs-list">
              ${PRIVATE_EVENT_PERKS.map(p => `<li>${icon('fa-solid fa-check')} ${p}</li>`).join('')}
            </ul>

            <button type="button" class="btn btn-solar btn-full" data-action="open-modal" data-modal="modal-events">
              ${icon('fa-solid fa-champagne-glasses')} Solicitar Orçamento de Evento
            </button>
          </div>
        </div>
      </div>
    </section>
  `;
}
