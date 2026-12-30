import { createElement } from './dom.js';
import { getStats } from './logic.js';
import type { Breed } from './types/breed.js';

const describe = (item: Breed | null): string => (item ? `${item.title} (${item.weight} кг)` : '—');

export const renderStats = (container: HTMLDListElement, items: readonly Breed[]): void => {
  const { count, averageWeight, lightest, heaviest, hypoallergenic, categories } = getStats(items);
  const entries: [string, string][] = [
    ['Середня вага', count ? `${averageWeight.toFixed(1)} кг` : '—'],
    ['Найлегша', describe(lightest)],
    ['Найважча', describe(heaviest)],
    ['Гіпоалергенних', String(hypoallergenic)],
    ['За розмірними групами',
      `маленьких: ${categories.small}, середніх: ${categories.medium}, великих: ${categories.large}`],
  ];
  container.replaceChildren(...entries.map(([term, value]) => {
    const row = createElement('div');
    row.append(createElement('dt', term), createElement('dd', value));
    return row;
  }));
};