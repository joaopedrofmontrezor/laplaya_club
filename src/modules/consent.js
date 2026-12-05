/* ==========================================================================
   CONSENTIMENTO (LGPD)
   Guarda a escolha do visitante sobre cookies de análise (Google Analytics).
   Sem escolha registrada, nada que use cookies é carregado.
   ========================================================================== */

import { closeModal } from './modals.js';

const STORAGE_KEY = 'laplaya_consent';
// Mude a versão quando a política mudar de forma relevante: todos verão o aviso de novo.
const POLICY_VERSION = 1;
const listeners = new Set();

/** 'aceito' | 'recusado' | null (ainda não escolheu) */
export function getConsent() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    if (saved?.version !== POLICY_VERSION) return null;
    return saved.analytics ? 'aceito' : 'recusado';
  } catch {
    return null;
  }
}

export function setConsent(choice) {
  try {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({ analytics: choice === 'aceito', version: POLICY_VERSION, date: new Date().toISOString() })
    );
  } catch {
    // Navegação privada sem storage: a escolha vale só para esta visita
  }
  listeners.forEach(fn => fn(choice));
}

/** Avisa quando o visitante muda a escolha. */
export function onConsentChange(fn) {
  listeners.add(fn);
}

export function initConsentBanner() {
  const banner = document.getElementById('cookie-banner');
  if (!banner) return;

  const show = () => {
    banner.hidden = false;
  };
  const hide = () => {
    banner.hidden = true;
  };

  if (!getConsent()) show();

  banner.addEventListener('click', e => {
    const btn = e.target.closest('[data-consent]');
    if (!btn) return;
    setConsent(btn.dataset.consent);
    hide();
  });

  // "Preferências de cookies" no rodapé reabre o aviso
  document.addEventListener('click', e => {
    if (!e.target.closest('[data-action="cookie-preferences"]')) return;
    closeModal({ restoreFocus: false });
    show();
    banner.querySelector('[data-consent="aceito"]')?.focus();
  });
}
