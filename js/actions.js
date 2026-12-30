export const CARD_ACTIONS = ['favorite', 'hide'];
export const isCardAction = (value) => CARD_ACTIONS.some((action) => action === value);
export const runAction = (action, id, marks) => {
    switch (action) {
        case 'favorite':
            if (!marks.favorites.delete(id))
                marks.favorites.add(id);
            break;
        case 'hide':
            marks.hidden.add(id);
            break;
        default: {
            const unknownAction = action;
            throw new Error(`Невідома дія: ${String(unknownAction)}`);
        }
    }
};
export const handleCatalogClick = (event, container, marks) => {
    const { target } = event;
    if (!(target instanceof Element))
        return false;
    const button = target.closest('button[data-action]');
    if (!(button instanceof HTMLButtonElement) || !container.contains(button))
        return false;
    const card = button.closest('[data-id]');
    if (!(card instanceof HTMLLIElement))
        return false;
    const { action } = button.dataset;
    const { id } = card.dataset;
    if (!isCardAction(action) || id === undefined)
        return false;
    runAction(action, id, marks);
    return true;
};
