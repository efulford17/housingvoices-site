import { defineConfig } from 'astro/config';
export default defineConfig({
  site: 'https://housingvoices.com',
  output: 'static',
  trailingSlash: 'never',
  build: { assets: 'assets', format: process.env.HV_PREVIEW === '1' ? 'file' : 'directory' },
});
