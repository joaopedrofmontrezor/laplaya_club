/* ==========================================================================
   MODALS COMPONENT (markup). Comportamento em src/modules/modals.js
   ========================================================================== */
import { MENU_CATEGORIES } from '../data/menu.js';
import { SERVICE_OPTIONS, REQUEST_TYPES } from '../data/reservations.js';
import { icon, escapeHtml } from '../utils/html.js';

const options = list =>
  list.map(o => `<option value="${escapeHtml(o.value)}">${escapeHtml(o.label)}</option>`).join('');

export function modalShell({ id, titleId, large = false, content }) {
  return `
    <div class="modal-backdrop" id="${id}" role="dialog" aria-modal="true" aria-labelledby="${titleId}" hidden>
      <div class="modal-container${large ? ' modal-large' : ''}">
        <button type="button" class="modal-close" data-action="close-modal" aria-label="Fechar">&times;</button>
        ${content}
      </div>
    </div>`;
}

function renderReservationModal() {
  return modalShell({
    id: 'modal-reservation',
    titleId: 'modal-res-title',
    content: `
      <div class="modal-header text-center">
        <div class="modal-icon-badge">${icon('whatsapp')}</div>
        <h3 id="modal-res-title">Agendar no La Playa Club</h3>
        <p>Escolha os detalhes abaixo para ser direcionado diretamente ao WhatsApp da nossa recepção!</p>
      </div>
      <form id="reservation-form" novalidate>
        <div class="form-group">
          <label for="res-sport">Modalidade ou Serviço</label>
          <select id="res-sport" name="service" class="form-control" required>
            <option value="" disabled selected>Selecione...</option>
            ${options(SERVICE_OPTIONS)}
          </select>
        </div>

        <div class="form-group">
          <label for="res-type">Tipo de Solicitação</label>
          <select id="res-type" name="type" class="form-control" required>
            <option value="" disabled selected>Selecione...</option>
            ${options(REQUEST_TYPES)}
          </select>
        </div>

        <div class="form-group">
          <label for="res-name">Seu Nome (Opcional)</label>
          <input type="text" id="res-name" name="name" class="form-control" placeholder="Ex: João Silva" autocomplete="name" maxlength="80">
        </div>

        <p class="form-error" role="alert" hidden></p>

        <button type="submit" class="btn btn-solar btn-full">
          ${icon('whatsapp')} Abrir WhatsApp com Mensagem
        </button>
      </form>`
  });
}

function renderMenuModal() {
  return modalShell({
    id: 'modal-menu',
    titleId: 'modal-menu-title',
    large: true,
    content: `
      <div class="modal-header text-center">
        <span class="modal-tag">@_NAAREIABAR</span>
        <h3 id="modal-menu-title">Destaques do Cardápio Na Areia Bar</h3>
        <p>Confira algumas das nossas especialidades de bar e coquetelaria</p>
      </div>

      <div class="menu-tabs" role="tablist" aria-label="Categorias do cardápio">
        ${MENU_CATEGORIES.map(
          (cat, i) => `
          <button type="button" class="menu-tab-btn${i === 0 ? ' active' : ''}" role="tab"
            id="tabbtn-${cat.id}" data-menutab="${cat.id}" aria-controls="${cat.id}"
            aria-selected="${i === 0}" tabindex="${i === 0 ? 0 : -1}">${cat.label}</button>`
        ).join('')}
      </div>

      <div class="menu-tab-content">
        ${MENU_CATEGORIES.map(
          (cat, i) => `
          <div class="menu-pane${i === 0 ? ' active' : ''}" id="${cat.id}" role="tabpanel" aria-labelledby="tabbtn-${cat.id}"${i === 0 ? '' : ' hidden'}>
            <div class="menu-items-grid">
              ${cat.items
                .map(
                  item => `
                <div class="menu-item-card">
                  <div class="menu-item-info">
                    <h5>${escapeHtml(item.name)}${item.badge ? ` <span class="badge-star">${escapeHtml(item.badge)}</span>` : ''}</h5>
                    <p>${escapeHtml(item.description)}</p>
                  </div>
                </div>`
                )
                .join('')}
            </div>
          </div>`
        ).join('')}
      </div>

      <div class="modal-footer text-center">
        <button type="button" class="btn btn-solar" data-action="reserve" data-preset="Reserva no Bar">
          ${icon('whatsapp')} Reservar Mesa no WhatsApp
        </button>
      </div>`
  });
}

function renderEventsModal() {
  return modalShell({
    id: 'modal-events',
    titleId: 'modal-events-title',
    content: `
      <div class="modal-header text-center">
        <div class="modal-icon-badge">${icon('champagne-glasses')}</div>
        <h3 id="modal-events-title">Solicitar Orçamento para Evento</h3>
        <p>Organize seu aniversário, confraternização de empresa ou torneio privado conosco!</p>
      </div>
      <form id="events-form" novalidate>
        <div class="form-group">
          <label for="evt-type">Tipo de Evento</label>
          <select id="evt-type" name="type" class="form-control" required>
            <option value="Aniversário">Aniversário / Festa Privada</option>
            <option value="Confraternização de Empresa">Confraternização de Empresa</option>
            <option value="Torneio Fechado">Torneio Fechado de Amigos</option>
            <option value="Outro Evento">Outro Tipo de Evento</option>
          </select>
        </div>

        <div class="form-group">
          <label for="evt-people">Estimativa de Pessoas</label>
          <select id="evt-people" name="people" class="form-control" required>
            <option value="Até 20 pessoas">Até 20 pessoas</option>
            <option value="20 a 50 pessoas">20 a 50 pessoas</option>
            <option value="Mais de 50 pessoas">Mais de 50 pessoas</option>
          </select>
        </div>

        <div class="form-group">
          <label for="evt-date">Data Desejada (Opcional)</label>
          <input type="date" id="evt-date" name="date" class="form-control">
        </div>

        <div class="form-group">
          <label for="evt-name">Seu Nome / Empresa</label>
          <input type="text" id="evt-name" name="name" class="form-control" placeholder="Seu nome ou nome da empresa" autocomplete="name" maxlength="80" required>
        </div>

        <p class="form-error" role="alert" hidden></p>

        <button type="submit" class="btn btn-solar btn-full">
          ${icon('whatsapp')} Enviar Solicitação no WhatsApp
        </button>
      </form>`
  });
}

export function renderModals() {
  return renderReservationModal() + renderMenuModal() + renderEventsModal();
}
