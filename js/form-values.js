export const readText = (data, name) => {
    const value = data.get(name);
    return typeof value === 'string' ? value.trim() : '';
};
// Порожній рядок → null, нечисловий → NaN
export const parseOptionalNumber = (text) => {
    const trimmed = text.trim();
    return trimmed === '' ? null : Number(trimmed);
};
