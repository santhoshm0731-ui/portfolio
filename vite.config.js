import {defineConfig} from 'vite'

export default defineConfig({
  // Keep the static build portable between a domain root and a project folder.
  base: './',
  build: {
    license: {fileName: 'third-party-licenses.txt'},
  },
})
