import { defineConfig } from 'vite';

/**
 * Pré-renderiza os componentes dentro de <div id="app"> no index.html.
 * O conteúdo chega pronto no HTML (SEO, preview de links e carregamento mais
 * rápido) e o JavaScript só adiciona a interatividade.
 */
function prerenderApp() {
  let server;
  return {
    name: 'prerender-app',
    configureServer(s) { server = s; },
    async transformIndexHtml(html) {
      const mod = server
        ? await server.ssrLoadModule('/src/render.js')
        : await import('./src/render.js');
      return html.replace('<div id="app"></div>', `<div id="app">${mod.renderApp()}</div>`);
    }
  };
}

export default defineConfig({
  base: '/',
  plugins: [prerenderApp()],
  server: {
    port: 3000,
    open: true
  }
});
