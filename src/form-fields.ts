export type FormField = HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement;

export const isFormField = (element: Element): element is FormField =>
  element instanceof HTMLInputElement ||
  element instanceof HTMLSelectElement ||
  element instanceof HTMLTextAreaElement;

export const getFields = (form: HTMLFormElement): FormField[] => Array.from(form.elements).filter(isFormField);