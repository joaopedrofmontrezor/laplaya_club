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
    configureServer(s) {
      server = s;
    },
    async transformIndexHtml(html) {
      const mod = server ? await server.ssrLoadModule('/src/render.js') : await import('./src/render.js');
      const mountPoint = /<div id="app">\s*<\/div>/;
      if (!mountPoint.test(html)) throw new Error('index.html precisa conter <div id="app"></div> vazio');
      return html.replace(mountPoint, `<div id="app">${mod.renderApp()}</div>`);
    }
  };
}

/**
 * Pré-carrega (preload) as fontes do subconjunto latino, que é o único usado
 * em português. Assim o download começa junto com o HTML, sem esperar o CSS.
 * Os nomes dos arquivos têm hash, por isso são lidos do bundle final.
 */
function preloadFonts() {
  return {
    name: 'preload-fonts',
    apply: 'build',
    transformIndexHtml: {
      order: 'post',
      handler(html, ctx) {
        const fonts = Object.keys(ctx.bundle || {}).filter(file => /-latin-wght-normal-[\w-]+\.woff2$/.test(file));
        return fonts.map(file => ({
          tag: 'link',
          attrs: { rel: 'preload', href: `/${file}`, as: 'font', type: 'font/woff2', crossorigin: '' },
          injectTo: 'head'
        }));
      }
    }
  };
}

export default defineConfig({
  base: '/',
  plugins: [prerenderApp(), preloadFonts()],
  server: {
    port: 3000,
    open: true
  }
});
