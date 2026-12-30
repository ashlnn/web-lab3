import { renderAdminTable } from './admin-table.js';
import { requireElement } from './dom.js';
import { formDataToItem } from './form-data.js';
import { getFields } from './form-fields.js';
import { attachValidation, getRules, renderErrorSummary, showFieldError, validateForm } from './form-validation.js';
import { loadBreeds, saveBreed } from './store.js';
const form = requireElement('#item-form', HTMLFormElement);
const body = requireElement('#admin-rows', HTMLTableSectionElement);
const status = requireElement('#admin-status', HTMLParagraphElement);
const rules = getRules();
renderAdminTable(body, loadBreeds());
attachValidation(form, rules);
form.addEventListener('submit', (event) => {
    event.preventDefault();
    status.textContent = '';
    if (!validateForm(form, rules))
        return;
    const result = formDataToItem(new FormData(form));
    const duplicate = result.ok && loadBreeds().some(({ code }) => code === result.item.code);
    if (!result.ok || duplicate) {
        const name = result.ok ? 'code' : result.field;
        const message = result.ok ? 'Порода з таким кодом уже є.' : result.message;
        const field = getFields(form).find((item) => item.name === name);
        if (field) {
            showFieldError(field, message);
            renderErrorSummary(form, [[field, message]]);
        }
        return;
    }
    saveBreed(result.item);
    renderAdminTable(body, loadBreeds());
    form.reset();
    status.textContent = `Породу «${result.item.title}» додано.`;
});
