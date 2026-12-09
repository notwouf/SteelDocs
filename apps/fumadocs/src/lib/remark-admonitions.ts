import path from 'node:path';
import { visit } from 'unist-util-visit';

const TYPE_MAP: Record<string, string> = {
  note: 'info',
  tip: 'info',
  info: 'info',
  caution: 'warn',
  warning: 'warn',
  warn: 'warn',
  danger: 'error',
  error: 'error',
};

const TOP_LEVEL_PAGES = new Set(['download', 'tracker', 'donate', 'blog', 'discord']);

/**
 * Converts Starlight container directives (:::note, :::tip, :::caution[Title], :::danger)
 * into Fumadocs <Callout type="..." title="..."> MDX JSX elements.
 */
export function remarkStarlightAdmonitions() {
  return (tree: any) => {
    visit(tree, (node: any) => {
      if (node.type !== 'containerDirective') return;

      const mappedType = TYPE_MAP[node.name];
      if (!mappedType) return;

      let title: string | undefined;
      if (Array.isArray(node.children) && node.children[0]?.data?.directiveLabel) {
        const labelNode = node.children.shift();
        title = labelNode?.children
          ?.map((c: any) => c.value ?? '')
          .join('')
          .trim();
      } else if (node.attributes?.title) {
        title = String(node.attributes.title);
      }

      const attributes: any[] = [
        { type: 'mdxJsxAttribute', name: 'type', value: mappedType },
      ];
      if (title) {
        attributes.push({ type: 'mdxJsxAttribute', name: 'title', value: title });
      }

      node.type = 'mdxJsxFlowElement';
      node.name = 'Callout';
      node.attributes = attributes;
      delete node.data;
    });
  };
}

/**
 * Resolves Starlight relative links (which assumed a trailing slash per page)
 * into exact Fumadocs `/docs/...` or `/{locale}/docs/...` paths using `file.path`.
 */
export function remarkStarlightLinks() {
  return (tree: any, file: any) => {
    const rawFilePath = typeof file?.path === 'string' ? file.path : '';
    const relFromDocs = rawFilePath.replace(/^.*content\/docs\//, '');
    const parts = relFromDocs.split('/');
    const locale = parts[0] === 'de' || parts[0] === 'es' ? parts[0] : 'en';
    const docPath =
      locale === 'en' ? relFromDocs : parts.slice(1).join('/');
    const starlightBase = `/${docPath.replace(/\.(md|mdx)$/, '')}/`;

    visit(tree, 'link', (node: any) => {
      const url: unknown = node.url;
      if (typeof url !== 'string') return;
      if (
        url.startsWith('http://') ||
        url.startsWith('https://') ||
        url.startsWith('#') ||
        url.startsWith('mailto:') ||
        url.includes('assets/')
      ) {
        return;
      }

      const [rawTarget, hashPart] = url.split('#');
      const hash = hashPart ? `#${hashPart}` : '';

      if (rawTarget === '/getting-started/installation/') {
        node.url =
          locale === 'en'
            ? `/docs/getting-started/installation${hash}`
            : `/${locale}/docs/getting-started/installation${hash}`;
        return;
      }

      if (rawTarget.startsWith('/')) return;

      const resolved = path.posix
        .resolve(starlightBase, rawTarget)
        .replace(/\/+$/, '');
      const cleanName = resolved.replace(/^\//, '');

      if (TOP_LEVEL_PAGES.has(cleanName)) {
        node.url =
          locale === 'en' ? `/${cleanName}${hash}` : `/${locale}/${cleanName}${hash}`;
        return;
      }

      node.url =
        locale === 'en'
          ? `/docs${resolved}${hash}`
          : `/${locale}/docs${resolved}${hash}`;
    });
  };
}
