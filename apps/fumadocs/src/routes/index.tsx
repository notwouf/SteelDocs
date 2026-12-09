import { createFileRoute } from '@tanstack/react-router';
import { HomePageView } from '@/components/pages/HomePageView';
import { getDictionary } from '@/lib/i18n';

export const Route = createFileRoute('/')({
  component: () => <HomePageView locale="en" />,
  head: () => ({
    meta: [
      { title: 'SteelMC' },
      { name: 'description', content: getDictionary('en').index.subtitle },
    ],
  }),
});
