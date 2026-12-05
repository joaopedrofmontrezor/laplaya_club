import { test as base, expect } from '@playwright/test';

/**
 * - Bloqueia requisições externas (mapa do Google): testes rápidos e estáveis.
 * - Troca window.open por um espião: guarda os links do WhatsApp sem abrir abas.
 * - Falha o teste se a página lançar erro de JavaScript.
 */
export const test = base.extend({
  // Escolha de cookies já salva antes da visita: 'aceito' | 'recusado' | null (primeira visita).
  // Padrão 'recusado' para o aviso não cobrir os botões nos outros testes.
  consent: ['recusado', { option: true }],

  page: async ({ page, baseURL, consent }, use) => {
    const errors = [];
    page.on('pageerror', err => errors.push(err.message));
    await page.route('**/*', route => (route.request().url().startsWith(baseURL) ? route.continue() : route.abort()));
    await page.addInitScript(choice => {
      if (window !== window.top) return; // iframes (mapa) não interessam
      if (choice && !sessionStorage.getItem('__consentSeeded')) {
        localStorage.setItem('laplaya_consent', JSON.stringify({ analytics: choice === 'aceito', version: 1 }));
        sessionStorage.setItem('__consentSeeded', '1');
      }
      window.__opened = [];
      window.open = url => {
        window.__opened.push(url);
        return null;
      };
    }, consent);
    await use(page);
    expect(errors, 'erros de JavaScript na página').toEqual([]);
  }
});

export { expect };

/** Último link aberto via window.open, já decodificado. */
export async function lastWhatsApp(page) {
  const url = await page.evaluate(() => window.__opened.at(-1));
  if (!url) return null;
  const parsed = new URL(url);
  return { url, base: parsed.origin + parsed.pathname, text: parsed.searchParams.get('text') };
}
