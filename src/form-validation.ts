import { createElement } from './dom.js';
import { getFields, isFormField, type FormField } from './form-fields.js';
import { parseOptionalNumber, readText } from './form-values.js';
import { getNativeMessage } from './messages.js';

export type Rule = (data: FormData) => string;

const minText = (name: string, min: number) => (data: FormData): string => {
  const { length } = readText(data, name);
  return length > 0 && length < min ? `Мінімальна кількість символів без пробілів по краях: ${min}.` : '';
};

const RULES = {
  title: minText('title', 2),
  comment: minText('comment', 10),
  lifeMax: (data: FormData): string => {
    const min = parseOptionalNumber(readText(data, 'lifeMin'));
    const max = parseOptionalNumber(readText(data, 'lifeMax'));
    return min !== null && max !== null && max < min ? 'Верхня межа не може бути меншою за нижню.' : '';
  },
};

export const getRules = (): ReadonlyMap<string, Rule> => new Map<string, Rule>(Object.entries(RULES));

export const validateField = (field: FormField, data: FormData, rules: ReadonlyMap<string, Rule>): string =>
  getNativeMessage(field) || (rules.get(field.name)?.(data) ?? '');

// getAttribute, бо поле name="id" перекриває властивість form.id
const errorId = (field: FormField): string => `${field.form?.getAttribute('id') ?? 'form'}-${field.name}-error`;

const describedBy = (field: FormField): string[] =>
  (field.getAttribute('aria-describedby') ?? '').split(' ').filter(Boolean);

export const clearFieldError = (field: FormField): void => {
  const id = errorId(field);
  field.form?.querySelector(`#${id}`)?.remove();
  field.removeAttribute('aria-invalid');
  const rest = describedBy(field).filter((item) => item !== id);
  if (rest.length) field.setAttribute('aria-describedby', rest.join(' '));
  else field.removeAttribute('aria-describedby');
};

export const showFieldError = (field: FormField, message: string): void => {
  clearFieldError(field);
  const error = createElement('p', message, 'form__error');
  error.id = errorId(field);
  field.setAttribute('aria-invalid', 'true');
  field.setAttribute('aria-describedby', [...describedBy(field), error.id].join(' '));
  (field.closest('fieldset.rating') ?? field.closest('div') ?? field.parentElement)?.append(error);
};

export const renderErrorSummary = (form: HTMLFormElement, errors: [FormField, string][]): void => {
  form.querySelector('.form__summary')?.remove();
  if (!errors.length) return;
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

export const validateForm = (form: HTMLFormElement, rules: ReadonlyMap<string, Rule>): boolean => {
  const data = new FormData(form);
  const errors = new Map<string, [FormField, string]>();
  for (const field of getFields(form)) {
    if (field.type === 'hidden') continue;
    clearFieldError(field);
    const message = validateField(field, data, rules);
    if (message && !errors.has(field.name)) errors.set(field.name, [field, message]);
  }
  for (const [field, message] of errors.values()) showFieldError(field, message);
  renderErrorSummary(form, [...errors.values()]);
  return errors.size === 0;
};

// Власні повідомлення замість браузерних і прибирання помилок під час виправлення
export const attachValidation = (form: HTMLFormElement, rules: ReadonlyMap<string, Rule>): void => {
  form.noValidate = true;
  form.addEventListener('input', (event) => {
    const { target } = event;
    if (!(target instanceof Element) || !isFormField(target)) return;
    // у групі радіокнопок помилка прив'язана лише до першої з них
    const marked = getFields(form).find((field) => field.name === target.name && field.hasAttribute('aria-invalid'));
    if (!marked) return;
    const message = validateField(marked, new FormData(form), rules);
    if (message) showFieldError(marked, message);
    else clearFieldError(marked);
  });
  form.addEventListener('reset', () => {
    getFields(form).forEach(clearFieldError);
    renderErrorSummary(form, []);
  });
};