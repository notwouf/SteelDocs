import { useEffect, useState } from 'react';
import { SiteLayout } from '@/components/SiteLayout';
import ImplementationTracker from '@/components/tracker/ImplementationTracker';
import { getDictionary, type Locale } from '@/lib/i18n';
import '@/styles/tracker.css';

export function TrackerPageView({ locale }: { locale: Locale }) {
  const dict = getDictionary(locale);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <SiteLayout>
      <main className="container mx-4 w-auto lg:mx-auto max-w-300 px-4 pt-24 pb-20 relative z-10">
        <div className="mb-8">
          <h1 className="text-3xl md:text-5xl font-minecraft font-bold text-teal-950 dark:text-white">
            {dict.tracker.title}{' '}
            <span className="text-emerald-600 dark:text-emerald-400">
              {dict.tracker.titleHighlight}
            </span>
          </h1>
          <p className="max-w-190 text-lg text-teal-700 dark:text-gray-300 mt-3 md:text-xl">
            {dict.tracker.description}{' '}
            <span className="font-bold text-teal-900 dark:text-teal-100">
              {dict.tracker.note}
            </span>
          </p>
        </div>
        {mounted && <ImplementationTracker />}
      </main>
    </SiteLayout>
  );
}
