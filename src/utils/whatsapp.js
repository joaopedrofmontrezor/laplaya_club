import { CONFIG } from '../config.js';

export function buildWhatsAppUrl(message) {
  return `https://wa.me/${CONFIG.WHATSAPP_PHONE}?text=${encodeURIComponent(message)}`;
}

export function openWhatsApp(message) {
  window.open(buildWhatsAppUrl(message), '_blank', 'noopener');
}
