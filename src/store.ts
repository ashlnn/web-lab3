import { breeds } from './data.js';
import { isCategory } from './guards.js';
import type { Breed } from './types/breed.js';

const KEY = 'breeds';

const isNumberOrNull = (value: unknown): boolean => value === null || typeof value === 'number';

// Дані зі сховища недовірені, тому перевіряємо кожне поле
export const isBreed = (value: unknown): value is Breed =>
  typeof value === 'object' && value !== null &&
  'id' in value && typeof value.id === 'string' &&
  'code' in value && typeof value.code === 'string' &&
  'title' in value && typeof value.title === 'string' &&
  'category' in value && typeof value.category === 'string' && isCategory(value.category) &&
  'weight' in value && typeof value.weight === 'number' &&
  'lifeMin' in value && isNumberOrNull(value.lifeMin) &&
  'lifeMax' in value && isNumberOrNull(value.lifeMax) &&
  'hypoallergenic' in value && typeof value.hypoallergenic === 'boolean' &&
  'character' in value && typeof value.character === 'string' &&
  'description' in value && typeof value.description === 'string' &&
  'addedAt' in value && typeof value.addedAt === 'string' &&
  'image' in value && (value.image === null || typeof value.image === 'string') &&
  'inStock' in value && typeof value.inStock === 'boolean';

const readSaved = (): Breed[] => {
  try {
    const data: unknown = JSON.parse(localStorage.getItem(KEY) ?? '[]');
    return Array.isArray(data) ? data.filter(isBreed) : [];
  } catch {
    return [];
  }
};

export const loadBreeds = (): Breed[] => {
  const items = new Map(breeds.map((item) => [item.id, item]));
  for (const item of readSaved()) items.set(item.id, item);
  return [...items.values()];
};

export const saveBreed = (item: Breed): void => {
  const others = readSaved().filter(({ id }) => id !== item.id);
  localStorage.setItem(KEY, JSON.stringify([...others, item]));
};