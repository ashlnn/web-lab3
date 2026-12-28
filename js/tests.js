// Тимчасові перевірки чистих функцій 
import { breeds } from './data.js';
import { searchBreeds, filterBreeds, sortBreeds, getVisibleBreeds, getStats } from './catalog.js';

const before = JSON.stringify(breeds);
const names = (items) => items.map((b) => b.name).join(',');
const letters = ['Ї', 'Й', 'Є', 'Г', 'І', 'Ґ', 'Е'].map((name) => ({ name }));

console.assert(names(sortBreeds(letters, 'name')) === 'Г,Ґ,Е,Є,І,Ї,Й', 'порядок української абетки');
console.assert(searchBreeds(breeds, 'ПУДЕЛЬ').length === 1, 'пошук без урахування регістру');
console.assert(searchBreeds(breeds, 'витривалий')[0].id === 'chinook', 'пошук за характером');
console.assert(filterBreeds(breeds, { size: 'small', hypoallergenic: true }).every((b) => b.size === 'small' && b.hypoallergenic), 'фільтр');
console.assert(sortBreeds(breeds, 'weight')[0].id === 'chihuahua', 'сортування за вагою');
getVisibleBreeds(breeds, { query: '', size: 'all', hypoallergenic: false, sort: 'life' });
console.assert(JSON.stringify(breeds) === before, 'вихідний масив не змінюється');
console.assert(getStats([]).count === 0 && getStats([]).averageWeight === 0, 'статистика порожнього масиву');
console.info('Перевірки виконано');