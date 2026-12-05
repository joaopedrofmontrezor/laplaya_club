/* ==========================================================================
   WHATSAPP FLOATING WIDGET & BACK TO TOP
   ========================================================================== */
import { QUICK_MESSAGES } from '../data/reservations.js';
import { icon } from '../utils/html.js';
import { openWhatsApp } from '../utils/whatsapp.js';
import { track, currentSection } from '../modules/analytics.js';
import { isReceptionOpen } from '../modules/hoursStatus.js';

export function renderWhatsAppWidget() {
  return `
    <div class="whatsapp-floating-wrapper" id="whatsapp-floating">
      <div class="whatsapp-popover" id="whatsapp-popover" role="dialog" aria-label="Atendimento via WhatsApp">
        <div class="popover-header">
          <div class="popover-avatar">${icon('umbrella-beach')}</div>
          <div class="popover-info">
            <strong>La Playa Club Recepção</strong>
            <small data-hours-status="arena"><span class="online-dot" aria-hidden="true"></span> <span class="status-text">Atendimento pelo WhatsApp</span></small>
          </div>
          <button type="button" class="popover-close" data-action="toggle-whatsapp" aria-label="Fechar">&times;</button>
        </div>
        <div class="popover-body">
          <p>Olá! 👋 Como podemos te ajudar hoje pé na areia?</p>
          <p class="popover-closed-note" id="whatsapp-closed-note" hidden></p>
          <div class="popover-options">
            ${QUICK_MESSAGES.map(q => `<button type="button" data-action="quick-message" data-message-id="${q.id}">${q.label}</button>`).join('')}
          </div>
        </div>
      </div>

      <button type="button" class="whatsapp-btn" data-action="toggle-whatsapp" aria-label="Contato via WhatsApp" aria-expanded="false" aria-controls="whatsapp-popover">
        ${icon('whatsapp')}
        <span class="whatsapp-ping" aria-hidden="true"></span>
      </button>
    </div>

    <button type="button" class="back-to-top" id="back-to-top" aria-label="Voltar ao topo" tabindex="-1">
      ${icon('arrow-up')}
    </button>
  `;
}

export function initWhatsAppWidget() {
  const wrapper = document.getElementById('whatsapp-floating');
  const popover = document.getElementById('whatsapp-popover');
  const toggleBtn = wrapper?.querySelector('.whatsapp-btn');
  if (!wrapper || !popover) return;

  const setOpen = open => {
    popover.classList.toggle('active', open);
    toggleBtn?.setAttribute('aria-expanded', String(open));
  };

  wrapper.addEventListener('click', e => {
    const target = e.target.closest('[data-action]');
    if (!target) return;
    if (target.dataset.action === 'toggle-whatsapp') {
      const willOpen = !popover.classList.contains('active');
      setOpen(willOpen);
      if (willOpen) track('widget_whatsapp_aberto', { secao: currentSection() });
    } else if (target.dataset.action === 'quick-message') {
      const quick = QUICK_MESSAGES.find(q => q.id === target.dataset.messageId);
      if (quick) {
        track('whatsapp_enviado', {
          origem: 'widget',
          assunto: quick.id,
          atendimento: isReceptionOpen() ? 'aberto' : 'fechado'
        });
        openWhatsApp(quick.message);
      }
      setOpen(false);
    }
  });

  // Fecha ao clicar fora ou com Esc
  document.addEventListener('click', e => {
    if (!wrapper.contains(e.target)) setOpen(false);
  });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && popover.classList.contains('active')) {
      setOpen(false);
      toggleBtn?.focus();
    }
  });

  initBackToTop();
}

function initBackToTop() {
  const btn = document.getElementById('back-to-top');
  if (!btn) return;
  const onScroll = () => {
    const visible = window.scrollY > 400;
    btn.classList.toggle('visible', visible);
    btn.tabIndex = visible ? 0 : -1;
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    document.querySelector('.skip-link')?.focus({ preventScroll: true });
  });
  onScroll();
}
