import { createElement } from './dom.js';
import { getStats } from './logic.js';
const describe = (item) => (item ? `${item.title} (${item.weight} кг)` : '—');
export const renderStats = (container, items) => {
    const { count, averageWeight, lightest, heaviest, hypoallergenic, categories } = getStats(items);
    const entries = [
        ['Середня вага', count ? `${averageWeight.toFixed(1)} кг` : '—'],
        ['Найлегша', describe(lightest)],
        ['Найважча', describe(heaviest)],
        ['Гіпоалергенних', String(hypoallergenic)],
        ['За розмірними групами',
            `маленьких: ${categories.small}, середніх: ${categories.medium}, великих: ${categories.large}`],
    ];
    container.replaceChildren(...entries.map(([term, value]) => {
        const row = createElement('div');
        row.append(createElement('dt', term), createElement('dd', value));
        return row;
    }));
};
