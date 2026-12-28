// Чисті функції: не змінюють аргументів і не працюють з DOM
const collator = new Intl.Collator('uk', { sensitivity: 'base' });
const normalize = (text) => text.trim().toLocaleLowerCase('uk');
const byName = (a, b) => collator.compare(a.name, b.name);

const comparators = {
  name: byName,
  weight: (a, b) => a.weight - b.weight || byName(a, b),
  life: (a, b) => a.life - b.life || byName(a, b),
};

export const searchBreeds = (items, query) => {
  const q = normalize(query);
  return items.filter(({ name, character }) => normalize(name).includes(q) || normalize(character).includes(q));
};

export const filterBreeds = (items, { size, hypoallergenic }) =>
  items.filter((item) => (size === 'all' || item.size === size) && (!hypoallergenic || item.hypoallergenic));

export const sortBreeds = (items, key) => [...items].sort(comparators[key] ?? byName);

export const getVisibleBreeds = (items, state) =>
  sortBreeds(filterBreeds(searchBreeds(items, state.query), state), state.sort);

export const getStats = (items) => {
  const stats = items.reduce((acc, item) => ({
    count: acc.count + 1,
    totalWeight: acc.totalWeight + item.weight,
    lightest: !acc.lightest || item.weight < acc.lightest.weight ? item : acc.lightest,
    heaviest: !acc.heaviest || item.weight > acc.heaviest.weight ? item : acc.heaviest,
    hypoallergenic: acc.hypoallergenic + Number(item.hypoallergenic),
    sizes: { ...acc.sizes, [item.size]: acc.sizes[item.size] + 1 },
  }), { count: 0, totalWeight: 0, lightest: null, heaviest: null, hypoallergenic: 0, sizes: { small: 0, medium: 0, large: 0 } });

  return { ...stats, averageWeight: stats.count ? stats.totalWeight / stats.count : 0 };
};