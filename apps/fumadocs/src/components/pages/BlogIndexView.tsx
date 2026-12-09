import { Link } from '@tanstack/react-router';
import { ArrowRight, CalendarDays, Newspaper } from 'lucide-react';
import { SiteLayout } from '@/components/SiteLayout';
import { getDictionary, getLocalizedPath, type Locale } from '@/lib/i18n';

export interface BlogPostSummary {
  slug: string;
  title: string;
  description: string;
  publishedAt: string;
  author: string;
  category: string;
  featured: boolean;
}

export function BlogIndexView({
  locale,
  posts,
}: {
  locale: Locale;
  posts: BlogPostSummary[];
}) {
  const dict = getDictionary(locale);
  const featuredPost = posts.find((p) => p.featured) ?? posts[0];
  const remainingPosts = posts.filter((p) => p.slug !== featuredPost?.slug);

  const formatDate = (iso: string) =>
    new Intl.DateTimeFormat(locale, {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    }).format(new Date(iso));

  return (
    <SiteLayout>
      <main className="relative z-10 mx-auto min-h-screen max-w-280 px-6 pb-24 pt-32">
        <header className="mx-auto mb-10 max-w-210 text-center md:mb-14">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-3.5 py-1.5 font-minecraft text-xs font-semibold uppercase tracking-[0.16em] text-emerald-700 dark:border-emerald-400/25 dark:text-emerald-300">
            <Newspaper className="size-3.5" />
            {dict.blog.badge}
          </div>
          <h1 className="font-minecraft text-4xl font-bold leading-tight text-teal-950 dark:text-white sm:text-5xl md:text-7xl">
            {dict.blog.title}{' '}
            <span className="text-emerald-600 dark:text-emerald-400">
              {dict.blog.titleHighlight}
            </span>
          </h1>
          <p className="mx-auto mt-5 max-w-170 text-base leading-relaxed text-teal-700 dark:text-white/60 md:text-xl">
            {dict.blog.subtitle}
          </p>
        </header>

        {featuredPost && (
          <section className="mt-10 mx-auto max-w-4xl" aria-labelledby="featured-heading">
            <h2 id="featured-heading" className="sr-only">
              {dict.blog.featured}
            </h2>
            <Link
              to={getLocalizedPath(locale, `/blog/${featuredPost.slug}`)}
              className="surface-forged group relative block overflow-hidden rounded-3xl border border-emerald-500/25 bg-white/85 p-8 shadow-2xl shadow-teal-950/10 backdrop-blur-xl transition duration-300 hover:-translate-y-1 hover:border-emerald-500/50 dark:border-emerald-400/20 dark:bg-teal-950/80 dark:shadow-black/25 sm:p-10"
            >
              <div className="pointer-events-none absolute -right-24 -top-32 size-90 rounded-full bg-emerald-400/20 blur-3xl transition-transform duration-500 group-hover:scale-110 dark:bg-emerald-400/15" />
              <div className="relative z-10">
                <div className="flex flex-wrap items-center gap-3 text-xs font-semibold uppercase tracking-[0.14em] text-emerald-700 dark:text-emerald-300">
                  <span>{featuredPost.category}</span>
                  <span>•</span>
                  <span className="inline-flex items-center gap-1.5 text-teal-600 dark:text-white/50">
                    <CalendarDays className="size-3.5" />
                    {formatDate(featuredPost.publishedAt)}
                  </span>
                </div>
                <h3 className="mt-4 font-minecraft text-3xl font-bold text-teal-950 dark:text-white sm:text-4xl">
                  {featuredPost.title}
                </h3>
                <p className="mt-3 text-base leading-relaxed text-teal-700 dark:text-white/65">
                  {featuredPost.description}
                </p>
                <div className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-emerald-700 dark:text-emerald-400">
                  <span>{dict.blog.readArticle}</span>
                  <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
                </div>
              </div>
            </Link>
          </section>
        )}

        {remainingPosts.length > 0 && (
          <section className="mt-14 mx-auto max-w-4xl">
            <h2 className="mb-6 font-minecraft text-2xl font-bold text-teal-950 dark:text-white">
              {dict.blog.allPosts}
            </h2>
            <div className="grid gap-6 md:grid-cols-2">
              {remainingPosts.map((post) => (
                <Link
                  key={post.slug}
                  to={getLocalizedPath(locale, `/blog/${post.slug}`)}
                  className="surface-forged group block rounded-2xl border border-teal-200/70 bg-white/80 p-6 transition hover:-translate-y-0.5 hover:border-emerald-500/40 dark:border-white/10 dark:bg-teal-950/75"
                >
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-emerald-700 dark:text-emerald-300">
                    {post.category} · {formatDate(post.publishedAt)}
                  </p>
                  <h3 className="mt-2 font-minecraft text-xl font-bold text-teal-950 dark:text-white">
                    {post.title}
                  </h3>
                  <p className="mt-2 text-sm text-teal-700 dark:text-white/60">
                    {post.description}
                  </p>
                </Link>
              ))}
            </div>
          </section>
        )}
      </main>
    </SiteLayout>
  );
}
