// @ts-check
import { defineConfig } from 'astro/config';
import { siteUrl, siteBase } from './site.config.mjs';

export default defineConfig({
  site: siteUrl,
  base: siteBase,
  trailingSlash: 'always',
  output: 'static',
  compressHTML: true,
  build: {
    format: 'directory',
    assets: 'assets',
    inlineStylesheets: 'auto',
  },
  prefetch: {
    prefetchAll: false,
    defaultStrategy: 'hover',
  },
  vite: {
    build: {
      assetsInlineLimit: 2048,
    },
  },
});
