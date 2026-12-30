import type { Breed, FilterState, LookupResult, SortKey, Stats } from './types/breed.js';

const collator = new Intl.Collator('uk', { sensitivity: 'base' });
const normalize = (text: string): string => text.trim().toLocaleLowerCase('uk');
const byTitle = (a: Breed, b: Breed): number => collator.compare(a.title, b.title);

const comparators: Record<SortKey, (a: Breed, b: Breed) => number> = {
  name: byTitle,
  weight: (a, b) => a.weight - b.weight || byTitle(a, b),
  life: (a, b) => (a.lifeMax ?? 0) - (b.lifeMax ?? 0) || byTitle(a, b),
};

export const searchBreeds = (items: readonly Breed[], query: string): Breed[] => {
  const q = normalize(query);
  return items.filter(({ title, character }) => normalize(title).includes(q) || normalize(character).includes(q));
};

export const filterBreeds = (
  items: readonly Breed[],
  { category, hypoallergenic }: Pick<FilterState, 'category' | 'hypoallergenic'>,
): Breed[] =>
  items.filter((item) =>
    (category === 'all' || item.category === category) && (!hypoallergenic || item.hypoallergenic));

export const sortBreeds = (items: readonly Breed[], key: SortKey): Breed[] => [...items].sort(comparators[key]);

export const getVisibleBreeds = (items: readonly Breed[], state: FilterState): Breed[] =>
  sortBreeds(filterBreeds(searchBreeds(items, state.query), state), state.sort);

export const getStats = (items: readonly Breed[]): Stats => {
  const stats: Stats = {
    count: items.length, averageWeight: 0, lightest: null, heaviest: null,
    hypoallergenic: 0, categories: { small: 0, medium: 0, large: 0 },
  };
  let total = 0;
  for (const item of items) {
    total += item.weight;
    if (!stats.lightest || item.weight < stats.lightest.weight) stats.lightest = item;
    if (!stats.heaviest || item.weight > stats.heaviest.weight) stats.heaviest = item;
    if (item.hypoallergenic) stats.hypoallergenic += 1;
    stats.categories[item.category] += 1;
  }
  stats.averageWeight = items.length ? total / items.length : 0;
  return stats;
};

export const lookupItem = (items: readonly Breed[], id: string | null): LookupResult => {
  if (id === null || id === '') return { status: 'missing-id' };
  const item = items.find((breed) => breed.id === id);
  return item ? { status: 'found', item } : { status: 'not-found', id };
};

export const formatLife = ({ lifeMin, lifeMax }: Breed): string => {
  if (lifeMin !== null && lifeMax !== null) return `${lifeMin}–${lifeMax} р.`;
  if (lifeMin !== null) return `від ${lifeMin} р.`;
  return lifeMax !== null ? `до ${lifeMax} р.` : 'не вказано';
};

export const imageSrc = (image: string | null, size: 300 | 600 = 300): string => {
  if (image === null) return 'images/placeholder.svg';
  return image.includes('.') ? `images/${image}` : `images/${image}-${size}.jpg`;
};