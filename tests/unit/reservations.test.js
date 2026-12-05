import { test } from 'node:test';
import assert from 'node:assert/strict';

import {
  RESERVATION_PRESETS,
  SERVICE_OPTIONS,
  REQUEST_TYPES,
  QUICK_MESSAGES,
  buildReservationMessage,
  buildEventMessage
} from '../../src/data/reservations.js';
import { buildWhatsAppUrl } from '../../src/utils/whatsapp.js';
import { CONFIG } from '../../src/config.js';

test('todo preset aponta para opções que existem nos selects', () => {
  const services = new Set(['', ...SERVICE_OPTIONS.map(o => o.value)]);
  const types = new Set(['', ...REQUEST_TYPES.map(o => o.value)]);
  for (const [key, preset] of Object.entries(RESERVATION_PRESETS)) {
    assert.ok(services.has(preset.service), `preset "${key}": serviço "${preset.service}" inexistente`);
    assert.ok(types.has(preset.type), `preset "${key}": tipo "${preset.type}" inexistente`);
    assert.ok(preset.title, `preset "${key}" sem título`);
  }
});

test('presets de quadra não pedem aula experimental', () => {
  for (const key of ['Beach Tennis', 'Vôlei de Praia']) {
    assert.equal(RESERVATION_PRESETS[key].type, 'Locação de Horário de Quadra');
  }
  assert.equal(RESERVATION_PRESETS['Futevôlei'].type, 'Aula Experimental de Futevôlei');
});

test('mensagem de reserva inclui assunto, modalidade e nome', () => {
  const msg = buildReservationMessage({ service: 'Beach Tennis', type: 'Day Use', name: 'Maria' });
  assert.match(msg, /\*Assunto:\* Day Use/);
  assert.match(msg, /\*Modalidade\/Serviço:\* Beach Tennis/);
  assert.match(msg, /\*Meu Nome:\* Maria/);
});

test('mensagem de reserva omite nome vazio e adapta pergunta para mesa', () => {
  const msg = buildReservationMessage({ service: 'Na Areia Bar', type: 'Reserva de Mesa', name: '' });
  assert.doesNotMatch(msg, /Meu Nome/);
  assert.match(msg, /reserva/i);
});

test('mensagem de evento formata a data em dd/mm/aaaa', () => {
  const msg = buildEventMessage({ type: 'Aniversário', people: 'Até 20 pessoas', name: 'Ana', date: '2027-01-15' });
  assert.match(msg, /15\/01\/2027/);
  assert.match(msg, /\*Responsável:\* Ana/);
});

test('mensagem de evento sem data não mostra a linha de data', () => {
  const msg = buildEventMessage({ type: 'Aniversário', people: 'Até 20 pessoas', name: 'Ana', date: '' });
  assert.doesNotMatch(msg, /Data desejada/);
});

test('link do WhatsApp usa o número configurado e codifica o texto', () => {
  const url = new URL(buildWhatsAppUrl('Olá & *teste*\nlinha 2'));
  assert.equal(url.origin + url.pathname, `https://wa.me/${CONFIG.WHATSAPP_PHONE}`);
  assert.equal(url.searchParams.get('text'), 'Olá & *teste*\nlinha 2');
});

test('número do WhatsApp tem formato internacional válido', () => {
  assert.match(CONFIG.WHATSAPP_PHONE, /^55\d{10,11}$/);
});

test('mensagens rápidas têm ids únicos', () => {
  const ids = QUICK_MESSAGES.map(q => q.id);
  assert.equal(new Set(ids).size, ids.length);
});
