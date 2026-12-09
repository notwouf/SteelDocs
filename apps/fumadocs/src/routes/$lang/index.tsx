import { createFileRoute, notFound } from '@tanstack/react-router';
import { HomePageView } from '@/components/pages/HomePageView';
import { getDictionary, isLocale } from '@/lib/i18n';

export const Route = createFileRoute('/$lang/')({
  loader: ({ params }) => {
    if (!isLocale(params.lang) || params.lang === 'en') {
      throw notFound();
    }
    return { locale: params.lang };
  },
  component: () => {
    const { locale } = Route.useLoaderData();
    return <HomePageView locale={locale} />;
  },
  head: ({ loaderData }) => {
    const locale = loaderData?.locale ?? 'en';
    return {
      meta: [
        { title: 'SteelMC' },
        { name: 'description', content: getDictionary(locale).index.subtitle },
      ],
    };
  },
});
