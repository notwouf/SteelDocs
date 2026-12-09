import { Link } from '@tanstack/react-router';
import { ExternalLink } from 'lucide-react';

interface ChooseDocsProps {
  sectionLabel: string;
  sectionTitle: string;
  sectionDescription: string;
  adminHref: string;
  adminImage: string;
  adminImageAlt: string;
  adminLabel: string;
  devHref: string;
  devImage: string;
  devImageAlt: string;
  devLabel: string;
}

export function ChooseDocs({
  sectionLabel,
  sectionTitle,
  sectionDescription,
  adminHref,
  adminImage,
  adminImageAlt,
  adminLabel,
  devHref,
  devImage,
  devImageAlt,
  devLabel,
}: ChooseDocsProps) {
  return (
    <section>
      <div className="flex flex-col lg:flex-row gap-8 items-center pb-16">
        <div className="w-full lg:flex-1">
          <h2 className="text-1xl text-teal-600 dark:text-white/40 font-minecraft font-bold">
            {sectionLabel}
          </h2>
          <h2 className="text-3xl mb-4 font-minecraft font-bold text-teal-950 dark:text-white">
            {sectionTitle}
          </h2>
          <p className="text-lg text-teal-700 dark:text-gray-300">
            {sectionDescription}
          </p>
        </div>
        <div className="flex flex-row items-center justify-center w-full mx-8 lg:mx-0 lg:contents">
          <div className="relative flex-1 lg:flex-1 flex justify-center -rotate-6 rtl:rotate-6 lg:rotate-0 -mr-6 rtl:mr-0 rtl:-ml-6 lg:mr-0 z-10">
            <Link to={adminHref} className="relative group cursor-pointer w-fit block">
              <div className="overflow-hidden rounded-2xl">
                <img
                  height={500}
                  width={500}
                  src={adminImage}
                  alt={adminImageAlt}
                  className="max-w-full h-auto object-contain transition-transform duration-300 group-hover:scale-105"
                />
              </div>
              <div className="absolute text-sm flex items-center bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 bg-white text-black px-4 py-2 rounded-full whitespace-nowrap shadow-lg transition-all duration-300">
                {adminLabel}
                <div className="max-w-0 overflow-hidden opacity-0 group-hover:max-w-xs group-hover:opacity-100 group-hover:ml-2 transition-all duration-300 flex items-center">
                  <ExternalLink className="size-4" />
                </div>
              </div>
            </Link>
          </div>
          <div className="relative flex-1 lg:flex-1 flex justify-center rotate-6 rtl:-rotate-6 lg:rotate-0">
            <Link to={devHref} className="relative group cursor-pointer w-fit block">
              <div className="overflow-hidden rounded-2xl">
                <img
                  height={500}
                  width={500}
                  src={devImage}
                  alt={devImageAlt}
                  className="max-w-full h-auto object-contain transition-transform duration-300 group-hover:scale-105"
                />
              </div>
              <div className="absolute text-sm flex items-center bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 bg-white text-black px-4 py-2 rounded-full whitespace-nowrap shadow-lg transition-all duration-300">
                {devLabel}
                <div className="max-w-0 overflow-hidden opacity-0 group-hover:max-w-xs group-hover:opacity-100 group-hover:ml-2 transition-all duration-300 flex items-center">
                  <ExternalLink className="size-4" />
                </div>
              </div>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
