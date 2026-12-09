import { createFileRoute } from '@tanstack/react-router';
import { BlogPostView, loadBlogPost } from '@/components/pages/BlogPostView';
import { blog } from '@/lib/source';

export const Route = createFileRoute('/blog/$')({
  loader: async ({ params }) => {
    const slugs = params._splat ? params._splat.split('/').filter(Boolean) : [];
    const post = await loadBlogPost({ data: slugs });
    await blog.getPage(post.path)?.preload();
    return { post };
  },
  component: () => {
    const { post } = Route.useLoaderData();
    return <BlogPostView locale="en" post={post} />;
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
