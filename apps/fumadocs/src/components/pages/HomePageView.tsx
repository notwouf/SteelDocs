import { SiteLayout } from '@/components/SiteLayout';
import { Hero } from '@/components/sections/Hero';
import { ChooseDocs } from '@/components/sections/ChooseDocs';
import { Community } from '@/components/sections/Community';
import { FooterStatus } from '@/components/sections/FooterStatus';
import { getDictionary, getLocalizedPath, type Locale } from '@/lib/i18n';

export function HomePageView({ locale }: { locale: Locale }) {
  const dict = getDictionary(locale);

  return (
    <SiteLayout>
      <main className="relative z-10">
        <Hero
          pillText={dict.index.pillText}
          heroTitle="Steel"
          heroTitleHighlight="MC"
          subtitle={dict.index.subtitle}
          mainCtaText={dict.index.mainCtaText}
          secondCtaText={dict.index.secondCtaText}
        />
        <div className="container mx-4 mt-16 w-auto max-w-280 px-4 text-white lg:mx-auto lg:-mt-12">
          <ChooseDocs
            sectionLabel={dict.index.chooseDocs.label}
            sectionTitle={dict.index.chooseDocs.title}
            sectionDescription={dict.index.chooseDocs.description}
            adminHref={getLocalizedPath(locale, '/docs/getting-started/installation')}
            adminImage="/admin.png"
            adminImageAlt={dict.index.chooseDocs.adminImageAlt}
            adminLabel={dict.index.chooseDocs.adminLabel}
            devHref={getLocalizedPath(locale, '/docs/development/start-contributing')}
            devImage="/contributor.png"
            devImageAlt={dict.index.chooseDocs.devImageAlt}
            devLabel={dict.index.chooseDocs.devLabel}
          />
          <Community
            heading={dict.index.community.heading}
            headingHighlight={dict.index.community.headingHighlight}
            descriptionBold1={dict.index.community.descriptionBold1}
            descriptionMiddle={dict.index.community.descriptionMiddle}
            descriptionBold2={dict.index.community.descriptionBold2}
            descriptionAfter={dict.index.community.descriptionAfter}
            githubHref={dict.githubHref}
          />
          <FooterStatus
            prefix={dict.index.rotatingPrefix}
            rotatingTexts={dict.index.rotating}
            locale={locale}
          />
        </div>
      </main>
    </SiteLayout>
  );
}
