import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
    site: 'https://www.invoicelance.net',
    output: 'static',
    trailingSlash: 'never',
    integrations: [sitemap()],
});
