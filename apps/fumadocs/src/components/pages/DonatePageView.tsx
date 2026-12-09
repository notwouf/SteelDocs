import { Heart } from 'lucide-react';
import { SiteLayout } from '@/components/SiteLayout';
import sponsorsData from '@/data/sponsors.json';
import { getDictionary, type Locale } from '@/lib/i18n';

const SPONSOR_URL = 'https://github.com/sponsors/Steel-Foundation';

interface SponsorsPayload {
  goal: {
    kind: 'MONTHLY_SPONSORSHIP_AMOUNT' | 'TOTAL_SPONSORS_COUNT';
    title: string;
    description: string | null;
    percentComplete: number;
    targetValue: number;
  } | null;
  sponsors: {
    login: string;
    name: string;
    avatarUrl: string;
    url: string;
    active: boolean;
    oneTime: boolean;
  }[];
  updatedAt: string | null;
}

export function DonatePageView({ locale }: { locale: Locale }) {
  const dict = getDictionary(locale);
  const { sponsors, updatedAt, goal } = sponsorsData as SponsorsPayload;

  const groups = [
    { title: dict.donate.current, list: sponsors.filter((s) => s.active && !s.oneTime) },
    { title: dict.donate.oneTime, list: sponsors.filter((s) => s.oneTime) },
    { title: dict.donate.past, list: sponsors.filter((s) => !s.active && !s.oneTime) },
  ].filter((g) => g.list.length > 0);

  const goalTarget = goal
    ? (goal.kind === 'MONTHLY_SPONSORSHIP_AMOUNT'
        ? dict.donate.goalMonthly
        : dict.donate.goalCount
      ).replace('{{value}}', String(goal.targetValue))
    : null;

  const showGoalTarget =
    goal &&
    goalTarget &&
    goalTarget.trim().toLowerCase() !== goal.title.trim().toLowerCase();

  const updated = updatedAt
    ? new Intl.DateTimeFormat(locale, { dateStyle: 'medium' }).format(new Date(updatedAt))
    : null;

  return (
    <SiteLayout>
      <main className="relative z-10 mx-auto w-full max-w-300 px-4 pb-20 pt-28 sm:px-6 lg:pt-32">
        <header className="mx-auto mb-12 max-w-210 text-center">
          <h1 className="font-minecraft text-4xl font-bold leading-tight text-teal-950 dark:text-white sm:text-5xl md:text-7xl">
            {dict.donate.title}{' '}
            <span className="text-emerald-600 dark:text-emerald-400">
              {dict.donate.titleHighlight}
            </span>
          </h1>
          <p className="mx-auto mt-5 max-w-170 text-base leading-relaxed text-teal-700 dark:text-white/60 md:text-xl">
            {dict.donate.subtitle}
          </p>
          <a
            href={SPONSOR_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="button-enamel mt-8 inline-flex items-center gap-2 rounded-[10px] bg-black px-6 py-2.5 font-minecraft text-sm font-bold text-white transition-all hover:-translate-y-px hover:bg-gray-800 dark:bg-white dark:text-black dark:hover:bg-gray-100"
          >
            <Heart className="size-4" />
            {dict.donate.cta}
          </a>
        </header>

        {goal && (
          <section
            aria-labelledby="goal"
            className="surface-forged mx-auto mb-12 max-w-210 rounded-3xl border border-emerald-500/25 bg-white/85 p-6 shadow-xl shadow-teal-950/8 backdrop-blur-md dark:border-emerald-400/20 dark:bg-teal-950/80 dark:shadow-black/20 sm:p-8"
          >
            <p className="text-xs font-semibold uppercase tracking-[0.15em] text-emerald-700 dark:text-emerald-300">
              {dict.donate.goal}
            </p>
            <h2
              id="goal"
              className="mt-2 font-minecraft text-2xl font-bold text-teal-950 dark:text-white sm:text-3xl"
            >
              {goal.title}
            </h2>
            {goal.description && (
              <p className="mt-2 text-teal-700 dark:text-white/60">{goal.description}</p>
            )}
            <div
              role="progressbar"
              aria-labelledby="goal"
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={Math.min(goal.percentComplete, 100)}
              className="mt-5 h-4 overflow-hidden rounded-full bg-teal-100 dark:bg-white/10"
            >
              <div
                className="h-full rounded-full bg-emerald-500 transition-all"
                style={{ width: `${Math.min(goal.percentComplete, 100)}%` }}
              />
            </div>
            <div className="mt-2 flex items-center justify-between text-xs text-teal-700 dark:text-white/60">
              <span>{goal.percentComplete}%</span>
              {showGoalTarget && <span>{goalTarget}</span>}
            </div>
          </section>
        )}

        {groups.length > 0 ? (
          <div className="space-y-10">
            {groups.map((group) => (
              <section key={group.title}>
                <h2 className="mb-4 font-minecraft text-2xl font-bold text-teal-950 dark:text-white">
                  {group.title}
                </h2>
                <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3">
                  {group.list.map((sponsor) => (
                    <a
                      key={sponsor.login}
                      href={sponsor.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="surface-forged flex items-center gap-3 rounded-2xl border border-teal-200/70 bg-white/85 p-4 transition-colors hover:border-emerald-500/50 dark:border-white/10 dark:bg-teal-950/75"
                    >
                      <img
                        src={sponsor.avatarUrl}
                        alt={sponsor.name || sponsor.login}
                        className="size-12 rounded-full object-cover"
                      />
                      <div className="min-w-0">
                        <p className="truncate font-semibold text-teal-950 dark:text-white">
                          {sponsor.name || sponsor.login}
                        </p>
                        <p className="truncate text-xs text-teal-600 dark:text-white/50">
                          @{sponsor.login}
                        </p>
                      </div>
                    </a>
                  ))}
                </div>
              </section>
            ))}
          </div>
        ) : (
          <p className="text-center text-teal-700 dark:text-white/60">{dict.donate.empty}</p>
        )}

        <footer className="mt-12 text-center text-xs text-teal-700/70 dark:text-white/45 space-y-1">
          <p>{dict.donate.refreshHint}</p>
          {updated && (
            <p>
              {dict.donate.lastUpdated}: {updated}
            </p>
          )}
        </footer>
      </main>
    </SiteLayout>
  );
}
