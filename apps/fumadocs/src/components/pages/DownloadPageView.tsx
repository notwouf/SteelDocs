import { useState } from 'react';
import { Link } from '@tanstack/react-router';
import {
  ArrowDownToLine,
  ArrowRight,
  BookOpenText,
  Check,
  ChevronDown,
  PackageOpen,
} from 'lucide-react';
import { SiteLayout } from '@/components/SiteLayout';
import { getDictionary, getLocalizedPath, type Locale } from '@/lib/i18n';
import type { Versions } from '@/lib/versions';

function formatPlatform(platform: string) {
  return platform
    .replace(/x86[_-]64/gi, 'x64')
    .replace(/aarch64|arm64/gi, 'ARM64')
    .split(/[-_]/)
    .filter(Boolean)
    .map((part) => {
      const labels: Record<string, string> = {
        amd64: 'x64',
        aarch64: 'ARM64',
        arm64: 'ARM64',
        linux: 'Linux',
        windows: 'Windows',
        win: 'Windows',
        macos: 'MacOS',
        darwin: 'MacOS',
      };
      return labels[part.toLowerCase()] ?? part.charAt(0).toUpperCase() + part.slice(1);
    })
    .join(' · ');
}

export function DownloadPageView({
  locale,
  versions,
}: {
  locale: Locale;
  versions: Versions;
}) {
  const dict = getDictionary(locale);
  const [olderOpen, setOlderOpen] = useState(false);

  const [latestVersion, ...olderVersions] = versions;
  const latestReleaseDate = latestVersion
    ? new Intl.DateTimeFormat(locale, {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
      }).format(new Date(latestVersion.released_at))
    : null;

  const installationUrl = getLocalizedPath(locale, '/docs/getting-started/installation');
  const browseOlderLabel = (
    olderVersions.length === 1
      ? dict.download.browseOlder
      : dict.download.browseOlderPlural
  ).replace('{{count}}', String(olderVersions.length));

  return (
    <SiteLayout>
      <main className="relative z-10 mx-auto w-full max-w-300 px-4 pb-20 pt-28 sm:px-6 lg:pt-32">
        <header className="mx-auto mb-10 max-w-210 text-center md:mb-14">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-emerald-700 dark:text-emerald-300">
            <PackageOpen className="size-3.5" />
            {dict.download.badge}
          </div>
          <h1 className="font-minecraft text-4xl font-bold leading-tight text-teal-950 dark:text-white sm:text-5xl md:text-7xl">
            {dict.download.hero.title}{' '}
            <span className="text-emerald-600 dark:text-emerald-400">
              {dict.download.hero.titleHighlight}
            </span>
          </h1>
          <p className="mx-auto mt-5 max-w-170 text-base leading-relaxed text-teal-700 dark:text-white/60 md:text-xl">
            {dict.download.hero.subtitle}
          </p>
        </header>

        {latestVersion ? (
          <>
            <section
              aria-labelledby="latest-release"
              className="surface-forged overflow-hidden rounded-3xl border border-emerald-500/25 bg-white/85 shadow-xl shadow-teal-950/8 backdrop-blur-md dark:border-emerald-400/20 dark:bg-teal-950/80 dark:shadow-black/20"
            >
              <div className="grid gap-8 p-6 sm:p-9 lg:grid-cols-[minmax(0,1fr)_minmax(22rem,0.8fr)] lg:items-center lg:gap-14 lg:p-12">
                <div>
                  <h2
                    id="latest-release"
                    className="font-minecraft text-4xl font-bold text-teal-950 dark:text-white sm:text-5xl lg:text-6xl"
                  >
                    Steel {latestVersion.steel_version}
                  </h2>
                  <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1.5 text-sm text-teal-600 dark:text-white/45">
                    <span className="inline-flex items-center gap-1.5 font-semibold text-emerald-700 dark:text-emerald-400">
                      <Check className="size-3.5" strokeWidth={3} />
                      {dict.download.latestBadge}
                    </span>
                    <span aria-hidden="true" className="text-teal-300 dark:text-white/20">
                      •
                    </span>
                    <span>
                      {dict.download.forMinecraft} {latestVersion.mc_version}
                    </span>
                    {latestReleaseDate && (
                      <>
                        <span aria-hidden="true" className="text-teal-300 dark:text-white/20">
                          •
                        </span>
                        <time dateTime={latestVersion.released_at}>
                          {dict.download.releasedDate} {latestReleaseDate}
                        </time>
                      </>
                    )}
                  </div>
                  <p className="mt-4 max-w-145 text-base leading-relaxed text-teal-700 dark:text-white/60 md:text-lg">
                    {dict.download.latestDescription}
                  </p>
                </div>

                <div className="rounded-3xl border border-teal-200/60 bg-teal-50/80 p-4 dark:border-white/10 dark:bg-black/20 sm:p-5">
                  <p className="mb-3 px-1 text-xs font-semibold uppercase tracking-[0.15em] text-teal-600 dark:text-white/45">
                    {dict.download.choosePlatform}
                  </p>
                  <div className="grid gap-2.5">
                    {latestVersion.builds.map((build) => (
                      <a
                        key={build.name}
                        href={build.download}
                        download={build.name}
                        className="group flex min-h-14 items-center justify-between gap-4 rounded-2xl border border-teal-200/70 bg-white px-4 py-3 text-teal-950 transition-colors duration-150 hover:border-emerald-500/50 hover:bg-emerald-50/45 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-500 dark:border-white/10 dark:bg-white/6 dark:text-white dark:hover:border-emerald-400/40 dark:hover:bg-white/10 sm:px-5"
                      >
                        <span>
                          <span className="block font-minecraft text-base font-bold sm:text-lg">
                            {formatPlatform(build.platform)}
                          </span>
                          <span className="block text-xs text-teal-600 dark:text-white/45">
                            {build.name}
                          </span>
                        </span>
                        <ArrowDownToLine className="size-4 shrink-0 text-emerald-600 transition-transform group-hover:translate-y-0.5 dark:text-emerald-400" />
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </section>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-teal-200/60 bg-white/75 px-5 py-4 text-sm text-teal-700 backdrop-blur-sm dark:border-white/10 dark:bg-teal-950/60 dark:text-white/70">
              <div className="flex items-center gap-2.5">
                <BookOpenText className="size-4 text-emerald-600 dark:text-emerald-400" />
                <span>{dict.download.installHint}</span>
              </div>
              <Link
                to={installationUrl}
                className="inline-flex items-center gap-1.5 font-semibold text-emerald-700 hover:underline dark:text-emerald-400"
              >
                <span>{dict.download.installHintLink}</span>
                <ArrowRight className="size-3.5" />
              </Link>
            </div>

            {olderVersions.length > 0 && (
              <section className="mt-10">
                <button
                  type="button"
                  onClick={() => setOlderOpen((o) => !o)}
                  className="surface-forged flex w-full items-center justify-between rounded-2xl border border-teal-200/70 bg-white/80 px-5 py-4 text-left transition-colors hover:border-emerald-500/40 dark:border-white/10 dark:bg-teal-950/70 cursor-pointer"
                >
                  <div>
                    <p className="font-minecraft text-lg font-bold text-teal-950 dark:text-white">
                      {dict.download.previousReleases}
                    </p>
                    <p className="text-xs text-teal-600 dark:text-white/50">
                      {browseOlderLabel}
                    </p>
                  </div>
                  <ChevronDown
                    className={`size-5 text-teal-700 dark:text-white/60 transition-transform ${
                      olderOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>

                {olderOpen && (
                  <div className="mt-4 grid gap-4">
                    {olderVersions.map((ver) => (
                      <div
                        key={ver.steel_version}
                        className="surface-forged rounded-2xl border border-teal-200/70 bg-white/80 p-5 dark:border-white/10 dark:bg-teal-950/70"
                      >
                        <div className="flex flex-wrap items-baseline justify-between gap-2 mb-3">
                          <h3 className="font-minecraft text-xl font-bold text-teal-950 dark:text-white">
                            Steel {ver.steel_version}
                          </h3>
                          <span className="text-xs text-teal-600 dark:text-white/50">
                            {dict.download.forMinecraft} {ver.mc_version}
                          </span>
                        </div>
                        <div className="flex flex-wrap gap-2">
                          {ver.builds.map((b) => (
                            <a
                              key={b.name}
                              href={b.download}
                              download={b.name}
                              className="inline-flex items-center gap-2 rounded-xl border border-teal-200/70 bg-white px-3 py-1.5 text-xs font-medium text-teal-900 hover:border-emerald-500/50 dark:border-white/10 dark:bg-white/5 dark:text-white"
                            >
                              <span>{formatPlatform(b.platform)}</span>
                              <ArrowDownToLine className="size-3.5 text-emerald-600 dark:text-emerald-400" />
                            </a>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </section>
            )}
          </>
        ) : (
          <div className="surface-forged mx-auto max-w-160 rounded-3xl border border-teal-200/70 bg-white/85 p-8 text-center dark:border-white/10 dark:bg-teal-950/80">
            <h2 className="font-minecraft text-2xl font-bold text-teal-950 dark:text-white">
              {dict.download.noReleases.title}
            </h2>
            <p className="mt-2 text-teal-700 dark:text-white/60">
              {dict.download.noReleases.body}
            </p>
          </div>
        )}
      </main>
    </SiteLayout>
  );
}
