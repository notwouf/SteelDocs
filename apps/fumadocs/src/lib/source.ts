import { llms, loader } from 'fumadocs-core/source';
import { lucideIconsPlugin } from 'fumadocs-core/source/lucide-icons';
import { defineCollections, defineDocs } from 'fumadocs-mdx/macro';
import { z } from 'zod';
import { docsRoute } from './shared';
import { i18n } from './i18n';

export const docs = defineDocs({
  dir: 'content/docs',
  docs: {
    async: true,
    postprocess: {
      includeProcessedMarkdown: true,
    },
  },
});

export const blog = defineCollections({
  type: 'doc',
  dir: 'content/blog',
  async: true,
  schema: z.object({
    title: z.string(),
    description: z.string(),
    publishedAt: z.coerce.date(),
    updatedAt: z.coerce.date().optional(),
    author: z.string().default('Steel Team'),
    category: z.string().default('News'),
    featured: z.boolean().default(false),
    placeholder: z.boolean().default(false),
  }),
});

function withDefaultEnDir(raw: ReturnType<typeof docs.toFumadocsSource>) {
  return {
    ...raw,
    files: raw.files.map((file) => {
      if (file.path.startsWith('de/') || file.path.startsWith('es/')) {
        return file;
      }
      return {
        ...file,
        path: `en/${file.path}`,
      };
    }),
  };
}

export const source = loader({
  source: withDefaultEnDir(docs.toFumadocsSource()),
  baseUrl: docsRoute,
  i18n,
  plugins: [lucideIconsPlugin()],
});

export const blogSource = loader({
  source: blog.toFumadocsSource(),
  baseUrl: '/blog',
});

export const docsLlms = llms(source, {
  renderPage: async (page) => `# ${page.data.title} (${page.url})

${await page.data.getText('processed')}`,
});
