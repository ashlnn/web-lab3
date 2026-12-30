import { requireElement } from './dom.js';
import { createHighlightedText } from './highlight.js';
import { formatLife, imageSrc } from './logic.js';
import { CATEGORY_NAMES, type Breed } from './types/breed.js';

export const createCard = (
  template: HTMLTemplateElement,
  item: Breed,
  query: string,
  isFavorite: boolean,
): HTMLLIElement => {
  const fragment = document.importNode(template.content, true);
  const card = requireElement('.catalog__item', HTMLLIElement, fragment);
  card.dataset.id = item.id;
  requireElement('.card', HTMLElement, card).dataset.hypoallergenic = String(item.hypoallergenic);

  const url = `details.html?id=${encodeURIComponent(item.id)}`;
  const title = requireElement('.card__title a', HTMLAnchorElement, card);
  title.href = url;
  title.replaceChildren(...createHighlightedText(item.title, query));

  const image = requireElement('.card__image', HTMLImageElement, card);
  image.alt = item.image ? `Фото породи ${item.title}` : `Фото породи ${item.title} ще не додано`;
  image.src = imageSrc(item.image);
  if (item.image && !item.image.includes('.')) {
    image.srcset = `${imageSrc(item.image)} 300w, ${imageSrc(item.image, 600)} 600w`;
    image.sizes = '(max-width: 40rem) 90vw, 360px';
  }

  const badge = requireElement('.badge', HTMLParagraphElement, card);
  badge.dataset.size = item.category;
  badge.textContent = `${CATEGORY_NAMES[item.category]} порода`;
  requireElement('.card__text', HTMLParagraphElement, card).textContent = item.character;

  const weight = requireElement('.card__weight-value', HTMLDataElement, card);
  weight.value = String(item.weight);
  weight.textContent = `${item.weight} кг`;
  requireElement('.card__life', HTMLElement, card).textContent = formatLife(item);
  requireElement('.card__state', HTMLParagraphElement, card).textContent =
    item.hypoallergenic ? 'Гіпоалергенна' : 'Не гіпоалергенна';

  const added = requireElement('time', HTMLTimeElement, card);
  added.dateTime = item.addedAt;
  added.textContent = item.addedAt ? new Date(item.addedAt).toLocaleDateString('uk') : 'не вказано';

  const link = requireElement('.card__link', HTMLAnchorElement, card);
  link.href = url;
  link.setAttribute('aria-label', `Детальніше про породу ${item.title}`);

  const favorite = requireElement('[data-action="favorite"]', HTMLButtonElement, card);
  favorite.setAttribute('aria-pressed', String(isFavorite));
  favorite.textContent = isFavorite ? '★ В обраному' : '☆ В обране';
  return card;
};