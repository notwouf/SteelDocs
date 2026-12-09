import react from '@vitejs/plugin-react';
import { tanstackStart } from '@tanstack/react-start/plugin/vite';
import { defineConfig, runnerImport } from 'vite';
import tailwindcss from '@tailwindcss/vite';
import { fumadocsMdx } from 'fumadocs-mdx/vite';
import { nitro } from 'nitro/vite';
import remarkDirective from 'remark-directive';
import { getPageImageUrl } from './src/lib/shared';
import {
  remarkStarlightAdmonitions,
  remarkStarlightLinks,
} from './src/lib/remark-admonitions';

const mdxPluginOptions = {
  globalOptions: {
    mdxOptions: {
      remarkPlugins: [
        remarkDirective,
        remarkStarlightAdmonitions,
        remarkStarlightLinks,
      ],
    },
  },
};

const { source, docsLlms } = (
  await runnerImport<typeof import('./src/lib/source')>('./src/lib/source.ts', {
    plugins: [fumadocsMdx(mdxPluginOptions)],
    resolve: { tsconfigPaths: true },
  })
).module;

const nitroRoutes: string[] = [];
for (const page of source.getPages()) {
  nitroRoutes.push(getPageImageUrl(page).url);
}
nitroRoutes.push(...(await docsLlms.files()));

export default defineConfig({
  server: {
    port: 3000,
  },
  plugins: [
    fumadocsMdx(mdxPluginOptions),
    tailwindcss(),
    tanstackStart({
      spa: {
        enabled: true,
        prerender: {
          enabled: true,
          crawlLinks: true,
        },
      },
      pages: [
        { path: '/' },
        { path: '/de' },
        { path: '/es' },
        { path: '/tracker' },
        { path: '/de/tracker' },
        { path: '/es/tracker' },
        { path: '/download' },
        { path: '/de/download' },
        { path: '/es/download' },
        { path: '/donate' },
        { path: '/de/donate' },
        { path: '/es/donate' },
        { path: '/blog' },
        { path: '/de/blog' },
        { path: '/es/blog' },
        { path: '/discord' },
        { path: '/docs/getting-started/introduction' },
        { path: '/de/docs/getting-started/introduction' },
        { path: '/es/docs/getting-started/introduction' },
        { path: '/api/search' },
      ],
    }),
    react(),
    nitro({
      prerender: { routes: nitroRoutes },
    }),
  ],
  resolve: {
    tsconfigPaths: true,
    dedupe: ['react', 'react-dom'],
    alias: {
      tslib: 'tslib/tslib.es6.js',
    },
  },
});
