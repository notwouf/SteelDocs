import { createFileRoute } from '@tanstack/react-router';
import { docs } from '@/lib/source';
import { DocsRouteView, loadDocsPage } from '@/components/DocsRouteView';

export const Route = createFileRoute('/docs/$')({
  component: Page,
  loader: async ({ params }) => {
    const slugs = params._splat ? params._splat.split('/').filter(Boolean) : [];
    const data = await loadDocsPage({ data: { slugs, locale: 'en' } });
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
