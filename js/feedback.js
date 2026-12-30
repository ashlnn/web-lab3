import { requireElement } from './dom.js';
import { attachValidation, getRules, validateForm } from './form-validation.js';
const form = requireElement('#feedback-form', HTMLFormElement);
const status = requireElement('#feedback-status', HTMLParagraphElement);
const rules = getRules();
requireElement('#feedback-breed-id', HTMLInputElement).value =
    new URLSearchParams(location.search).get('id') ?? '';
attachValidation(form, rules);
form.addEventListener('submit', (event) => {
    event.preventDefault();
    status.textContent = '';
    if (!validateForm(form, rules))
        return;
    form.reset();
    status.textContent = 'Дякуємо! Ваш відгук прийнято.';
});
