// Модуль даних: [id, назва, розмір, вага (кг), тривалість життя (років), гіпоалергенність, характер, фото?]
const rows = [
  ['golden-retriever', 'Золотистий ретривер', 'large', 32, 12, false, 'Дружелюбний, розумний, вірний', true],
  ['maine-coon', 'Мейн-кун', 'large', 8, 14, false, 'Спокійний, лагідний, товариський', true],
  ['french-bulldog', 'Французький бульдог', 'small', 11, 11, false, 'Грайливий, лагідний, активний', true],
  ['scottish-fold', 'Шотландська висловуха', 'medium', 4, 13, false, 'Миролюбна, лагідна, спокійна', true],
  ['german-shepherd', 'Німецька вівчарка', 'large', 35, 13, false, 'Віддана, розумна, відважна', true],
  ['poodle', 'Пудель', 'medium', 20, 15, true, 'Енергійний, надзвичайно розумний', true],
  ['egyptian-mau', 'Єгипетська мау', 'small', 4.5, 14, false, 'Швидка, уважна, віддана'],
  ['irish-setter', 'Ірландський сетер', 'large', 29, 12, false, 'Життєрадісний, енергійний, ласкавий'],
  ['chinook', 'Їздовий собака чинук', 'large', 34, 13, false, 'Терплячий, спокійний, витривалий'],
  ['greyhound', 'Ґрейхаунд', 'large', 30, 12, false, 'Тихий, ніжний, дуже швидкий'],
  ['beagle', 'Бігль', 'medium', 12, 13, false, 'Допитливий, веселий, товариський'],
  ['chihuahua', 'Чихуахуа', 'small', 2.5, 16, false, 'Сміливий, пильний, відданий'],
  ['sphynx', 'Сфінкс', 'small', 4, 14, true, 'Ласкавий, грайливий, цікавий'],
];

export const breeds = Object.freeze(rows.map(([id, name, size, weight, life, hypoallergenic, character, photo = false]) =>
  Object.freeze({ id, name, size, weight, life, hypoallergenic, character, photo })));