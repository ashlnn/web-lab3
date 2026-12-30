import { createElement } from './dom.js';
import { CATEGORY_NAMES, type Breed } from './types/breed.js';

export const renderAdminTable = (body: HTMLTableSectionElement, items: readonly Breed[]): void => {
  body.replaceChildren(...items.map((item) => {
    const row = createElement('tr');
    const header = createElement('th', item.title);
    header.scope = 'row';
    const weight = createElement('data', String(item.weight));
    weight.value = String(item.weight);
    const weightCell = createElement('td');
    weightCell.append(weight);
    const link = createElement('a', `Редагувати: ${item.title}`);
    link.href = `admin-edit.html?id=${encodeURIComponent(item.id)}`;
    const linkCell = createElement('td');
    linkCell.append(link);
    row.append(
      header,
      createElement('td', CATEGORY_NAMES[item.category]),
      weightCell,
      createElement('td', item.inStock ? 'Так' : 'Ні'),
      linkCell,
    );
    return row;
  }));
};