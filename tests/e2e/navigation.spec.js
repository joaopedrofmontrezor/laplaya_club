import { test, expect, lastWhatsApp } from './fixtures.js';

test.describe('abas de modalidades', () => {
  test('clique e setas do teclado', async ({ page }) => {
    await page.goto('/');
    await page.locator('#tabbtn-futevolei').click();
    await expect(page.locator('#tab-futevolei')).toBeVisible();
    await expect(page.locator('#tab-beachtennis')).toBeHidden();
    await expect(page.locator('#tabbtn-futevolei')).toHaveAttribute('aria-selected', 'true');

    await page.keyboard.press('ArrowRight');
    await expect(page.locator('#tabbtn-voleipraia')).toBeFocused();
    await expect(page.locator('#tab-voleipraia')).toBeVisible();

    await page.keyboard.press('ArrowRight'); // volta ao início
    await expect(page.locator('#tab-beachtennis')).toBeVisible();
  });
});

test.describe('widget do WhatsApp', () => {
  test('mensagem rápida abre o WhatsApp e fecha o popover', async ({ page }) => {
    await page.goto('/');
    const toggle = page.locator('.whatsapp-btn');
    await toggle.click();
    await expect(page.locator('#whatsapp-popover')).toBeVisible();
    await expect(toggle).toHaveAttribute('aria-expanded', 'true');

    await page.locator('[data-message-id="bar"]').click();
    expect((await lastWhatsApp(page)).text).toContain('Reserva de Mesa');
    await expect(page.locator('#whatsapp-popover')).toBeHidden();
  });
});

test.describe('rolagem', () => {
  test('menu destaca a seção visível e botão voltar ao topo aparece', async ({ page, isMobile }) => {
    await page.goto('/');
    await page.evaluate(() => {
      document.documentElement.style.scrollBehavior = 'auto';
      document.getElementById('localizacao').scrollIntoView();
    });
    await expect(page.locator('#back-to-top')).toHaveClass(/visible/);
    if (!isMobile) {
      await expect(page.locator('.nav-link.active')).toHaveAttribute('href', '#localizacao');
    }
  });
});

test.describe('menu mobile', () => {
  test.skip(({ isMobile }) => !isMobile, 'só no celular');

  test('abre, fecha com Esc e com link', async ({ page }) => {
    await page.goto('/');
    const drawer = page.locator('#mobile-drawer');
    const hamburger = page.locator('#hamburger-btn');

    await hamburger.click();
    await expect(drawer).toHaveClass(/open/);
    await expect(hamburger).toHaveAttribute('aria-expanded', 'true');
    await expect(page.locator('#drawer-close')).toBeFocused();

    await page.keyboard.press('Escape');
    await expect(drawer).not.toHaveClass(/open/);
    await expect(hamburger).toBeFocused();

    await hamburger.click();
    await page.locator('.drawer-link[href="#bar"]').click();
    await expect(drawer).not.toHaveClass(/open/);
    expect(await page.evaluate(() => document.body.style.overflow)).toBe('');
  });

  test('botão do menu abre o agendamento', async ({ page }) => {
    await page.goto('/');
    await page.locator('#hamburger-btn').click();
    await page.locator('#mobile-drawer [data-action="reserve"]').click();
    await expect(page.locator('#mobile-drawer')).not.toHaveClass(/open/);
    await expect(page.locator('#modal-reservation')).toBeVisible();
    expect(await page.evaluate(() => document.body.style.overflow)).toBe('hidden');
    expect(await lastWhatsApp(page)).toBeNull();
  });
});
