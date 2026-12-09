import { createFileRoute, notFound } from '@tanstack/react-router';
import { BlogPostView, loadBlogPost } from '@/components/pages/BlogPostView';
import { isLocale } from '@/lib/i18n';
import { blog } from '@/lib/source';

export const Route = createFileRoute('/$lang/blog/$')({
  loader: async ({ params }) => {
    if (!isLocale(params.lang) || params.lang === 'en') {
      throw notFound();
    }
    const slugs = params._splat ? params._splat.split('/').filter(Boolean) : [];
    const post = await loadBlogPost({ data: slugs });
    await blog.getPage(post.path)?.preload();
    return { locale: params.lang, post };
  },
  component: () => {
    const { locale, post } = Route.useLoaderData();
    return <BlogPostView locale={locale} post={post} />;
  },
  head: ({ loaderData }) => ({
    meta: loaderData
      ? [
          { title: loaderData.post.title },
          { name: 'description', content: loaderData.post.description },
        ]
      : [],
  }),
});
