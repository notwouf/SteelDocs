import { useEffect, useState, type ReactNode } from 'react';
import ThemedPixelBlast from '@/components/homepage/ThemedPixelBlast';
import { Navbar } from '@/components/sections/Navbar';
import { LogoCredit } from '@/components/sections/LogoCredit';
import { ScrollToTop } from '@/components/common/ScrollToTop';

export function SiteLayout({
  children,
  animatedBackground = true,
  showLanguageSwitcher = true,
}: {
  children: ReactNode;
  animatedBackground?: boolean;
  showLanguageSwitcher?: boolean;
}) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <div className="relative min-h-screen bg-teal-50 dark:bg-teal-950 text-teal-950 dark:text-white">
      {animatedBackground && mounted && (
        <div className="fixed inset-0 z-0 pointer-events-none opacity-40 dark:opacity-55">
          <ThemedPixelBlast />
        </div>
      )}
      <Navbar showLanguageSwitcher={showLanguageSwitcher} />
      <div className="relative z-10">{children}</div>
      <LogoCredit />
      <ScrollToTop />
    </div>
  );
}
