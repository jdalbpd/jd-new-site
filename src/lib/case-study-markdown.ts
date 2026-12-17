// Adapts the case study Markdown to the site without editing the source files.
import { readdirSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import type { SatteriProcessorOptions } from '@astrojs/markdown-satteri';
import { caseStudySlug } from './case-study-slug.ts';

type Plugin = Extract<NonNullable<SatteriProcessorOptions['hastPlugins']>[number], { name: string }>;

const root = path.resolve('content/case-studies');

const isCaseStudy = (fileURL: URL | undefined) =>
  fileURL !== undefined && fileURLToPath(fileURL).startsWith(root + path.sep);

/**
 * Finds the case study a relative ".md" link points to. It matches by file name,
 * so a link still works when the folder in it is misspelled.
 */
function findSlug(href: string): string | undefined {
  const file = path.posix.basename(href.split('#')[0]).toLowerCase();
  const folder = readdirSync(root, { withFileTypes: true }).find(
    (entry) =>
      entry.isDirectory() &&
      readdirSync(path.join(root, entry.name)).some((name) => name.toLowerCase() === file),
  );
  return folder && caseStudySlug(folder.name);
}

const textOf = (node: any): string =>
  node.type === 'text' ? node.value : (node.children ?? []).map(textOf).join('');

const isElement = (node: any, tagName: string) => node.type === 'element' && node.tagName === tagName;

/**
 * - drops what the page header already shows (title, subtitle) and the "Contents" list
 * - turns the "Product Reality" section into a callout
 * - lets wide tables scroll
 */
export const caseStudySections: Plugin = {
  name: 'case-study-sections',
  before(tree: any, ctx: any) {
    if (!isCaseStudy(ctx.fileURL)) return;

    const normalize = (text: string) => text.trim().replace(/\.$/, '').toLowerCase();
    const subtitle = normalize(String(ctx.data.astro?.frontmatter?.subtitle ?? ''));

    // Split the document at each H2
    const sections: any[][] = [[]];
    for (const node of tree.children) {
      if (isElement(node, 'h2')) sections.push([]);
      sections.at(-1)!.push(node);
    }

    const children = sections.flatMap((nodes) => {
      const heading = nodes[0] && isElement(nodes[0], 'h2') ? textOf(nodes[0]).trim().toLowerCase() : '';
      if (heading === 'contents') return [];

      // The page draws its own space between sections, so "---" rules are dropped
      const content = nodes
        .filter(
          (node) =>
            !isElement(node, 'h1') &&
            !isElement(node, 'hr') &&
            !(isElement(node, 'p') && subtitle && normalize(textOf(node)) === subtitle) &&
            // A lone "Concept project" line under the title repeats the page meta
            !(isElement(node, 'p') && normalize(textOf(node)) === 'concept project') &&
            // Short "Role · Concept Project" bylines also repeat the meta row
            !(isElement(node, 'p') && textOf(node).length < 80 && /concept project$/i.test(textOf(node).trim().replace(/\.$/, ''))) &&
            // The "Year: … Role: …" block repeats the page meta row
            !(isElement(node, 'p') && /^year:/i.test(textOf(node).trim())),
        )
        .map((node) =>
          isElement(node, 'table')
            ? {
                type: 'element',
                tagName: 'div',
                properties: { className: ['table-scroll'], tabIndex: 0 },
                children: [node],
              }
            : node,
        );

      return heading === 'product reality'
        ? [{ type: 'element', tagName: 'div', properties: { className: ['callout'] }, children: content }]
        : content;
    });

    ctx.setField(tree, 'children', children);
  },
};

/** "../01-ItalyCasa/italycasa.md" -> "/work/italycasa/" */
export const caseStudyLinks: Plugin = {
  name: 'case-study-links',
  element: {
    filter: ['a'],
    visit(node: any, ctx: any) {
      const href = String(node.properties?.href ?? '');
      if (!isCaseStudy(ctx.fileURL) || /^[a-z]+:/i.test(href) || !/\.md(#.*)?$/i.test(href)) return;

      const slug = findSlug(href);
      if (!slug) {
        ctx.report({ message: `Link to a file that does not exist: ${href}`, node, severity: 'warning' });
        return;
      }
      const hash = href.includes('#') ? `#${href.split('#')[1]}` : '';
      ctx.setProperty(node, 'href', `/work/${slug}/${hash}`);
    },
  },
};
