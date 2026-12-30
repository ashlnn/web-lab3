export const CATEGORIES = ['small', 'medium', 'large'] as const;
export type Category = (typeof CATEGORIES)[number];
export type CategoryFilter = Category | 'all';

export const SORT_KEYS = ['name', 'weight', 'life'] as const;
export type SortKey = (typeof SORT_KEYS)[number];

export interface Breed {
  id: string;
  code: string;
  title: string;
  category: Category;
  weight: number;
  lifeMin: number | null;
  lifeMax: number | null;
  hypoallergenic: boolean;
  character: string;
  description: string;
  addedAt: string;
  image: string | null;
  inStock: boolean;
}

export interface FilterState {
  query: string;
  category: CategoryFilter;
  hypoallergenic: boolean;
  sort: SortKey;
}

export interface Stats {
  count: number;
  averageWeight: number;
  lightest: Breed | null;
  heaviest: Breed | null;
  hypoallergenic: number;
  categories: Record<Category, number>;
}

export type LookupResult =
  | { status: 'found'; item: Breed }
  | { status: 'not-found'; id: string }
  | { status: 'missing-id' };

export const DEFAULT_STATE: Readonly<FilterState> = {
  query: '',
  category: 'all',
  hypoallergenic: false,
  sort: 'name',
};

export const CATEGORY_NAMES: Record<Category, string> = {
  small: 'Маленька',
  medium: 'Середня',
  large: 'Велика',
};