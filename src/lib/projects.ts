import { getCollection, type CollectionEntry } from 'astro:content';
import type { Lang } from '../i18n/ui';

export type Project = CollectionEntry<'projects'>;

/** Entry ids look like "en/geowarlock". */
export const projectLang = (p: Project) => p.id.split('/')[0] as Lang;
export const projectSlug = (p: Project) => p.id.split('/').slice(1).join('/');

export type Category = 'ai' | 'game' | 'other' | 'research';

/** The home-page section each category lives in, and its menu entry. */
export const categories: Record<Category, { section: string; nav: 'ai' | 'games' | 'others' | 'research' }> = {
  ai: { section: 'ai', nav: 'ai' },
  game: { section: 'games', nav: 'games' },
  other: { section: 'others', nav: 'others' },
  research: { section: 'research', nav: 'research' },
};

export async function getProjects(lang: Lang, category?: Category) {
  const all = await getCollection('projects', (p) => projectLang(p) === lang);
  return all
    .filter((p) => !category || p.data.category === category)
    .sort((a, b) => a.data.order - b.data.order);
}
