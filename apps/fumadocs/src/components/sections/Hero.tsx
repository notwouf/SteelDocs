import { useEffect, useState } from 'react';
import Beams from '@/components/homepage/background';
import BackgroundContent from '@/components/homepage/header';

interface HeroProps {
  pillText: string;
  heroTitle: string;
  heroTitleHighlight: string;
  subtitle: string;
  mainCtaText: string;
  secondCtaText: string;
}

export function Hero({
  pillText,
  heroTitle,
  heroTitleHighlight,
  subtitle,
  mainCtaText,
  secondCtaText,
}: HeroProps) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <div className="landing-hero relative h-150 m-2">
      <div className="absolute top-0 left-0 w-full h-full z-0 rounded-b-3xl overflow-hidden">
        {mounted && (
          <Beams
            className="invert hue-rotate-180 dark:invert-0 dark:hue-rotate-0"
            beamWidth={3}
            beamHeight={30}
            beamNumber={20}
            lightColor="#91CAAE"
            speed={2}
            noiseIntensity={1.75}
            scale={0.2}
            rotation={30}
          />
        )}
        <div className="hidden dark:block absolute inset-0 bg-[linear-gradient(to_top,--theme(--color-teal-950/0),--theme(--color-teal-950/0),--theme(--color-teal-950/0),--theme(--color-teal-950/0),--theme(--color-teal-950))] pointer-events-none" />
        <div className="block dark:hidden absolute inset-0 bg-teal-300/30 pointer-events-none" />
        <div className="hero-chunk-grid absolute inset-0 pointer-events-none" aria-hidden="true" />
      </div>
      <div className="landing-hero__content absolute top-0 left-0 w-full h-full z-20">
        <BackgroundContent
          pillText={pillText}
          heroTitle={heroTitle}
          heroTitleHighlight={heroTitleHighlight}
          subtitle={subtitle}
          mainCtaText={mainCtaText}
          secondCtaText={secondCtaText}
        />
      </div>
    </div>
  );
}
