export const isFormField = (element) => element instanceof HTMLInputElement ||
    element instanceof HTMLSelectElement ||
    element instanceof HTMLTextAreaElement;
export const getFields = (form) => Array.from(form.elements).filter(isFormField);
