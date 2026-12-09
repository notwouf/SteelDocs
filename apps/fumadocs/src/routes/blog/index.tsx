import { createFileRoute } from '@tanstack/react-router';
import { BlogIndexView } from '@/components/pages/BlogIndexView';
import { loadBlogList } from '@/components/pages/BlogPostView';
import { getDictionary } from '@/lib/i18n';

export const Route = createFileRoute('/blog/')({
  loader: async () => {
    const posts = await loadBlogList();
    return { posts };
  },
  component: () => {
    const { posts } = Route.useLoaderData();
    return <BlogIndexView locale="en" posts={posts} />;
  },
  head: () => {
    const dict = getDictionary('en');
    return {
      meta: [
        { title: dict.blog.metaTitle },
        { name: 'description', content: dict.blog.metaDescription },
      ],
    };
  },
});
