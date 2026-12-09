import defaultMdxComponents from 'fumadocs-ui/mdx';
import type { MDXComponents } from 'mdx/types';
import { useEffect, useState } from 'react';
import { getVersionsServerFn } from '@/lib/versions';

let cachedLatest: { steel: string; mc: string } | null = null;
let pendingPromise: Promise<{ steel: string; mc: string }> | null = null;

function useLatestVersion(kind: 'steel' | 'mc', fallback: string) {
  const [val, setVal] = useState<string>(() =>
    cachedLatest ? cachedLatest[kind] : fallback,
  );

  useEffect(() => {
    if (cachedLatest) {
      setVal(cachedLatest[kind]);
      return;
    }
    if (!pendingPromise) {
      pendingPromise = getVersionsServerFn().then((res) => {
        cachedLatest = { steel: res.latestSteel, mc: res.latestMc };
        return cachedLatest;
      });
    }
    pendingPromise.then((res) => setVal(res[kind])).catch(() => {});
  }, [kind]);

  return <span>{val}</span>;
}

export function McVersion() {
  return useLatestVersion('mc', '1.21.x');
}

export function SteelVersion() {
  return useLatestVersion('steel', '0.1.0');
}

export function getMDXComponents(components?: MDXComponents) {
  return {
    ...defaultMdxComponents,
    McVersion,
    SteelVersion,
    ...components,
  } satisfies MDXComponents;
}

export const useMDXComponents = getMDXComponents;

declare global {
  type MDXProvidedComponents = ReturnType<typeof getMDXComponents>;
}
