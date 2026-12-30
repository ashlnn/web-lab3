export const getNativeMessage = (field) => {
    const { validity } = field;
    if (validity.valid)
        return '';
    if (validity.valueMissing)
        return 'Це поле обов’язкове.';
    if (validity.badInput)
        return 'Введіть коректне значення.';
    if (validity.typeMismatch)
        return 'Неправильний формат.';
    if (validity.patternMismatch)
        return 'Значення не відповідає формату.';
    if (field instanceof HTMLInputElement) {
        if (validity.rangeUnderflow)
            return `Значення має бути не меншим за ${field.min}.`;
        if (validity.rangeOverflow)
            return `Значення має бути не більшим за ${field.max}.`;
        if (validity.stepMismatch)
            return `Крок значення — ${field.step}.`;
    }
    if (!(field instanceof HTMLSelectElement)) {
        if (validity.tooShort)
            return `Мінімальна кількість символів: ${field.minLength}.`;
        if (validity.tooLong)
            return `Максимальна кількість символів: ${field.maxLength}.`;
    }
    return field.validationMessage;
};
