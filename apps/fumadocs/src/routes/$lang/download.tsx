import { createFileRoute, notFound } from '@tanstack/react-router';
import { DownloadPageView } from '@/components/pages/DownloadPageView';
import { getDictionary, isLocale } from '@/lib/i18n';
import { getVersionsServerFn } from '@/lib/versions';

export const Route = createFileRoute('/$lang/download')({
  loader: async ({ params }) => {
    if (!isLocale(params.lang) || params.lang === 'en') {
      throw notFound();
    }
    const data = await getVersionsServerFn();
    return { locale: params.lang, versions: data.versions };
  },
  component: () => {
    const { locale, versions } = Route.useLoaderData();
    return <DownloadPageView locale={locale} versions={versions} />;
  },
  head: ({ loaderData }) => {
    const dict = getDictionary(loaderData?.locale ?? 'en');
    return {
      meta: [
        { title: `SteelMC - ${dict.download}` },
        { name: 'description', content: dict.download.metaDescription },
      ],
    };
  },
});
