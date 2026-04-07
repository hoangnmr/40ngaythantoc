// @ts-check
import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';

// Check if building for production with base path
const isProduction = process.env.BUILD_FOR_PROD === 'true';

// https://astro.build/config
export default defineConfig({
  // Use /40days base path for production, / for localhost
  base: isProduction ? '/40days' : '/',
  integrations: [tailwind()],
  vite: {
    optimizeDeps: {
      include: ['gsap', 'vanilla-tilt']
    }
  }
});
