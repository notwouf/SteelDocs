import { createFileRoute } from '@tanstack/react-router';
import { TrackerPageView } from '@/components/pages/TrackerPageView';
import { getDictionary } from '@/lib/i18n';

export const Route = createFileRoute('/tracker')({
  component: () => <TrackerPageView locale="en" />,
  head: () => {
    const dict = getDictionary('en');
    return {
      meta: [
        { title: dict.tracker.metaTitle },
        { name: 'description', content: dict.tracker.metaDescription },
      ],
    };
  },
});
