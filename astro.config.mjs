// @ts-check
import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
  devToolbar: { enabled: false },
  // Astro 7 se come el salto de línea entre texto y <a> ("escribir a<a>"); los textos legales de Orion lo usan mucho.
  compressHTML: false,
  // LightningCSS mete animation-timeline dentro de `animation` y Chrome tira la regla entera.
  vite: { build: { cssMinify: 'esbuild' } },
});
