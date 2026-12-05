/* ==========================================================================
   STATUS "ABERTO / FECHADO" AO VIVO
   Atualiza todo elemento com data-hours-status="arena|bar" (widget do
   WhatsApp e seção Localização). O HTML pré-renderizado traz um texto
   neutro; o status real é calculado no navegador e revisto a cada minuto.
   ========================================================================== */
import { CONFIG } from '../config.js';
import { getStatus, describeStatus, describeNextOpen } from '../utils/hours.js';

/** A recepção (WhatsApp) segue o horário da arena. */
export function isReceptionOpen(date = new Date()) {
  return getStatus(CONFIG.SCHEDULE.arena, date).open;
}

function update() {
  document.querySelectorAll('[data-hours-status]').forEach(el => {
    const schedule = CONFIG.SCHEDULE[el.dataset.hoursStatus];
    if (!schedule) return;
    const status = getStatus(schedule);
    el.dataset.open = String(status.open);
    const text = el.querySelector('.status-text') || el;
    text.textContent = describeStatus(status);
  });

  // Recado no widget quando a recepção está fechada
  const note = document.getElementById('whatsapp-closed-note');
  if (note) {
    const status = getStatus(CONFIG.SCHEDULE.arena);
    note.hidden = status.open;
    if (!status.open && status.nextOpen) {
      note.textContent = `Estamos fora do horário, mas pode mandar sua mensagem: respondemos ${describeNextOpen(status.nextOpen)}.`;
    }
  }
}

export function initHoursStatus() {
  update();
  setInterval(update, 60_000);
}
