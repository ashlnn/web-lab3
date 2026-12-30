import type { Breed, Category } from './types/breed.js';

type Row = [
  id: string, code: string, title: string, category: Category, weight: number,
  lifeMin: number, lifeMax: number, hypoallergenic: boolean, character: string, photo?: boolean,
];

const rows: Row[] = [
  ['golden-retriever', 'DOG-001', 'Золотистий ретривер', 'large', 32, 10, 12, false, 'Дружелюбний, розумний, вірний', true],
  ['maine-coon', 'CAT-001', 'Мейн-кун', 'large', 8, 12, 15, false, 'Спокійний, лагідний, товариський', true],
  ['french-bulldog', 'DOG-002', 'Французький бульдог', 'small', 11, 10, 12, false, 'Грайливий, лагідний, активний', true],
  ['scottish-fold', 'CAT-002', 'Шотландська висловуха', 'medium', 4, 11, 14, false, 'Миролюбна, лагідна, спокійна', true],
  ['german-shepherd', 'DOG-003', 'Німецька вівчарка', 'large', 35, 9, 13, false, 'Віддана, розумна, відважна', true],
  ['poodle', 'DOG-004', 'Пудель', 'medium', 20, 12, 15, true, 'Енергійний, надзвичайно розумний', true],
  ['egyptian-mau', 'CAT-003', 'Єгипетська мау', 'small', 4.5, 12, 15, false, 'Швидка, уважна, віддана'],
  ['irish-setter', 'DOG-005', 'Ірландський сетер', 'large', 29, 12, 15, false, 'Життєрадісний, енергійний, ласкавий'],
  ['chinook', 'DOG-006', 'Їздовий собака чинук', 'large', 34, 12, 15, false, 'Терплячий, спокійний, витривалий'],
  ['greyhound', 'DOG-007', 'Ґрейхаунд', 'large', 30, 10, 13, false, 'Тихий, ніжний, дуже швидкий'],
  ['beagle', 'DOG-008', 'Бігль', 'medium', 12, 12, 15, false, 'Допитливий, веселий, товариський'],
  ['chihuahua', 'DOG-009', 'Чихуахуа', 'small', 2.5, 14, 16, false, 'Сміливий, пильний, відданий'],
  ['sphynx', 'CAT-004', 'Сфінкс', 'small', 4, 9, 15, true, 'Ласкавий, грайливий, цікавий'],
];

export const breeds: readonly Breed[] = Object.freeze(rows.map(
  ([id, code, title, category, weight, lifeMin, lifeMax, hypoallergenic, character, photo]) =>
    Object.freeze({
      id, code, title, category, weight, lifeMin, lifeMax, hypoallergenic, character,
      description: '', addedAt: '2026-12-11', image: photo ? id : null, inStock: true,
    }),
));