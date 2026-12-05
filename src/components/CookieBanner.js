/* ==========================================================================
   AVISO DE COOKIES (LGPD). Comportamento em src/modules/consent.js
   ========================================================================== */
import { icon } from '../utils/html.js';

export function renderCookieBanner() {
  return `
    <section class="cookie-banner" id="cookie-banner" aria-labelledby="cookie-banner-title" hidden>
      <div class="cookie-banner-text">
        <h2 id="cookie-banner-title">${icon('cookie-bite')} Sua privacidade</h2>
        <p>
          Usamos cookies do Google Analytics para entender como o site é usado, por exemplo quantas pessoas
          pedem reserva. Eles só são ativados se você aceitar.
          <button type="button" class="cookie-link" data-action="open-modal" data-modal="modal-privacy">Política de Privacidade</button>
        </p>
      </div>
      <div class="cookie-banner-actions">
        <button type="button" class="btn btn-outline-cookie" data-consent="recusado">Recusar</button>
        <button type="button" class="btn btn-primary" data-consent="aceito">Aceitar</button>
      </div>
    </section>
  `;
}
