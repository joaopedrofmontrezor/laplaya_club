/* ==========================================================================
   LA PLAYA CLUB & NA AREIA BAR - APPLICATION ENTRY
   ========================================================================== */
import './styles/main.css';

import { initHeader } from './components/Header.js';
import { initArena } from './components/Arena.js';
import { initWhatsAppWidget } from './components/WhatsAppWidget.js';
import { initModals } from './modules/modals.js';
import { initAnalytics } from './modules/analytics.js';
import { initConsentBanner, getConsent, onConsentChange } from './modules/consent.js';
import { initLocationMap } from './components/Location.js';
import { initHoursStatus } from './modules/hoursStatus.js';

function init() {
  // O HTML já chega pronto: é pré-renderizado pelo plugin em vite.config.js
  // (em `npm run dev` e em `npm run build`). Aqui só ligamos a interatividade.
  initAnalytics();
  initConsentBanner();
  const loadMap = initLocationMap({ autoload: getConsent() === 'aceito' });
  onConsentChange(choice => choice === 'aceito' && loadMap?.());
  initHeader();
  initArena();
  initModals();
  initWhatsAppWidget();
  initHoursStatus();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}
