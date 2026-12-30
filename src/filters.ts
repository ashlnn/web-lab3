import { readText } from './form-values.js';
import { isCategoryFilter, isSortKey } from './guards.js';
import { DEFAULT_STATE, type FilterState } from './types/breed.js';

export const readFilterState = (data: FormData): FilterState => {
  const category = readText(data, 'size');
  const sort = readText(data, 'sort');
  return {
    query: readText(data, 'q'),
    category: isCategoryFilter(category) ? category : DEFAULT_STATE.category,
    hypoallergenic: data.has('feature'),
    sort: isSortKey(sort) ? sort : DEFAULT_STATE.sort,
  };
};