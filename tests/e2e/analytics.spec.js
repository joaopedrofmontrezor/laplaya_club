import { test, expect } from './fixtures.js';

/** Eventos enfileirados para o Vercel Web Analytics (window.vaq). */
async function events(page) {
  return page.evaluate(() =>
    (window.vaq || []).filter(([type]) => type === 'event').map(([, e]) => ({ name: e.name, ...e.data }))
  );
}

async function lastEvent(page, name) {
  const list = (await events(page)).filter(e => e.name === name);
  return list.at(-1);
}

test.describe('analytics', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
  });

  test('carrega o script do Vercel Analytics do próprio domínio', async ({ page }) => {
    await expect(page.locator('script[src="/_vercel/insights/script.js"]')).toHaveCount(1);
  });

  test('agendamento registra modal aberto e conversão, sem dados pessoais', async ({ page }) => {
    await page.locator('#tab-beachtennis [data-action="reserve"]').click();
    expect(await lastEvent(page, 'modal_aberto')).toEqual({
      name: 'modal_aberto',
      modal: 'reservation',
      preset: 'Beach Tennis',
      secao: 'arena'
    });

    await page.locator('#res-name').fill('Maria da Silva');
    await page.locator('#reservation-form [type="submit"]').click();
    expect(await lastEvent(page, 'whatsapp_enviado')).toEqual({
      name: 'whatsapp_enviado',
      origem: 'agendamento',
      servico: 'Beach Tennis',
      tipo: 'Locação de Horário de Quadra'
    });

    expect(JSON.stringify(await events(page))).not.toContain('Maria');
  });

  test('formulário inválido não conta como conversão', async ({ page }) => {
    await page.locator('.hero [data-preset="Geral"]').click();
    await page.locator('#reservation-form [type="submit"]').click();
    expect(await lastEvent(page, 'whatsapp_enviado')).toBeUndefined();
  });

  test('orçamento de evento registra conversão', async ({ page }) => {
    await page.locator('[data-modal="modal-events"]').click();
    await page.locator('#evt-name').fill('Empresa X');
    await page.locator('#events-form [type="submit"]').click();
    expect(await lastEvent(page, 'whatsapp_enviado')).toMatchObject({
      origem: 'orcamento_evento',
      tipo: 'Aniversário',
      pessoas: 'Até 20 pessoas'
    });
    expect(JSON.stringify(await events(page))).not.toContain('Empresa X');
  });

  test('widget registra abertura e mensagem rápida', async ({ page }) => {
    await page.locator('.whatsapp-btn').click();
    expect(await lastEvent(page, 'widget_whatsapp_aberto')).toBeTruthy();
    await page.locator('[data-message-id="aula"]').click();
    expect(await lastEvent(page, 'whatsapp_enviado')).toMatchObject({ origem: 'widget', assunto: 'aula' });
  });

  test('troca de aba registra a modalidade', async ({ page }) => {
    await page.locator('#tabbtn-futevolei').click();
    expect(await lastEvent(page, 'aba_modalidade')).toMatchObject({ modalidade: 'Futevôlei' });
  });

  test('links externos registram destino e seção', async ({ page }) => {
    // Evita abrir a aba nova de verdade
    await page.evaluate(() => document.addEventListener('click', e => e.preventDefault()));
    await page.locator('#localizacao .maps-link').click();
    expect(await lastEvent(page, 'link_externo')).toMatchObject({ destino: 'google_maps', secao: 'localizacao' });

    await page.locator('#programacao a[href*="_naareiabar"]').click();
    expect(await lastEvent(page, 'link_externo')).toMatchObject({ destino: 'instagram_bar', secao: 'programacao' });
  });

  test('GA4 configurado com consentimento negado e recebendo os eventos', async ({ page }) => {
    await expect(page.locator('script[src*="googletagmanager.com/gtag/js?id=G-"]')).toHaveCount(1);
    await page.locator('.whatsapp-btn').click();
    await page.locator('[data-message-id="quadra"]').click();

    const dataLayer = await page.evaluate(() => window.dataLayer.map(args => [...args]));
    const consent = dataLayer.find(([cmd, type]) => cmd === 'consent' && type === 'default');
    expect(consent[2]).toMatchObject({ analytics_storage: 'denied', ad_storage: 'denied' });
    expect(dataLayer.find(([cmd]) => cmd === 'config')[1]).toMatch(/^G-[A-Z0-9]+$/);
    expect(dataLayer).toContainEqual(['event', 'whatsapp_enviado', { origem: 'widget', assunto: 'quadra' }]);
  });
});
