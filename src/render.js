/* ==========================================================================
   Monta o HTML completo da página.
   Usado no build (pré-renderização no index.html, ótimo para SEO e para o
   primeiro carregamento) e como fallback no navegador.
   ========================================================================== */
import { renderHeader } from './components/Header.js';
import { renderHero } from './components/Hero.js';
import { renderArena } from './components/Arena.js';
import { renderBar } from './components/Bar.js';
import { renderEvents } from './components/Events.js';
import { renderLocation } from './components/Location.js';
import { renderFooter } from './components/Footer.js';
import { renderModals } from './components/Modals.js';
import { renderWhatsAppWidget } from './components/WhatsAppWidget.js';
import { renderCookieBanner } from './components/CookieBanner.js';
import { renderPrivacyModal } from './components/PrivacyPolicy.js';
import { resetIconSprite, renderIconSprite } from './utils/html.js';

export function renderApp() {
  resetIconSprite();
  const html = [
    renderHeader(),
    '<main id="conteudo" tabindex="-1">',
    renderHero(),
    renderArena(),
    renderBar(),
    renderEvents(),
    renderLocation(),
    '</main>',
    renderFooter(),
    renderModals(),
    renderPrivacyModal(),
    renderWhatsAppWidget(),
    renderCookieBanner()
  ].join('');
  // O sprite vem por último: só agora sabemos quais ícones foram usados.
  return html + renderIconSprite();
}
