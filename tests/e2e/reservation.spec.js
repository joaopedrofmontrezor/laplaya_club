import { test, expect, lastWhatsApp } from './fixtures.js';

const modal = page => page.locator('#modal-reservation');

test.describe('agendamento pelo WhatsApp', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
  });

  test('Beach Tennis pré-seleciona locação e envia mensagem correta', async ({ page }) => {
    await page.locator('#tab-beachtennis [data-action="reserve"]').click();
    await expect(modal(page)).toBeVisible();
    await expect(page.locator('#modal-res-title')).toHaveText('Reservar Beach Tennis');
    await expect(page.locator('#res-sport')).toHaveValue('Beach Tennis');
    await expect(page.locator('#res-type')).toHaveValue('Locação de Horário de Quadra');
    await expect(page.locator('#res-sport')).toBeFocused();

    await page.locator('#res-name').fill('Maria');
    await page.locator('#reservation-form [type="submit"]').click();

    const wa = await lastWhatsApp(page);
    expect(wa.base).toBe('https://wa.me/5516999641866');
    expect(wa.text).toContain('*Assunto:* Locação de Horário de Quadra');
    expect(wa.text).toContain('*Modalidade/Serviço:* Beach Tennis');
    expect(wa.text).toContain('*Meu Nome:* Maria');
    await expect(modal(page)).toBeHidden();
  });

  test('botão geral exige escolher modalidade e tipo', async ({ page }) => {
    await page.locator('.hero [data-preset="Geral"]').click();
    await page.locator('#reservation-form [type="submit"]').click();
    await expect(page.locator('#modal-reservation .form-error')).toBeVisible();
    expect(await lastWhatsApp(page)).toBeNull();

    await page.locator('#res-sport').selectOption('Futevôlei');
    await page.locator('#res-type').selectOption('Aula Experimental de Futevôlei');
    await page.locator('#reservation-form [type="submit"]').click();
    expect((await lastWhatsApp(page)).text).toContain('Futevôlei');
  });

  test('preset não herda a escolha da abertura anterior', async ({ page }) => {
    await page.locator('#tab-beachtennis [data-action="reserve"]').click();
    await page.keyboard.press('Escape');
    await page.locator('.arena-card [data-preset="Day Use"]').click();
    await expect(page.locator('#res-sport')).toHaveValue('');
    await expect(page.locator('#res-type')).toHaveValue('Day Use');
  });

  test('Esc fecha, devolve o foco e libera a rolagem', async ({ page }) => {
    const trigger = page.locator('.reception-banner [data-action="reserve"]');
    await trigger.click();
    await expect(modal(page)).toBeVisible();
    expect(await page.evaluate(() => document.body.style.overflow)).toBe('hidden');

    await page.keyboard.press('Escape');
    await expect(modal(page)).toBeHidden();
    await expect(trigger).toBeFocused();
    expect(await page.evaluate(() => document.body.style.overflow)).toBe('');
  });

  test('clique no fundo escuro fecha o modal', async ({ page }) => {
    await page.locator('.reception-banner [data-action="reserve"]').click();
    await modal(page).click({ position: { x: 5, y: 5 } });
    await expect(modal(page)).toBeHidden();
  });

  test('Tab fica preso dentro do modal', async ({ page }) => {
    await page.locator('.reception-banner [data-action="reserve"]').click();
    for (let i = 0; i < 8; i++) {
      await page.keyboard.press('Tab');
      expect(
        await page.evaluate(() => document.getElementById('modal-reservation').contains(document.activeElement))
      ).toBe(true);
    }
  });
});

test.describe('cardápio e eventos', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
  });

  test('cardápio troca abas e passa para reserva de mesa', async ({ page }) => {
    await page.locator('[data-modal="modal-menu"]').click();
    await expect(page.locator('#modal-menu')).toBeVisible();
    await page.locator('#tabbtn-menu-porcoes').click();
    await expect(page.locator('#menu-porcoes')).toBeVisible();
    await expect(page.locator('#menu-drinks')).toBeHidden();

    await page.locator('#modal-menu [data-preset="Reserva no Bar"]').click();
    await expect(page.locator('#modal-menu')).toBeHidden();
    await expect(modal(page)).toBeVisible();
    await expect(page.locator('#res-type')).toHaveValue('Reserva de Mesa');
  });

  test('orçamento de evento exige nome e formata a data', async ({ page }) => {
    await page.locator('[data-modal="modal-events"]').click();
    await page.locator('#events-form [type="submit"]').click();
    await expect(page.locator('#modal-events .form-error')).toBeVisible();

    await page.locator('#evt-name').fill('Empresa X');
    await page.locator('#evt-date').fill('2030-01-15');
    await page.locator('#events-form [type="submit"]').click();

    const wa = await lastWhatsApp(page);
    expect(wa.text).toContain('*Responsável:* Empresa X');
    expect(wa.text).toContain('15/01/2030');
  });
});
