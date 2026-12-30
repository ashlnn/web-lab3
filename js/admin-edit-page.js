import { createElement, requireElement } from './dom.js';
import { fillForm, formDataToItem } from './form-data.js';
import { getFields } from './form-fields.js';
import { attachValidation, getRules, renderErrorSummary, showFieldError, validateForm } from './form-validation.js';
import { lookupItem } from './logic.js';
import { loadBreeds, saveBreed } from './store.js';
const form = requireElement('#edit-item-form', HTMLFormElement);
const heading = requireElement('h1', HTMLHeadingElement);
const crumb = requireElement('.breadcrumbs [aria-current="page"]', HTMLLIElement);
const status = createElement('p');
status.setAttribute('role', 'status');
form.after(status);
const result = lookupItem(loadBreeds(), new URLSearchParams(location.search).get('id'));
if (result.status !== 'found') {
    heading.textContent = crumb.textContent = 'Породу не знайдено';
    status.textContent = 'Оберіть породу в таблиці на сторінці адміністрування.';
    form.hidden = true;
}
else {
    let { item } = result;
    const rules = getRules();
    heading.textContent = crumb.textContent = `Редагування: ${item.title}`;
    document.title = `Редагування: ${item.title} – Каталог порід тварин`;
    requireElement('#edit-image-hint', HTMLParagraphElement).textContent =
        `Поточний файл: ${item.image ?? 'немає'}. Якщо новий файл не обрано, зображення залишиться без змін.`;
    fillForm(form, item);
    attachValidation(form, rules);
    form.addEventListener('submit', (event) => {
        event.preventDefault();
        status.textContent = '';
        if (!validateForm(form, rules))
            return;
        const parsed = formDataToItem(new FormData(form), item);
        if (!parsed.ok) {
            const field = getFields(form).find(({ name }) => name === parsed.field);
            if (field) {
                showFieldError(field, parsed.message);
                renderErrorSummary(form, [[field, parsed.message]]);
            }
            return;
        }
        item = parsed.item;
        saveBreed(item);
        fillForm(form, item);
        status.textContent = 'Зміни збережено.';
    });
}
