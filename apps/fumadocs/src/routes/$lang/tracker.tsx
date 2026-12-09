import { createFileRoute, notFound } from '@tanstack/react-router';
import { TrackerPageView } from '@/components/pages/TrackerPageView';
import { getDictionary, isLocale } from '@/lib/i18n';

export const Route = createFileRoute('/$lang/tracker')({
  loader: ({ params }) => {
    if (!isLocale(params.lang) || params.lang === 'en') {
      throw notFound();
    }
    return { locale: params.lang };
  },
  component: () => {
    const { locale } = Route.useLoaderData();
    return <TrackerPageView locale={locale} />;
  },
  head: ({ loaderData }) => {
    const dict = getDictionary(loaderData?.locale ?? 'en');
    return {
      meta: [
        { title: dict.tracker.metaTitle },
        { name: 'description', content: dict.tracker.metaDescription },
      ],
    };
  },
});
