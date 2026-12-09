import { createFileRoute, notFound } from '@tanstack/react-router';
import { BlogIndexView } from '@/components/pages/BlogIndexView';
import { loadBlogList } from '@/components/pages/BlogPostView';
import { getDictionary, isLocale } from '@/lib/i18n';

export const Route = createFileRoute('/$lang/blog/')({
  loader: async ({ params }) => {
    if (!isLocale(params.lang) || params.lang === 'en') {
      throw notFound();
    }
    const posts = await loadBlogList();
    return { locale: params.lang, posts };
  },
  component: () => {
    const { locale, posts } = Route.useLoaderData();
    return <BlogIndexView locale={locale} posts={posts} />;
  },
  head: ({ loaderData }) => {
    const dict = getDictionary(loaderData?.locale ?? 'en');
    return {
      meta: [
        { title: dict.blog.metaTitle },
        { name: 'description', content: dict.blog.metaDescription },
      ],
    };
  },
});
