import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';

export default defineConfig({
  site: 'https://tusitio.com',
  output: 'static',
  integrations: [tailwind({ applyBaseStyles: true })],
  image: { serviceEntryPoint: 'astro/assets/services/squoosh' },
});
