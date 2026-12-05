/* ==========================================================================
   ANALYTICS
   Um único track() para o site todo, enviado aos provedores ativos em
   CONFIG.ANALYTICS. Nenhum dado pessoal (nome, telefone) é enviado.

   Eventos:
   - whatsapp_enviado        conversão: visitante foi para o WhatsApp
                             { origem: agendamento | orcamento_evento | widget, servico/tipo/assunto }
   - modal_aberto            { modal, preset, secao }
   - widget_whatsapp_aberto  { secao }
   - aba_modalidade          { modalidade }
   - link_externo            { destino: instagram_club | instagram_bar | google_maps | <host>, secao }
   ========================================================================== */
import { inject, track as vercelTrack } from '@vercel/analytics';
import { CONFIG } from '../config.js';

const isDev = import.meta.env?.DEV ?? false;

/** Envia um evento para todos os provedores ativos. Nunca quebra a página. */
export function track(name, props = {}) {
  try {
    if (CONFIG.ANALYTICS.vercel) vercelTrack(name, props);
    if (typeof window.gtag === 'function') window.gtag('event', name, props);
    if (isDev) console.debug('[analytics]', name, props);
  } catch (err) {
    if (isDev) console.warn('[analytics] falha ao enviar', name, err);
  }
}

/** Nome da seção onde o elemento está (para saber qual CTA converte mais). */
export function sectionOf(el) {
  const area = el?.closest?.('section[id], [role="dialog"][id], #mobile-drawer, header, footer, #whatsapp-floating');
  if (!area) return 'desconhecida';
  return area.id || area.tagName.toLowerCase();
}

/** Seção que está no meio da tela agora (para eventos sem elemento de origem). */
export function currentSection() {
  return sectionOf(document.elementFromPoint(window.innerWidth / 2, window.innerHeight / 2));
}

function destinationOf(url) {
  if (url.href.startsWith(CONFIG.INSTAGRAM_CLUB)) return 'instagram_club';
  if (url.href.startsWith(CONFIG.INSTAGRAM_BAR)) return 'instagram_bar';
  if (/(^|\.)google\.[a-z.]+$/.test(url.hostname) && url.href.includes('maps')) return 'google_maps';
  return url.hostname;
}

function trackOutboundLinks() {
  document.addEventListener('click', e => {
    const link = e.target.closest?.('a[href]');
    if (!link) return;
    const url = new URL(link.href, window.location.href);
    if (url.origin === window.location.origin) return;
    track('link_externo', { destino: destinationOf(url), secao: sectionOf(link) });
  });
}

function loadGA4(id) {
  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag() {
    window.dataLayer.push(arguments);
  };
  // LGPD: sem cookies até o visitante consentir (aviso de cookies ainda não existe).
  // O GA4 recebe só sinais anônimos (Consent Mode v2).
  window.gtag('consent', 'default', {
    analytics_storage: 'denied',
    ad_storage: 'denied',
    ad_user_data: 'denied',
    ad_personalization: 'denied'
  });
  window.gtag('js', new Date());
  window.gtag('config', id, { anonymize_ip: true });

  const script = document.createElement('script');
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(id)}`;
  document.head.appendChild(script);
}

export function initAnalytics() {
  const { vercel, ga4Id } = CONFIG.ANALYTICS;
  if (vercel) inject({ mode: isDev ? 'development' : 'production', debug: false });
  if (ga4Id) loadGA4(ga4Id);
  trackOutboundLinks();
}
