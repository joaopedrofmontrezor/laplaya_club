import { test, expect } from './fixtures.js';

test.describe('página', () => {
  test('carrega pré-renderizada, sem imagens quebradas e sem rolagem horizontal', async ({ page }) => {
    const response = await page.goto('/');
    // O conteúdo já vem no HTML (SEO), antes de qualquer JavaScript
    expect(await response.text()).toContain('Sua Experiência');

    await expect(page.locator('h1')).toHaveCount(1);
    const broken = await page.evaluate(() =>
      [...document.images].filter(img => img.complete && img.naturalWidth === 0).map(img => img.src)
    );
    expect(broken).toEqual([]);

    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth
    );
    expect(overflow).toBeLessThanOrEqual(0);
  });

  test('fontes e ícones vêm do próprio site', async ({ page }) => {
    const external = [];
    page.on('request', req => {
      const url = req.url();
      const allowed = ['http://localhost', 'https://www.google.com/maps', 'https://www.googletagmanager.com/gtag/js'];
      if (!allowed.some(prefix => url.startsWith(prefix))) external.push(url);
    });
    await page.goto('/');
    await page.evaluate(() => document.fonts.ready);
    expect(external).toEqual([]);
    expect(await page.evaluate(() => document.fonts.check('800 16px "Montserrat Variable"'))).toBe(true);
    await expect(page.locator('svg.icon').first()).toBeVisible();
  });

  test('meta tags de compartilhamento e dados estruturados', async ({ page, request }) => {
    await page.goto('/');
    const ogImage = await page.locator('meta[property="og:image"]').getAttribute('content');
    expect(ogImage).toMatch(/^https:\/\/.+\/assets\/img\/og-image\.jpg$/);
    expect((await request.get('/assets/img/og-image.jpg')).ok()).toBe(true);

    const jsonLd = await page.locator('script[type="application/ld+json"]').textContent();
    const data = JSON.parse(jsonLd);
    expect(data.address.addressLocality).toBe('Matão');
  });
});
