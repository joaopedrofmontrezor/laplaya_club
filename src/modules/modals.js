/* ==========================================================================
   SISTEMA DE MODAIS + AÇÕES GLOBAIS (data-action)
   Qualquer elemento com data-action="reserve" | "open-modal" | "close-modal"
   funciona sem funções globais em window nem onclick inline.
   ========================================================================== */
import { RESERVATION_PRESETS, buildReservationMessage, buildEventMessage } from '../data/reservations.js';
import { openWhatsApp } from '../utils/whatsapp.js';
import { initTabs } from './tabs.js';
import { track, sectionOf } from './analytics.js';
import { isReceptionOpen } from './hoursStatus.js';

const FOCUSABLE = 'a[href], button:not([disabled]), select, input, textarea, [tabindex]:not([tabindex="-1"])';

let activeModal = null;
let lastTrigger = null;

export function openModal(id, trigger = document.activeElement) {
  const modal = document.getElementById(id);
  if (!modal) return;
  if (activeModal && activeModal !== modal) closeModal({ restoreFocus: false });
  else lastTrigger = trigger;

  modal.hidden = false;
  // força reflow para a transição de entrada funcionar após remover [hidden]
  void modal.offsetWidth;
  modal.classList.add('active');
  document.body.style.overflow = 'hidden';
  activeModal = modal;

  track('modal_aberto', {
    modal: id.replace('modal-', ''),
    preset: trigger?.dataset?.preset || '',
    secao: sectionOf(trigger)
  });

  const first = modal.querySelector('select, input') || modal.querySelector(FOCUSABLE);
  first?.focus({ preventScroll: true });
}

export function closeModal({ restoreFocus = true } = {}) {
  if (!activeModal) return;
  const modal = activeModal;
  modal.classList.remove('active');
  modal.hidden = true;
  modal.querySelectorAll('.form-error').forEach(el => {
    el.hidden = true;
  });
  activeModal = null;
  document.body.style.overflow = '';
  if (restoreFocus) lastTrigger?.focus?.({ preventScroll: true });
}

export function openReservationModal(presetKey = 'Geral', trigger) {
  const preset = RESERVATION_PRESETS[presetKey] || RESERVATION_PRESETS.Geral;
  const form = document.getElementById('reservation-form');
  if (form) {
    form.elements.service.value = preset.service;
    form.elements.type.value = preset.type;
  }
  const title = document.getElementById('modal-res-title');
  if (title) title.textContent = preset.title;
  openModal('modal-reservation', trigger);
}

function showFormError(form, message) {
  const el = form.querySelector('.form-error');
  if (!el) return;
  el.textContent = message;
  el.hidden = false;
}

function initForms() {
  const reservationForm = document.getElementById('reservation-form');
  reservationForm?.addEventListener('submit', e => {
    e.preventDefault();
    const { service, type, name } = reservationForm.elements;
    if (!service.value || !type.value) {
      showFormError(reservationForm, 'Selecione a modalidade e o tipo de solicitação.');
      (service.value ? type : service).focus();
      return;
    }
    track('whatsapp_enviado', {
      origem: 'agendamento',
      servico: service.value,
      tipo: type.value,
      atendimento: isReceptionOpen() ? 'aberto' : 'fechado'
    });
    openWhatsApp(
      buildReservationMessage({
        service: service.value,
        type: type.value,
        name: name.value.trim()
      })
    );
    closeModal();
  });

  const eventsForm = document.getElementById('events-form');
  if (eventsForm) {
    const dateInput = eventsForm.elements.date;
    if (dateInput) dateInput.min = new Date().toISOString().slice(0, 10);

    eventsForm.addEventListener('submit', e => {
      e.preventDefault();
      const { type, people, name, date } = eventsForm.elements;
      if (!name.value.trim()) {
        showFormError(eventsForm, 'Informe seu nome ou o nome da empresa.');
        name.focus();
        return;
      }
      track('whatsapp_enviado', {
        origem: 'orcamento_evento',
        tipo: type.value,
        pessoas: people.value,
        atendimento: isReceptionOpen() ? 'aberto' : 'fechado'
      });
      openWhatsApp(
        buildEventMessage({
          type: type.value,
          people: people.value,
          name: name.value.trim(),
          date: date?.value
        })
      );
      closeModal();
    });
  }
}

function trapFocus(e) {
  if (!activeModal || e.key !== 'Tab') return;
  const items = [...activeModal.querySelectorAll(FOCUSABLE)].filter(el => el.offsetParent !== null);
  if (!items.length) return;
  const first = items[0];
  const last = items[items.length - 1];
  if (e.shiftKey && document.activeElement === first) {
    e.preventDefault();
    last.focus();
  } else if (!e.shiftKey && document.activeElement === last) {
    e.preventDefault();
    first.focus();
  }
}

export function initModals() {
  document.addEventListener('click', e => {
    // Clique no fundo escuro fecha o modal
    if (e.target.classList?.contains('modal-backdrop')) {
      closeModal();
      return;
    }
    const trigger = e.target.closest('[data-action]');
    if (!trigger) return;
    switch (trigger.dataset.action) {
      case 'reserve':
        openReservationModal(trigger.dataset.preset, trigger);
        break;
      case 'open-modal':
        openModal(trigger.dataset.modal, trigger);
        break;
      case 'close-modal':
        closeModal();
        break;
    }
  });

  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') closeModal();
    trapFocus(e);
  });

  initForms();
  initTabs(document.getElementById('modal-menu'), {
    buttonSelector: '.menu-tab-btn',
    paneAttr: 'data-menutab'
  });
}
