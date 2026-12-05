import { test as base, expect } from '@playwright/test';

/**
 * - Bloqueia requisições externas (mapa do Google): testes rápidos e estáveis.
 * - Troca window.open por um espião: guarda os links do WhatsApp sem abrir abas.
 * - Falha o teste se a página lançar erro de JavaScript.
 */
export const test = base.extend({
  page: async ({ page, baseURL }, use) => {
    const errors = [];
    page.on('pageerror', err => errors.push(err.message));
    await page.route('**/*', route => (route.request().url().startsWith(baseURL) ? route.continue() : route.abort()));
    await page.addInitScript(() => {
      window.__opened = [];
      window.open = url => {
        window.__opened.push(url);
        return null;
      };
    });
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
