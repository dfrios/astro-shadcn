// @ts-check
import { defineConfig, fontProviders } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import react from '@astrojs/react';
// import relativeLinks from "astro-relative-links";

// https://docs.astro.build/en/guides/integrations-guide/sitemap/
import sitemap from '@astrojs/sitemap';

// https://jsr.io/@jonasgeiler/astro-show-tailwindcss-breakpoint
// import showTailwindCSSBreakpoint from "astro-show-tailwindcss-breakpoint";

/** @type {import('astro').AstroIntegration} */
const devOnlyRoutes = {
  name: 'dev-only-routes',
  hooks: {
    'astro:config:setup': ({ injectRoute, command }) => {
      if (command !== 'dev') return;
      injectRoute({ pattern: '/test', entrypoint: './src/dev/test.astro' });
    },
  },
};

// https://astro.build/config
export default defineConfig({
  experimental: {
    // svgOptimizer: svgoOptimizer({
    //   plugins: ['preset-default', { name: 'removeViewBox' }],
    // }),
  },
  // security: { csp: true },

  integrations: [
    devOnlyRoutes,
    react({
      experimentalReactChildren: true,
    }),
    // relativeLinks(),
    // showTailwindCSSBreakpoint({
    //   breakpoints: {
    //     "m2": "389px",
    //     "t": "809px",
    //     "d1": "1365px",
    //     "d2": "1535px",
    //     "d3": "1919px",
    //   },
    // }),
    sitemap({
      changefreq: 'weekly',
      priority: 0.7,
      lastmod: new Date(),
      filter: (page) =>
        page !== 'https://DOMAIN/es/404/' &&
        page !== 'https://DOMAIN/en/404/' &&
        page !== 'https://DOMAIN/test/',
    }),
  ],

  vite: {
    plugins: [tailwindcss()],
    optimizeDeps: {
      include: ['astro/toolbar'],
    },
  },

  build: {
    assets: '_assets',
  },

  i18n: {
    defaultLocale: 'es',
    locales: ['es', 'en'],
  },

  fonts: [
    {
      provider: fontProviders.local(),
      name: 'roboto',
      cssVariable: '--font-roboto',
      options: {
        variants: [
          {
            weight: '100 200 300 400 500 700 800 900',
            style: 'normal',
            src: ['./src/assets/fonts/roboto-variable.ttf'],
          },
        ],
      },
    },
    {
      provider: fontProviders.local(),
      name: 'roboto-italic',
      cssVariable: '--font-roboto-italic',
      options: {
        variants: [
          {
            weight: '100 200 300 400 500 700 800 900',
            style: 'normal',
            src: ['./src/assets/fonts/roboto-variable-italic.ttf'],
          },
        ],
      },
    },
  ],

  site: 'https://mysite.com',
});
