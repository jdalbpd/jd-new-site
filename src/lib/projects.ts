import { getCollection, type CollectionEntry } from 'astro:content';
import { projects, type ProjectOverlay } from '@/data/projects';
import { caseStudySlug } from './case-study-slug';

export type Project = {
  id: string;
  slug: string;
  href: string;
  entry: CollectionEntry<'caseStudies'>;
  title: string;
  subtitle: string;
  summary: string;
  role?: string;
  type?: string;
  tools: string[];
  tags: string[];
  status?: string;
  year: string;
  impact?: string;
  isClient: boolean;
  overlay: ProjectOverlay;
};

function yearOf(date: unknown): string {
  if (date instanceof Date) return String(date.getUTCFullYear());
  return date ? String(date).slice(0, 4) : '';
}

/** Projects that have both a case study file and an entry in src/data/projects.ts */
export async function getProjects(): Promise<Project[]> {
  const entries = await getCollection('caseStudies');
  return entries
    .filter((entry) => projects[entry.id])
    .map((entry) => {
      const overlay = projects[entry.id];
      const d = { ...overlay.fallback, ...stripEmpty(entry.data) } as Record<string, any>;
      if (!d.title) return null;
      const slug = caseStudySlug(entry.id);
      const tags: string[] = d.tags ?? [];
      return {
        id: entry.id,
        slug,
        href: `/work/${slug}/`,
        entry,
        title: d.title,
        subtitle: d.subtitle ?? '',
        summary: d.summary ?? '',
        role: d.role,
        type: d.type,
        tools: d.tools ?? [],
        tags,
        status: d.status,
        year: yearOf(d.date),
        impact: d.impact_headline || undefined,
        isClient: tags.includes('client-work'),
        overlay,
      } satisfies Project;
    })
    .filter((p): p is Project => p !== null)
    .sort((a, b) => a.id.localeCompare(b.id));
}

export async function getFeatured(): Promise<Project[]> {
  const all = await getProjects();
  return all
    .filter((p) => p.overlay.featured)
    .sort((a, b) => (a.overlay.featured ?? 0) - (b.overlay.featured ?? 0));
}

/** Keeps fallback values when the source frontmatter is empty */
function stripEmpty(data: Record<string, unknown>) {
  return Object.fromEntries(
    Object.entries(data).filter(([, v]) => v !== undefined && v !== null && v !== '' && !(Array.isArray(v) && v.length === 0)),
  );
}

export const displayTags = (tags: string[]) =>
  tags.filter((t) => t !== 'client-work' && t !== 'concept-project').map((t) => t.replaceAll('-', ' '));
