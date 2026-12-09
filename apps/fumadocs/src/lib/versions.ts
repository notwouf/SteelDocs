import { createServerFn } from '@tanstack/react-start';
import { staticFunctionMiddleware } from '@tanstack/start-static-server-functions';

export interface Build {
  platform: string;
  name: string;
  download: string;
}

export interface Version {
  steel_version: string;
  mc_version: string;
  released_at: string;
  builds: Build[];
}

export type Versions = Version[];

let cachedData: Versions | null = null;

export async function getVersions(): Promise<Versions> {
  if (cachedData) return cachedData;

  try {
    const response = await fetch(
      'https://api.github.com/repos/Steel-Foundation/SteelMC/releases',
      {
        headers: {
          Accept: 'application/vnd.github+json',
          'User-Agent': 'SteelDocs',
        },
      },
    );
    if (!response.ok) return [];

    const data = await response.json();
    if (!Array.isArray(data)) return [];

    cachedData = data
      .map(
        (ver: {
          tag_name: string;
          published_at: string;
          assets: [{ name: string; browser_download_url: string }];
        }) => {
          const parsed_version = ver.tag_name.match(/v(.*)\+mc(.*)/);
          if (parsed_version == null) return null;
          return {
            steel_version: parsed_version[1],
            mc_version: parsed_version[2],
            released_at: ver.published_at,
            builds: ver.assets.map((asset) => ({
              platform: asset.name.replace('steel-', '').replace('.exe', ''),
              name: asset.name,
              download: asset.browser_download_url,
            })),
          };
        },
      )
      .filter((ver): ver is Version => ver != null);

    return cachedData;
  } catch {
    return [];
  }
}

export async function steelVersion(): Promise<string> {
  const versions = await getVersions();
  return versions[0]?.steel_version ?? '0.1.0';
}

export async function mcVersion(): Promise<string> {
  const versions = await getVersions();
  return versions[0]?.mc_version ?? '1.21.x';
}

export const getVersionsServerFn = createServerFn({ method: 'GET' })
  .middleware([staticFunctionMiddleware])
  .handler(async () => {
    const versions = await getVersions();
    return {
      versions,
      latestSteel: versions[0]?.steel_version ?? '0.1.0',
      latestMc: versions[0]?.mc_version ?? '1.21.x',
    };
  });
