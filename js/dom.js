export const requireElement = (selector, type, root = document) => {
    const element = root.querySelector(selector);
    if (!(element instanceof type)) {
        throw new Error(`Не знайдено елемент «${selector}» типу ${type.name}`);
    }
    return element;
};
export const createElement = (tag, text = '', className = '') => {
    const element = document.createElement(tag);
    element.textContent = text;
    if (className)
        element.className = className;
    return element;
};
