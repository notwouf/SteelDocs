import { createFileRoute, notFound } from '@tanstack/react-router';
import { DonatePageView } from '@/components/pages/DonatePageView';
import { getDictionary, isLocale } from '@/lib/i18n';

export const Route = createFileRoute('/$lang/donate')({
  loader: ({ params }) => {
    if (!isLocale(params.lang) || params.lang === 'en') {
      throw notFound();
    }
    return { locale: params.lang };
  },
  component: () => {
    const { locale } = Route.useLoaderData();
    return <DonatePageView locale={locale} />;
  },
  head: ({ loaderData }) => {
    const dict = getDictionary(loaderData?.locale ?? 'en');
    return {
      meta: [
        { title: dict.donate.metaTitle },
        { name: 'description', content: dict.donate.metaDescription },
      ],
    };
  },
});
