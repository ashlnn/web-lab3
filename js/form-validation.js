import { createElement } from './dom.js';
import { getFields, isFormField } from './form-fields.js';
import { parseOptionalNumber, readText } from './form-values.js';
import { getNativeMessage } from './messages.js';
const minText = (name, min) => (data) => {
    const { length } = readText(data, name);
    return length > 0 && length < min ? `Мінімальна кількість символів без пробілів по краях: ${min}.` : '';
};
const RULES = {
    title: minText('title', 2),
    comment: minText('comment', 10),
    lifeMax: (data) => {
        const min = parseOptionalNumber(readText(data, 'lifeMin'));
        const max = parseOptionalNumber(readText(data, 'lifeMax'));
        return min !== null && max !== null && max < min ? 'Верхня межа не може бути меншою за нижню.' : '';
    },
};
export const getRules = () => new Map(Object.entries(RULES));
export const validateField = (field, data, rules) => getNativeMessage(field) || (rules.get(field.name)?.(data) ?? '');
// getAttribute, бо поле name="id" перекриває властивість form.id
const errorId = (field) => `${field.form?.getAttribute('id') ?? 'form'}-${field.name}-error`;
const describedBy = (field) => (field.getAttribute('aria-describedby') ?? '').split(' ').filter(Boolean);
export const clearFieldError = (field) => {
    const id = errorId(field);
    field.form?.querySelector(`#${id}`)?.remove();
    field.removeAttribute('aria-invalid');
    const rest = describedBy(field).filter((item) => item !== id);
    if (rest.length)
        field.setAttribute('aria-describedby', rest.join(' '));
    else
        field.removeAttribute('aria-describedby');
};
export const showFieldError = (field, message) => {
    clearFieldError(field);
    const error = createElement('p', message, 'form__error');
    error.id = errorId(field);
    field.setAttribute('aria-invalid', 'true');
    field.setAttribute('aria-describedby', [...describedBy(field), error.id].join(' '));
    (field.closest('fieldset.rating') ?? field.closest('div') ?? field.parentElement)?.append(error);
};
export const renderErrorSummary = (form, errors) => {
    form.querySelector('.form__summary')?.remove();
    if (!errors.length)
        return;
    const list = createElement('ul');
    list.append(...errors.map(([field, message]) => {
        const label = field.labels?.[0]?.textContent?.trim() || field.name;
        const link = createElement('a', `${field.type === 'radio' ? 'Оцінка' : label}: ${message}`);
        link.href = `#${field.id}`;
        link.addEventListener('click', (event) => {
            event.preventDefault();
            field.focus();
        });
        const item = createElement('li');
        item.append(link);
        return item;
    }));
    const summary = createElement('div', '', 'form__summary');
    summary.setAttribute('role', 'alert');
    summary.tabIndex = -1;
    summary.append(createElement('p', 'Виправте помилки у формі:'), list);
    form.prepend(summary);
    summary.focus();
};
export const validateForm = (form, rules) => {
    const data = new FormData(form);
    const errors = new Map();
    for (const field of getFields(form)) {
        if (field.type === 'hidden')
            continue;
        clearFieldError(field);
        const message = validateField(field, data, rules);
        if (message && !errors.has(field.name))
            errors.set(field.name, [field, message]);
    }
    for (const [field, message] of errors.values())
        showFieldError(field, message);
    renderErrorSummary(form, [...errors.values()]);
    return errors.size === 0;
};
// Власні повідомлення замість браузерних і прибирання помилок під час виправлення
export const attachValidation = (form, rules) => {
    form.noValidate = true;
    form.addEventListener('input', (event) => {
        const { target } = event;
        if (!(target instanceof Element) || !isFormField(target))
            return;
        // у групі радіокнопок помилка прив'язана лише до першої з них
        const marked = getFields(form).find((field) => field.name === target.name && field.hasAttribute('aria-invalid'));
        if (!marked)
            return;
        const message = validateField(marked, new FormData(form), rules);
        if (message)
            showFieldError(marked, message);
        else
            clearFieldError(marked);
    });
    form.addEventListener('reset', () => {
        getFields(form).forEach(clearFieldError);
        renderErrorSummary(form, []);
    });
};
