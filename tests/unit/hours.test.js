import { test } from 'node:test';
import assert from 'node:assert/strict';

import { CONFIG } from '../../src/config.js';
import { getStatus, describeStatus, formatSchedule, formatTime, zonedNow } from '../../src/utils/hours.js';

const { arena, bar } = CONFIG.SCHEDULE;
// Datas com fuso explícito de São Paulo (-03:00). 07/12/2026 é segunda-feira.
const at = iso => new Date(iso);

test('usa o fuso de São Paulo, não o do aparelho', () => {
  // 02:00 UTC de terça = 23:00 de segunda em São Paulo
  assert.deepEqual(zonedNow(at('2026-12-08T02:00:00Z')), { day: 1, minutes: 23 * 60 });
});

test('arena aberta no meio do dia, com horário de fechamento', () => {
  assert.equal(describeStatus(getStatus(arena, at('2026-12-07T10:00:00-03:00'))), 'Aberto agora · até 22h30');
});

test('avisa "fecha em breve" nos últimos 30 minutos', () => {
  assert.equal(describeStatus(getStatus(arena, at('2026-12-07T22:05:00-03:00'))), 'Fecha em breve · até 22h30');
});

test('fechamento é exclusivo: 22h30 em ponto já está fechado', () => {
  assert.equal(getStatus(arena, at('2026-12-07T22:30:00-03:00')).open, false);
});

test('de madrugada abre "hoje"; depois de fechar abre "amanhã"', () => {
  assert.equal(describeStatus(getStatus(arena, at('2026-12-07T05:00:00-03:00'))), 'Fechado · abre hoje às 07h');
  assert.equal(describeStatus(getStatus(arena, at('2026-12-07T23:00:00-03:00'))), 'Fechado · abre amanhã às 07h');
});

test('bar fechado na segunda abre na quarta; sábado vai até meia-noite', () => {
  assert.equal(describeStatus(getStatus(bar, at('2026-12-07T20:00:00-03:00'))), 'Fechado · abre quarta às 17h');
  assert.equal(describeStatus(getStatus(bar, at('2026-12-12T23:50:00-03:00'))), 'Fecha em breve · até meia-noite');
  assert.equal(describeStatus(getStatus(bar, at('2026-12-12T15:00:00-03:00'))), 'Aberto agora · até meia-noite');
});

test('texto da página agrupa dias com o mesmo horário', () => {
  assert.deepEqual(formatSchedule(arena), ['Segunda a Sexta: 07h às 22h30', 'Sábado e Domingo: 07h às 20h']);
  assert.deepEqual(formatSchedule(bar), [
    'Segunda e Terça: fechado',
    'Quarta a Sexta: 17h às 23h30',
    'Sábado: 11h às 00h',
    'Domingo: 11h às 21h'
  ]);
});

test('formato de hora', () => {
  assert.equal(formatTime('07:00'), '07h');
  assert.equal(formatTime('22:30'), '22h30');
  assert.equal(formatTime('24:00'), '00h');
});

test('agenda bem formada: HH:MM e início antes do fim', () => {
  for (const [name, schedule] of Object.entries(CONFIG.SCHEDULE)) {
    for (const [day, ranges] of Object.entries(schedule)) {
      assert.ok(Number(day) >= 0 && Number(day) <= 6, `${name}: dia ${day}`);
      for (const [start, end] of ranges) {
        assert.match(start, /^([01]\d|2[0-3]):[0-5]\d$/, `${name} ${day}: ${start}`);
        assert.match(end, /^([01]\d|2[0-3]):[0-5]\d$|^24:00$/, `${name} ${day}: ${end}`);
        assert.ok(start < end, `${name} ${day}: ${start} >= ${end}`);
      }
    }
  }
});
