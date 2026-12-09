import { createFileRoute } from '@tanstack/react-router';
import { DonatePageView } from '@/components/pages/DonatePageView';
import { getDictionary } from '@/lib/i18n';

export const Route = createFileRoute('/donate')({
  component: () => <DonatePageView locale="en" />,
  head: () => {
    const dict = getDictionary('en');
    return {
      meta: [
        { title: dict.donate.metaTitle },
        { name: 'description', content: dict.donate.metaDescription },
      ],
    };
  },
});
