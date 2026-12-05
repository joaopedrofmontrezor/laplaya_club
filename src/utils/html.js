/* Helpers de template para os componentes (renderizados em build e no browser). */

/** Escapa texto vindo de dados antes de inserir em HTML. */
export function escapeHtml(value = '') {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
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

/** Ícone decorativo do Font Awesome (oculto para leitores de tela). */
export const icon = (classes) => `<i class="${classes}" aria-hidden="true"></i>`;
