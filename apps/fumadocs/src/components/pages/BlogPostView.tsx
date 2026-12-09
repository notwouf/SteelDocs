import { Link, notFound } from '@tanstack/react-router';
import { createServerFn } from '@tanstack/react-start';
import { staticFunctionMiddleware } from '@tanstack/start-static-server-functions';
import { ArrowLeft, CalendarDays, User } from 'lucide-react';
import { Suspense, use } from 'react';
import { SiteLayout } from '@/components/SiteLayout';
import { useMDXComponents } from '@/components/mdx';
import { blog, blogSource } from '@/lib/source';
import { getDictionary, getLocalizedPath, type Locale } from '@/lib/i18n';

export const loadBlogList = createServerFn({ method: 'GET' })
  .middleware([staticFunctionMiddleware])
  .handler(async () => {
    const pages = blogSource.getPages();
    return pages
      .map((page) => ({
        slug: page.slugs.join('/'),
        title: page.data.title,
        description: page.data.description,
        publishedAt: new Date(page.data.publishedAt).toISOString(),
        author: page.data.author,
        category: page.data.category,
        featured: page.data.featured,
      }))
      .sort(
        (a, b) =>
          new Date(b.publishedAt).valueOf() - new Date(a.publishedAt).valueOf(),
      );
  });

export const loadBlogPost = createServerFn({ method: 'GET' })
  .validator((slugs: string[]) => slugs)
  .middleware([staticFunctionMiddleware])
  .handler(async ({ data: slugs }) => {
    const page = blogSource.getPage(slugs);
    if (!page) throw notFound();
    return {
      path: page.path,
      title: page.data.title,
      description: page.data.description,
      publishedAt: new Date(page.data.publishedAt).toISOString(),
      author: page.data.author,
      category: page.data.category,
    };
  });

function BlogPostBody({ path }: { path: string }) {
  const page = blog.getPage(path);
  if (!page) throw new Error(`Unknown blog post: ${path}`);
  use(page.load());
  const MDX = page.body;

  return (
    <div className="prose prose-teal dark:prose-invert max-w-none prose-headings:font-minecraft">
      <MDX components={useMDXComponents()} />
    </div>
  );
}

export function BlogPostView({
  locale,
  post,
}: {
  locale: Locale;
  post: {
    path: string;
    title: string;
    description: string;
    publishedAt: string;
    author: string;
    category: string;
  };
}) {
  const dict = getDictionary(locale);
  const formattedDate = new Intl.DateTimeFormat(locale, {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(new Date(post.publishedAt));

  return (
    <SiteLayout animatedBackground={false}>
      <article className="relative z-10 mx-auto max-w-4xl px-6 pb-24 pt-32">
        <Link
          to={getLocalizedPath(locale, '/blog')}
          className="inline-flex items-center gap-2 text-sm font-medium text-emerald-700 hover:underline dark:text-emerald-400"
        >
          <ArrowLeft className="size-4" />
          <span>{dict.blog.backToBlog}</span>
        </Link>

        <header className="mt-6 mb-10 border-b border-teal-200/60 pb-8 dark:border-white/10">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-emerald-700 dark:text-emerald-300">
            {post.category}
          </p>
          <h1 className="mt-3 font-minecraft text-4xl font-bold leading-tight text-teal-950 dark:text-white sm:text-5xl">
            {post.title}
          </h1>
          <p className="mt-4 text-lg text-teal-700 dark:text-white/65">
            {post.description}
          </p>
          <div className="mt-5 flex flex-wrap items-center gap-4 text-sm text-teal-600 dark:text-white/50">
            <span className="inline-flex items-center gap-1.5">
              <User className="size-4" />
              {post.author}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <CalendarDays className="size-4" />
              {formattedDate}
            </span>
          </div>
        </header>

        <Suspense>
          <BlogPostBody path={post.path} />
        </Suspense>
      </article>
    </SiteLayout>
  );
}
