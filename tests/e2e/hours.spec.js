import { test, expect } from './fixtures.js';

const widgetStatus = page => page.locator('#whatsapp-popover [data-hours-status="arena"]');

test.describe('status do atendimento', () => {
  test('dentro do horário: aberto, sem recado', async ({ page }) => {
    await page.clock.setFixedTime(new Date('2026-12-07T10:00:00-03:00')); // segunda, 10h
    await page.goto('/');
    await page.locator('.whatsapp-btn').click();
    await expect(widgetStatus(page)).toHaveText(/Aberto agora · até 22h30/);
    await expect(widgetStatus(page)).toHaveAttribute('data-open', 'true');
    await expect(page.locator('#whatsapp-closed-note')).toBeHidden();

    await expect(page.locator('.hours-badge[data-hours-status="arena"]')).toHaveText('Aberto agora · até 22h30');
    await expect(page.locator('.hours-badge[data-hours-status="bar"]')).toHaveText('Fechado · abre quarta às 17h');
  });

  test('fora do horário: fechado, com recado de quando responde', async ({ page }) => {
    await page.clock.setFixedTime(new Date('2026-12-07T23:15:00-03:00')); // segunda, 23h15
    await page.goto('/');
    await page.locator('.whatsapp-btn').click();
    await expect(widgetStatus(page)).toHaveText(/Fechado · abre amanhã às 07h/);
    await expect(widgetStatus(page)).toHaveAttribute('data-open', 'false');
    await expect(page.locator('#whatsapp-closed-note')).toBeVisible();
    await expect(page.locator('#whatsapp-closed-note')).toContainText('respondemos amanhã às 07h');

    // A conversão registra que veio fora do horário
    await page.locator('[data-message-id="quadra"]').click();
    const event = await page.evaluate(() =>
      (window.vaq || []).filter(([t, e]) => t === 'event' && e.name === 'whatsapp_enviado').at(-1)
    );
    expect(event[1].data).toMatchObject({ origem: 'widget', atendimento: 'fechado' });
  });

  test('status muda sozinho quando o horário vira', async ({ page }) => {
    await page.clock.install({ time: new Date('2026-12-07T22:29:30-03:00') });
    await page.goto('/');
    const badge = page.locator('.hours-badge[data-hours-status="arena"]');
    await expect(badge).toHaveText(/Fecha em breve/);
    await page.clock.runFor(61_000);
    await expect(badge).toHaveText('Fechado · abre amanhã às 07h');
  });
});
