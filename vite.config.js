import {createServer, defineConfig} from 'vite'

function staticPages() {
  return {
    name: 'portfolio-static-pages',
    async transformIndexHtml(html, {server, originalUrl}) {
      if (!server) return
      const {renderPage} = await server.ssrLoadModule('/src/render.jsx')
      const path = new URL(originalUrl, 'http://localhost').pathname
      return renderPage(html, path.slice(1))
    },
    generateBundle: {
      order: 'post',
      async handler(_, bundle) {
        // Load the same JSX used by the browser, without a separate server build.
        const server = await createServer({
          configFile: false,
          server: {middlewareMode: true, hmr: false, watch: null},
          optimizeDeps: {noDiscovery: true},
        })
        try {
          const {renderSite} = await server.ssrLoadModule('/src/render.jsx')
          const pages = renderSite(bundle['index.html'].source)
          bundle['index.html'].source = pages['index.html']
          for (const [fileName, source] of Object.entries(pages)) {
            if (fileName !== 'index.html') this.emitFile({type: 'asset', fileName, source})
          }
        } finally {
          await server.close()
        }
      },
    },
  }
}

export default defineConfig({
  // Keep the static build portable between a domain root and a project folder.
  base: './',
  plugins: [staticPages()],
  build: {
    license: {fileName: 'third-party-licenses.txt'},
  },
})
