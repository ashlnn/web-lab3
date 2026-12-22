# Лабораторна робота №4: Вебформи та елементи керування

**Дисципліна:** Клієнтські технології Web-програмування  
**Виконала:** Шевченко Олександра, група ІН-41/1  
**Варіант:** Породи тварин  

## Словник полів моделі

Назви полів у форматі `camelCase` використовуються без змін у `name`, JavaScript, TypeScript та API.

### Елемент каталогу (форми додавання та редагування)

| name | Опис | Елемент керування | Тип даних | Обмеження |
| --- | --- | --- | --- | --- |
| id | Ідентифікатор (лише редагування) | `input type="hidden"` | string | — |
| code | Код породи | `input type="text"` | string | required, pattern `[A-Z]{2,4}-[0-9]{3}` |
| title | Назва породи | `input type="text"` | string | required, minlength 2, maxlength 80 |
| category | Розмірна група | `select` | string | required, перший пункт порожній |
| weight | Середня вага, кг | `input type="number"` | number | required, min 0.5, max 150, step 0.1 |
| addedAt | Дата додавання | `input type="date"` | string (РРРР-ММ-ДД) | min 2020-01-01, max 2026-12-31 |
| image | Зображення породи | `input type="file"` | string (ім'я файлу) | accept image/jpeg, image/png, image/webp, image/avif |
| description | Опис породи | `textarea` | string | maxlength 1000 |
| inStock | Наявність / актуальність | `input type="checkbox"` | boolean | — |

### Відгук та запит на консультацію (`details.html`)

| name | Опис | Елемент керування | Тип даних | Обмеження |
| --- | --- | --- | --- | --- |
| breedId | Код/ID породи | `input type="hidden"` | string | — |
| visitorName | Ім'я | `input type="text"` | string | maxlength 80, autocomplete="name" |
| email | Електронна пошта | `input type="email"` | string | required, autocomplete="email" |
| phone | Телефон | `input type="tel"` | string \| null | autocomplete="tel", pattern `\+380[0-9]{9}` |
| consultationDate | Бажана дата зв'язку | `input type="date"` | string (РРРР-ММ-ДД) | min 2026-12-22, max 2027-12-31 |
| rating | Оцінка від 1 до 5 | `input type="radio"` | 1 \| 2 \| 3 \| 4 \| 5 | required |
| topic | Тема консультації | `input type="text"` + `datalist` | string | maxlength 100 |
| comment | Коментар / запитання | `textarea` | string | minlength 10, maxlength 1000 |
| agreement | Згода з правилами публікації | `input type="checkbox"` | boolean | required |

## Посилання
* Опублікована сторінка: https://ashlnn.github.io/web-lab3/
* Репозиторій: https://github.com/ashlnn/web-lab3

## Зображення
Картинки знайдені на просторах інтернету та належать їхнім правовласникам. Усі фото використані в навчальних цілях.
