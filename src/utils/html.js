/* Helpers de template para os componentes (renderizados em build e no browser). */
import { ICONS } from './icons.js';

/** Escapa texto vindo de dados antes de inserir em HTML. */
export function escapeHtml(value = '') {
  return String(value).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

/**
 * Renderiza uma imagem ou, se a foto ainda não foi fornecida (src null),
 * um bloco de marca no lugar, evitando imagens quebradas e requisições 404.
 */
export function renderImage({ src, alt, className, fallbackClass = 'img-fallback-sport', eager = false }) {
  if (!src) {
    return `<div class="${className} ${fallbackClass}" role="img" aria-label="${escapeHtml(alt)}"></div>`;
  }
  const loading = eager ? 'fetchpriority="high"' : 'loading="lazy" decoding="async"';
  return `<img src="${src}" alt="${escapeHtml(alt)}" class="${className}" ${loading}>`;
}

// Ícones usados na renderização atual; viram um único <svg> sprite no fim da página.
const usedIcons = new Set();

/**
 * Ícone SVG (decorativo, oculto para leitores de tela).
 * Herda tamanho (font-size) e cor (color) do elemento pai, como uma fonte de ícones.
 * O desenho fica uma única vez no sprite (renderIconSprite) e é reutilizado via <use>.
 */
export function icon(name) {
  const def = ICONS[name];
  if (!def) throw new Error(`Ícone "${name}" não existe em src/utils/icons.js`);
  usedIcons.add(name);
  const [w, h] = def;
  const width = +(w / h).toFixed(4);
  return `<svg class="icon" viewBox="0 0 ${w} ${h}" width="${width}em" height="1em" aria-hidden="true" focusable="false"><use href="#icon-${name}"/></svg>`;
}

export function resetIconSprite() {
  usedIcons.clear();
}

/** Sprite com os desenhos de todos os ícones usados desde o último reset. */
export function renderIconSprite() {
  const symbols = [...usedIcons]
    .sort()
    .map(name => {
      const [w, h, d] = ICONS[name];
      return `<symbol id="icon-${name}" viewBox="0 0 ${w} ${h}"><path d="${d}"/></symbol>`;
    })
    .join('');
  return `<svg xmlns="http://www.w3.org/2000/svg" style="display:none" aria-hidden="true">${symbols}</svg>`;
}
