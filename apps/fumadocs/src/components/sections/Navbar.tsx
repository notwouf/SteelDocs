import { Link, useLocation, useNavigate } from '@tanstack/react-router';
import {
  Search,
  Sun,
  Moon,
  ChevronDown,
  Globe,
  ChartNoAxesCombined,
  Download,
  Newspaper,
  Heart,
  Menu,
  X,
} from 'lucide-react';
import { useTheme } from 'next-themes';
import { useSearchContext } from 'fumadocs-ui/contexts/search';
import { useState } from 'react';
import {
  LOCALES,
  getDictionary,
  getLocaleFromPathname,
  getLocalizedPath,
  stripLocaleFromPathname,
  type Locale,
} from '@/lib/i18n';

export function Navbar({ showLanguageSwitcher = true }: { showLanguageSwitcher?: boolean }) {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const locale = getLocaleFromPathname(pathname);
  const dict = getDictionary(locale);
  const { resolvedTheme, setTheme } = useTheme();
  const { setOpenSearch } = useSearchContext();
  const [langOpen, setLangOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const currentBasePath = stripLocaleFromPathname(pathname);

  const switchLocale = (targetLocale: Locale) => {
    setLangOpen(false);
    setMobileOpen(false);
    const nextPath = getLocalizedPath(targetLocale, currentBasePath);
    navigate({ to: nextPath });
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 px-2 pt-2 max-w-280 mx-auto">
      <nav className="surface-smoked flex items-center gap-3 px-4 py-2.5 rounded-2xl backdrop-blur-md bg-white/80 dark:bg-teal-950/70 border border-teal-200/60 dark:border-white/10 shadow-xl">
        <Link
          to={getLocalizedPath(locale, '/')}
          className="flex items-center gap-2 font-minecraft font-bold text-xl text-teal-950 dark:text-white shrink-0 mr-2"
          aria-label="SteelMC home"
        >
          <img
            src="/steel_logo.png"
            alt=""
            width={320}
            height={320}
            className="size-9 object-contain [image-rendering:pixelated]"
          />
          <span className="hidden sm:inline">
            Steel<span className="text-emerald-600 dark:text-emerald-400">MC</span>
          </span>
        </Link>

        {/* Search trigger opening Fumadocs static search */}
        <button
          type="button"
          onClick={() => setOpenSearch(true)}
          className="relative flex-1 max-w-60 hidden md:flex items-center gap-2 pl-3 pr-3 py-1.5 text-sm bg-teal-100 dark:bg-white/8 border border-teal-300 dark:border-white/15 rounded-2xl text-teal-500 dark:text-white/40 hover:border-emerald-500/60 dark:hover:border-emerald-400/50 transition-all text-left cursor-pointer"
        >
          <Search className="size-3.5 shrink-0" />
          <span className="truncate">{dict.header.searchPlaceholder}</span>
        </button>

        <div className="flex-1" />

        {/* Desktop Nav Links */}
        <div className="hidden md:flex items-center gap-1">
          <Link
            to={getLocalizedPath(locale, '/tracker')}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-sm font-medium text-teal-800 dark:text-white/80 hover:bg-teal-500/10 dark:hover:bg-white/10 transition-colors"
          >
            <ChartNoAxesCombined className="size-4 text-emerald-600 dark:text-emerald-400" />
            <span>{dict.header.tracker}</span>
          </Link>
          <Link
            to={getLocalizedPath(locale, '/download')}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-sm font-medium text-teal-800 dark:text-white/80 hover:bg-teal-500/10 dark:hover:bg-white/10 transition-colors"
          >
            <Download className="size-4 text-emerald-600 dark:text-emerald-400" />
            <span>{dict.header.download}</span>
          </Link>
          <Link
            to={getLocalizedPath(locale, '/blog')}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-sm font-medium text-teal-800 dark:text-white/80 hover:bg-teal-500/10 dark:hover:bg-white/10 transition-colors"
          >
            <Newspaper className="size-4 text-emerald-600 dark:text-emerald-400" />
            <span>{dict.header.blog}</span>
          </Link>
          <Link
            to={getLocalizedPath(locale, '/donate')}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-sm font-medium text-teal-800 dark:text-white/80 hover:bg-teal-500/10 dark:hover:bg-white/10 transition-colors"
          >
            <Heart className="size-4 text-rose-500" />
            <span>{dict.header.donate}</span>
          </Link>
        </div>

        {/* Language Switcher */}
        {showLanguageSwitcher && (
          <div className="relative">
            <button
              type="button"
              onClick={() => setLangOpen((o) => !o)}
              className="flex items-center gap-1 px-2.5 py-1.5 rounded-xl text-xs font-semibold text-teal-800 dark:text-white/80 hover:bg-teal-500/10 dark:hover:bg-white/10 transition-colors cursor-pointer"
              aria-label="Select language"
            >
              <Globe className="size-3.5" />
              <span>{locale.toUpperCase()}</span>
              <ChevronDown className="size-3" />
            </button>
            {langOpen && (
              <div className="surface-smoked absolute right-0 top-full mt-2 w-36 rounded-xl border border-teal-200/60 dark:border-white/10 p-1 shadow-xl">
                {LOCALES.map((loc) => (
                  <button
                    key={loc.code}
                    type="button"
                    onClick={() => switchLocale(loc.code)}
                    className={`w-full flex items-center gap-2 px-3 py-1.5 rounded-lg text-sm text-left cursor-pointer transition-colors ${
                      loc.code === locale
                        ? 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 font-semibold'
                        : 'text-teal-800 dark:text-white/80 hover:bg-teal-500/10 dark:hover:bg-white/10'
                    }`}
                  >
                    <span>{loc.flag}</span>
                    <span>{loc.label}</span>
                  </button>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Theme Toggle */}
        <button
          type="button"
          onClick={() => setTheme(resolvedTheme === 'dark' ? 'light' : 'dark')}
          className="p-2 rounded-xl text-teal-800 dark:text-white/80 hover:bg-teal-500/10 dark:hover:bg-white/10 transition-colors cursor-pointer"
          aria-label="Toggle theme"
        >
          <Sun className="size-4 hidden dark:block" />
          <Moon className="size-4 block dark:hidden" />
        </button>

        {/* Mobile menu button */}
        <button
          type="button"
          onClick={() => setMobileOpen((o) => !o)}
          className="md:hidden p-2 rounded-xl text-teal-800 dark:text-white/80 hover:bg-teal-500/10 dark:hover:bg-white/10 transition-colors cursor-pointer"
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X className="size-4" /> : <Menu className="size-4" />}
        </button>
      </nav>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="surface-smoked mt-2 p-3 rounded-2xl border border-teal-200/60 dark:border-white/10 md:hidden flex flex-col gap-1">
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              setOpenSearch(true);
            }}
            className="flex items-center gap-2 px-3 py-2 rounded-xl text-sm text-teal-700 dark:text-white/70 bg-teal-500/10 dark:bg-white/5"
          >
            <Search className="size-4" />
            <span>{dict.header.searchPlaceholder}</span>
          </button>
          <Link
            to={getLocalizedPath(locale, '/tracker')}
            onClick={() => setMobileOpen(false)}
            className="flex items-center gap-2 px-3 py-2 rounded-xl text-sm font-medium text-teal-800 dark:text-white/80"
          >
            <ChartNoAxesCombined className="size-4 text-emerald-600 dark:text-emerald-400" />
            <span>{dict.header.tracker}</span>
          </Link>
          <Link
            to={getLocalizedPath(locale, '/download')}
            onClick={() => setMobileOpen(false)}
            className="flex items-center gap-2 px-3 py-2 rounded-xl text-sm font-medium text-teal-800 dark:text-white/80"
          >
            <Download className="size-4 text-emerald-600 dark:text-emerald-400" />
            <span>{dict.header.download}</span>
          </Link>
          <Link
            to={getLocalizedPath(locale, '/blog')}
            onClick={() => setMobileOpen(false)}
            className="flex items-center gap-2 px-3 py-2 rounded-xl text-sm font-medium text-teal-800 dark:text-white/80"
          >
            <Newspaper className="size-4 text-emerald-600 dark:text-emerald-400" />
            <span>{dict.header.blog}</span>
          </Link>
          <Link
            to={getLocalizedPath(locale, '/donate')}
            onClick={() => setMobileOpen(false)}
            className="flex items-center gap-2 px-3 py-2 rounded-xl text-sm font-medium text-teal-800 dark:text-white/80"
          >
            <Heart className="size-4 text-rose-500" />
            <span>{dict.header.donate}</span>
          </Link>
        </div>
      )}
    </header>
  );
}
