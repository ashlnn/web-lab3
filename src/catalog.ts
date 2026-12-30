import { createCard } from './card.js';
import { createElement } from './dom.js';
import type { Breed } from './types/breed.js';

export const createEmptyState = (query: string, onReset: () => void): HTMLLIElement => {
  const message = query.trim()
    ? `За запитом «${query.trim()}» нічого не знайдено.`
    : 'За обраними фільтрами нічого не знайдено.';
  const button = createElement('button', 'Скинути фільтри', 'button button--primary');
  button.type = 'button';
  button.addEventListener('click', onReset);
  const item = createElement('li', '', 'catalog__empty');
  item.append(createElement('p', message), button);
  return item;
};

export const renderCatalog = (
  list: HTMLUListElement,
  template: HTMLTemplateElement,
  items: readonly Breed[],
  query: string,
  favorites: ReadonlySet<string>,
  onReset: () => void,
): void => {
  const nodes = items.map((item) => createCard(template, item, query, favorites.has(item.id)));
  list.replaceChildren(...(nodes.length ? nodes : [createEmptyState(query, onReset)]));
};