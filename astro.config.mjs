import { defineConfig } from 'astro/config';

// Marketing front-door. The app itself runs on Civo K3s and is reached via a separate
// hostname (PLACEHOLDER: app.inventorforge.com or similar — Matt to confirm).
export default defineConfig({
  site: 'https://inventorforge.com',
  build: { inlineStylesheets: 'auto' },
  compressHTML: true,
  prefetch: true,
});
