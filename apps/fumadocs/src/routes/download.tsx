import { createFileRoute } from '@tanstack/react-router';
import { DownloadPageView } from '@/components/pages/DownloadPageView';
import { getDictionary } from '@/lib/i18n';
import { getVersionsServerFn } from '@/lib/versions';

export const Route = createFileRoute('/download')({
  loader: async () => {
    const data = await getVersionsServerFn();
    return { versions: data.versions };
  },
  component: () => {
    const { versions } = Route.useLoaderData();
    return <DownloadPageView locale="en" versions={versions} />;
  },
  head: () => {
    const dict = getDictionary('en');
    return {
      meta: [
        { title: `SteelMC - ${dict.download}` },
        { name: 'description', content: dict.download.metaDescription },
      ],
    };
  },
});
