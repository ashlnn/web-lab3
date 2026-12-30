// Тимчасові перевірки чистих функцій (видалити перед фінальним комітом)
import { isCardAction } from './actions.js';
import { breeds } from './data.js';
import { readFilterState } from './filters.js';
import { formDataToItem } from './form-data.js';
import { parseOptionalNumber } from './form-values.js';
import { isCategory, isCategoryFilter, isSortKey } from './guards.js';
import { getStats, lookupItem, searchBreeds, sortBreeds } from './logic.js';
import { DEFAULT_STATE } from './types/breed.js';

const toFormData = (source: Record<string, string>): FormData => {
  const data = new FormData();
  for (const [name, value] of Object.entries(source)) data.append(name, value);
  return data;
};

console.assert(isCategory('small'), 'коректна категорія');
console.assert(!isCategory('SMALL'), 'категорія в іншому регістрі');
console.assert(!isCategory(''), 'порожня категорія');
console.assert(isCategoryFilter('all') && !isCategoryFilter('All') && !isCategoryFilter(''), 'фільтр категорії');
console.assert(isSortKey('life') && !isSortKey('Life') && !isSortKey(''), 'ключ сортування');
console.assert(!isCardAction(undefined), 'дія undefined');

const fake = readFilterState(toFormData({ size: 'giant', sort: 'price' }));
console.assert(fake.category === DEFAULT_STATE.category && fake.sort === DEFAULT_STATE.sort, 'підроблені значення');
const empty = readFilterState(new FormData());
console.assert(JSON.stringify(empty) === JSON.stringify(DEFAULT_STATE), 'порожня FormData');

console.assert(parseOptionalNumber('') === null, 'порожній рядок');
console.assert(parseOptionalNumber('   ') === null, 'пробіли');
console.assert(Number.isNaN(parseOptionalNumber('abc')), 'не число');

const source = { title: '  Нова    порода ', code: 'DOG-100', category: 'small', weight: '5', lifeMin: '', lifeMax: '14' };
const good = formDataToItem(toFormData(source));
console.assert(good.ok && good.item.title === 'Нова порода', 'нормалізація пробілів');
console.assert(good.ok && good.item.lifeMin === null && good.item.lifeMax === 14, 'порожнє число → null');
console.assert(good.ok && good.item.inStock === false, 'невідмічений прапорець → false');
const bad = formDataToItem(toFormData({ ...source, category: 'giant' }));
console.assert(!bad.ok && bad.field === 'category', 'некоректна категорія');

console.assert(searchBreeds(breeds, 'ПУДЕЛЬ').length === 1, 'пошук без урахування регістру');
console.assert(sortBreeds(breeds, 'weight')[0]?.id === 'chihuahua', 'сортування за вагою');
console.assert(getStats([]).count === 0 && getStats([]).averageWeight === 0, 'порожня статистика');
console.assert(lookupItem(breeds, null).status === 'missing-id', 'немає id');
console.assert(lookupItem(breeds, 'x').status === 'not-found', 'невідомий id');
console.info('Перевірки виконано');