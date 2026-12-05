import { test } from 'node:test';
import assert from 'node:assert/strict';

import { renderApp } from '../../src/render.js';
import { escapeHtml, icon } from '../../src/utils/html.js';

const html = renderApp();

test('página tem um único h1 e as seções do menu', () => {
  assert.equal(html.match(/<h1\b/g)?.length, 1);
  for (const id of ['inicio', 'arena', 'bar', 'programacao', 'localizacao']) {
    assert.match(html, new RegExp(`id="${id}"`), `seção #${id} ausente`);
  }
});

test('não há ids duplicados', () => {
  const ids = [...html.matchAll(/\sid="([^"]+)"/g)].map(m => m[1]);
  const dup = ids.filter((id, i) => ids.indexOf(id) !== i);
  assert.deepEqual(dup, []);
});

test('não há handlers inline nem links javascript:', () => {
  assert.doesNotMatch(html, /\son(click|submit|error)=/);
  assert.doesNotMatch(html, /href="javascript:/);
});

test('links que abrem nova aba usam rel="noopener"', () => {
  const blank = [...html.matchAll(/<a\b[^>]*target="_blank"[^>]*>/g)].map(m => m[0]);
  assert.ok(blank.length > 0);
  for (const tag of blank) assert.match(tag, /rel="[^"]*noopener/, tag);
});

test('todo ícone usado está no sprite', () => {
  const used = new Set([...html.matchAll(/<use href="#(icon-[^"]+)"/g)].map(m => m[1]));
  const defined = new Set([...html.matchAll(/<symbol id="(icon-[^"]+)"/g)].map(m => m[1]));
  for (const id of used) assert.ok(defined.has(id), `${id} sem <symbol>`);
});

test('todo data-preset tem configuração correspondente', async () => {
  const { RESERVATION_PRESETS } = await import('../../src/data/reservations.js');
  const presets = new Set([...html.matchAll(/data-preset="([^"]+)"/g)].map(m => m[1]));
  for (const p of presets) assert.ok(p in RESERVATION_PRESETS, `preset "${p}" sem configuração`);
});

test('todo data-modal aponta para um modal existente', () => {
  const targets = [...html.matchAll(/data-modal="([^"]+)"/g)].map(m => m[1]);
  for (const id of targets) assert.match(html, new RegExp(`id="${id}"[^>]*role="dialog"`));
});

test('ícone inexistente quebra o build', () => {
  assert.throws(() => icon('nao-existe'), /não existe/);
});

test('escapeHtml neutraliza HTML', () => {
  assert.equal(escapeHtml('<b a="1">&'), '&lt;b a=&quot;1&quot;&gt;&amp;');
});
