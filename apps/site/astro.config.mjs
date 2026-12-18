import react from '@astrojs/react';
import tailwindcss from '@tailwindcss/vite';
import { defineConfig } from 'astro/config';

// Static site (AD-377): every page is HTML ready at build time; React renders at build and only the islands
// (`client:*`) run in the browser. In development `/api` goes to the local API, as the Vercel rewrite does in
// production (apps/site/vercel.json, AD-380).
export default defineConfig({
  site: 'https://fielddesk.com.br',
  output: 'static',
  integrations: [react()],
  server: { port: 14321 },
  vite: {
    // The build starts a Vite server of its own; in the same folder it would erase the libraries of an open `astro dev`.
    cacheDir: `node_modules/.vite/${process.argv.includes('build') ? 'build' : 'dev'}`,
    plugins: [tailwindcss()],
    server: {
      proxy: { '/api': { target: 'http://localhost:18080', rewrite: (path) => path.replace(/^\/api/, '') } },
    },
  },
});
