import { createFileRoute, notFound } from '@tanstack/react-router';
import { docs } from '@/lib/source';
import { isLocale } from '@/lib/i18n';
import { DocsRouteView, loadDocsPage } from '@/components/DocsRouteView';

export const Route = createFileRoute('/$lang/docs/$')({
  component: Page,
  loader: async ({ params }) => {
    if (!isLocale(params.lang) || params.lang === 'en') {
      throw notFound();
    }
    const slugs = params._splat ? params._splat.split('/').filter(Boolean) : [];
    const data = await loadDocsPage({ data: { slugs, locale: params.lang } });
    await docs.getPage(data.path)?.preload();
    return data;
  },
  head: ({ loaderData }) => ({
    meta: loaderData ? [{ property: 'og:image', content: loaderData.imageUrl }] : [],
  }),
});

function Page() {
  return <DocsRouteView loaderData={Route.useLoaderData()} />;
}
