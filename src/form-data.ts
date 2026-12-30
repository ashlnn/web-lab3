import { getFields } from './form-fields.js';
import { parseOptionalNumber, readText } from './form-values.js';
import { isCategory } from './guards.js';
import type { Breed } from './types/breed.js';

export type ParseResult =
  | { ok: true; item: Breed }
  | { ok: false; field: keyof Breed; message: string };

const fail = (field: keyof Breed, message: string): ParseResult => ({ ok: false, field, message });
const collapse = (text: string): string => text.replace(/\s+/g, ' ');

export const formDataToItem = (data: FormData, current: Breed | null = null): ParseResult => {
  const title = collapse(readText(data, 'title'));
  if (title.length < 2) return fail('title', 'Вкажіть назву породи.');
  const code = readText(data, 'code');
  if (!/^[A-Z]{2,4}-[0-9]{3}$/.test(code)) return fail('code', 'Формат коду: DOG-001.');
  const category = readText(data, 'category');
  if (!isCategory(category)) return fail('category', 'Оберіть розмірну групу зі списку.');
  const weight = parseOptionalNumber(readText(data, 'weight'));
  if (weight === null || !Number.isFinite(weight)) return fail('weight', 'Вага має бути числом.');
  const lifeMin = parseOptionalNumber(readText(data, 'lifeMin'));
  if (lifeMin !== null && !Number.isFinite(lifeMin)) return fail('lifeMin', 'Нижня межа має бути числом.');
  const lifeMax = parseOptionalNumber(readText(data, 'lifeMax'));
  if (lifeMax !== null && !Number.isFinite(lifeMax)) return fail('lifeMax', 'Верхня межа має бути числом.');

  const file = data.get('image');
  const image = file instanceof File && file.name ? file.name : (current?.image ?? null);

  return {
    ok: true,
    item: {
      id: current?.id ?? code.toLowerCase(),
      code, title, category, weight, lifeMin, lifeMax, image,
      hypoallergenic: data.has('hypoallergenic'),
      character: collapse(readText(data, 'character')),
      description: readText(data, 'description'),
      addedAt: readText(data, 'addedAt'),
      inStock: data.has('inStock'),
    },
  };
};

// Задає й типові значення, щоб reset повертав дані елемента
export const fillForm = (form: HTMLFormElement, item: Breed): void => {
  const values = new Map<string, string>([
    ['id', item.id], ['title', item.title], ['code', item.code], ['category', item.category],
    ['weight', String(item.weight)], ['lifeMin', String(item.lifeMin ?? '')], ['lifeMax', String(item.lifeMax ?? '')],
    ['character', item.character], ['description', item.description], ['addedAt', item.addedAt],
  ]);
  const flags = new Map<string, boolean>([['hypoallergenic', item.hypoallergenic], ['inStock', item.inStock]]);

  for (const field of getFields(form)) {
    if (field instanceof HTMLInputElement && field.type === 'checkbox') {
      field.checked = field.defaultChecked = flags.get(field.name) ?? false;
      continue;
    }
    const value = values.get(field.name);
    if (value === undefined) continue;
    if (field instanceof HTMLSelectElement) {
      for (const option of field.options) option.selected = option.defaultSelected = option.value === value;
    } else {
      field.value = field.defaultValue = value;
    }
  }
};