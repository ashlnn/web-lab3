import { createElement, requireElement } from './dom.js';
import { formatLife, imageSrc } from './logic.js';
import { CATEGORY_NAMES } from './types/breed.js';
const renderIndicators = (body, item) => {
    const rows = [
        ['Середня вага', item.weight, 'кг'],
        ['Тривалість життя, від', item.lifeMin, 'р.'],
        ['Тривалість життя, до', item.lifeMax, 'р.'],
    ];
    body.replaceChildren(...rows.map(([label, value, unit]) => {
        const row = createElement('tr');
        const header = createElement('th', label);
        header.scope = 'row';
        const cell = createElement('td', '', 'data-table__num');
        if (value === null) {
            cell.textContent = 'не вказано';
        }
        else {
            const data = createElement('data', `${value} ${unit}`);
            data.value = String(value);
            cell.append(data);
        }
        row.append(header, cell);
        return row;
    }));
};
export const renderDetails = (view, result) => {
    const found = result.status === 'found';
    view.content.hidden = !found;
    view.missing.hidden = found;
    if (result.status !== 'found') {
        view.heading.textContent = 'Породу не знайдено';
        view.crumb.textContent = 'Не знайдено';
        view.missing.textContent = result.status === 'missing-id'
            ? 'В адресі не вказано породу (параметр id).'
            : `Породи з ідентифікатором «${result.id}» немає в каталозі.`;
        document.title = 'Породу не знайдено – Каталог порід тварин';
        return;
    }
    const { item } = result;
    view.heading.textContent = item.title;
    view.crumb.textContent = item.title;
    document.title = `${item.title} – Каталог порід тварин`;
    const image = requireElement('.media__image', HTMLImageElement, view.content);
    image.src = imageSrc(item.image, 600);
    image.alt = item.image ? `Фото породи ${item.title}` : `Фото породи ${item.title} ще не додано`;
    const facts = [
        ['Категорія', CATEGORY_NAMES[item.category]],
        ['Середня вага', `${item.weight} кг`],
        ['Тривалість життя', formatLife(item)],
        ['Характер', item.character],
        ['Гіпоалергенна', item.hypoallergenic ? 'Так' : 'Ні'],
    ];
    requireElement('.facts', HTMLDListElement, view.content).replaceChildren(...facts.map(([term, value]) => {
        const row = createElement('div', '', 'facts__row');
        row.append(createElement('dt', term), createElement('dd', value));
        return row;
    }));
    requireElement('#details-description', HTMLParagraphElement, view.content).textContent =
        item.description || 'Опис ще не додано.';
    renderIndicators(requireElement('tbody', HTMLTableSectionElement, view.content), item);
};
