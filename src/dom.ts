export const requireElement = <T extends Element>(
  selector: string,
  type: new () => T,
  root: ParentNode = document,
): T => {
  const element = root.querySelector(selector);
  if (!(element instanceof type)) {
    throw new Error(`Не знайдено елемент «${selector}» типу ${type.name}`);
  }
  return element;
};

export const createElement = <K extends keyof HTMLElementTagNameMap>(
  tag: K,
  text = '',
  className = '',
): HTMLElementTagNameMap[K] => {
  const element = document.createElement(tag);
  element.textContent = text;
  if (className) element.className = className;
  return element;
};