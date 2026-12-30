import { CATEGORIES, SORT_KEYS, type Category, type CategoryFilter, type SortKey } from './types/breed.js';

export const isCategory = (value: string): value is Category => CATEGORIES.some((item) => item === value);

export const isCategoryFilter = (value: string): value is CategoryFilter => value === 'all' || isCategory(value);

export const isSortKey = (value: string): value is SortKey => SORT_KEYS.some((item) => item === value);