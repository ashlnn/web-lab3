import { CATEGORIES, SORT_KEYS } from './types/breed.js';
export const isCategory = (value) => CATEGORIES.some((item) => item === value);
export const isCategoryFilter = (value) => value === 'all' || isCategory(value);
export const isSortKey = (value) => SORT_KEYS.some((item) => item === value);
