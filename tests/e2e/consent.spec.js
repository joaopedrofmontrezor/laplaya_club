import { test, expect } from './fixtures.js';

const GA_SCRIPT = 'script[src*="googletagmanager.com/gtag/js"]';
const banner = page => page.locator('#cookie-banner');

async function gaConfig(page) {
  return page.evaluate(() => (window.dataLayer || []).map(args => [...args]));
}

test.describe('primeira visita', () => {
  test.use({ consent: null });

  test('mostra o aviso e não carrega GA nem mapa antes da escolha', async ({ page }) => {
    await page.goto('/');
    await expect(banner(page)).toBeVisible();
    await expect(banner(page).locator('[data-consent="recusado"]')).toBeVisible();
    await expect(page.locator(GA_SCRIPT)).toHaveCount(0);
    await expect(page.locator('#map-wrapper iframe')).toHaveCount(0);
    expect(await page.evaluate(() => document.cookie)).not.toContain('_ga');
  });

  test('Aceitar carrega o GA4 (sem anúncios), o mapa e lembra a escolha', async ({ page }) => {
    await page.goto('/');
    await banner(page).locator('[data-consent="aceito"]').click();
    await expect(banner(page)).toBeHidden();

    await expect(page.locator(GA_SCRIPT)).toHaveCount(1);
    await expect(page.locator(GA_SCRIPT)).toHaveAttribute('src', /id=G-WRSSK9F1LY/);
    const dataLayer = await gaConfig(page);
    const consent = dataLayer.find(([cmd, type]) => cmd === 'consent' && type === 'default');
    expect(consent[2]).toEqual({
      analytics_storage: 'granted',
      ad_storage: 'denied',
      ad_user_data: 'denied',
      ad_personalization: 'denied'
    });
    await expect(page.locator('#map-wrapper iframe')).toHaveCount(1);

    await page.reload();
    await expect(banner(page)).toBeHidden();
    await expect(page.locator(GA_SCRIPT)).toHaveCount(1);
  });

  test('Recusar não carrega o GA4 e lembra a escolha', async ({ page }) => {
    await page.goto('/');
    await banner(page).locator('[data-consent="recusado"]').click();
    await expect(banner(page)).toBeHidden();
    await expect(page.locator(GA_SCRIPT)).toHaveCount(0);

    await page.reload();
    await expect(banner(page)).toBeHidden();
    await expect(page.locator(GA_SCRIPT)).toHaveCount(0);
  });

  test('link da política no aviso abre o modal de privacidade', async ({ page }) => {
    await page.goto('/');
    await banner(page).locator('[data-modal="modal-privacy"]').click();
    await expect(page.locator('#modal-privacy')).toBeVisible();
    await expect(page.locator('#modal-privacy')).toContainText('47.479.182/0001-99');
  });
});

test.describe('com cookies aceitos', () => {
  test.use({ consent: 'aceito' });

  test('conversão chega ao GA4', async ({ page }) => {
    await page.goto('/');
    await expect(banner(page)).toBeHidden();
    await page.locator('.whatsapp-btn').click();
    await page.locator('[data-message-id="quadra"]').click();
    const sent = (await gaConfig(page)).find(([cmd, name]) => cmd === 'event' && name === 'whatsapp_enviado');
    expect(sent[2]).toMatchObject({
      origem: 'widget',
      assunto: 'quadra',
      atendimento: expect.stringMatching(/aberto|fechado/)
    });
  });

  test('mudar para Recusar desliga o GA4 e apaga os cookies _ga', async ({ page }) => {
    await page.goto('/');
    await page.evaluate(() => {
      document.cookie = '_ga=GA1.1.123.456; path=/';
      document.cookie = '_ga_WRSSK9F1LY=GS1.1.789; path=/';
    });
    await page.locator('footer [data-action="cookie-preferences"]').click();
    await expect(banner(page)).toBeVisible();
    await banner(page).locator('[data-consent="recusado"]').click();

    expect(await page.evaluate(() => window['ga-disable-G-WRSSK9F1LY'])).toBe(true);
    expect(await gaConfig(page)).toContainEqual(['consent', 'update', { analytics_storage: 'denied' }]);
    expect(await page.evaluate(() => document.cookie)).not.toContain('_ga');
  });
});

test.describe('visitante que recusou', () => {
  test('mapa carrega só ao clicar em "Mostrar mapa"', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('#map-wrapper iframe')).toHaveCount(0);
    await page.locator('[data-action="load-map"]').click();
    await expect(page.locator('#map-wrapper iframe')).toHaveAttribute('src', /google\.com\/maps/);
  });

  test('preferências no rodapé reabrem o aviso, também a partir da política', async ({ page }) => {
    await page.goto('/');
    await page.locator('footer [data-modal="modal-privacy"]').click();
    await page.locator('#modal-privacy [data-action="cookie-preferences"]').click();
    await expect(page.locator('#modal-privacy')).toBeHidden();
    await expect(banner(page)).toBeVisible();
  });
});
