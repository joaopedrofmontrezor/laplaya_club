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
   - consentimento           { escolha: aceito | recusado }
   ========================================================================== */
import { inject, track as vercelTrack } from '@vercel/analytics';
import { CONFIG } from '../config.js';
import { getConsent, onConsentChange } from './consent.js';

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

let ga4Loaded = false;

/** Carrega o GA4. Só é chamado depois que o visitante aceita os cookies. */
function loadGA4(id) {
  window[`ga-disable-${id}`] = false;
  if (ga4Loaded) {
    window.gtag('consent', 'update', { analytics_storage: 'granted' });
    return;
  }
  ga4Loaded = true;
  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag() {
    window.dataLayer.push(arguments);
  };
  // Só análise: nenhum uso para anúncios
  window.gtag('consent', 'default', {
    analytics_storage: 'granted',
    ad_storage: 'denied',
    ad_user_data: 'denied',
    ad_personalization: 'denied'
  });
  window.gtag('js', new Date());
  window.gtag('config', id);

  const script = document.createElement('script');
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(id)}`;
  document.head.appendChild(script);
}

/** Visitante recusou depois de ter aceitado: para o GA4 e apaga os cookies dele. */
function disableGA4(id) {
  window[`ga-disable-${id}`] = true;
  if (typeof window.gtag === 'function') window.gtag('consent', 'update', { analytics_storage: 'denied' });
  const host = window.location.hostname;
  const domains = ['', host, `.${host}`, `.${host.split('.').slice(-2).join('.')}`];
  document.cookie
    .split(';')
    .map(c => c.split('=')[0].trim())
    .filter(name => name === '_ga' || name.startsWith('_ga_'))
    .forEach(name =>
      domains.forEach(domain => {
        document.cookie = `${name}=; Max-Age=0; path=/${domain ? `; domain=${domain}` : ''}`;
      })
    );
}

export function initAnalytics() {
  const { vercel, ga4Id } = CONFIG.ANALYTICS;
  if (vercel) inject({ mode: isDev ? 'development' : 'production', debug: false });

  if (ga4Id) {
    // LGPD: o GA4 (com cookies) só é carregado depois do "Aceitar"
    if (getConsent() === 'aceito') loadGA4(ga4Id);
    onConsentChange(choice => {
      // Taxa de aceite, medida sem cookies (Vercel)
      track('consentimento', { escolha: choice });
      if (choice === 'aceito') loadGA4(ga4Id);
      else disableGA4(ga4Id);
    });
  }
  trackOutboundLinks();
}
