import { handleCatalogClick, type CardMarks } from './actions.js';
import { renderCatalog } from './catalog.js';
import { requireElement } from './dom.js';
import { readFilterState } from './filters.js';
import { getVisibleBreeds } from './logic.js';
import { renderStats } from './stats.js';
import { loadBreeds } from './store.js';

const form = requireElement('#filters-form', HTMLFormElement);
const search = requireElement('#filter-q', HTMLInputElement);
const list = requireElement('#catalog-list', HTMLUListElement);
const template = requireElement('#card-template', HTMLTemplateElement);
const statsBox = requireElement('#stats', HTMLDListElement);
const statusLine = requireElement('#catalog-status', HTMLParagraphElement);

const breeds = loadBreeds();
const marks: CardMarks = { favorites: new Set(), hidden: new Set() };
let timer: number | undefined;

const resetFilters = (): void => {
  form.reset();
  search.focus();
};

const render = (): void => {
  window.clearTimeout(timer);
  const state = readFilterState(new FormData(form));
  const items = getVisibleBreeds(breeds, state).filter(({ id }) => !marks.hidden.has(id));
  renderCatalog(list, template, items, state.query, marks.favorites, resetFilters);
  renderStats(statsBox, items);
  statusLine.textContent = `Знайдено порід: ${items.length} з ${breeds.length}`;
};

form.addEventListener('input', (event) => {
  if (event.target !== search) return;
  window.clearTimeout(timer);
  timer = window.setTimeout(render, 300);
});
form.addEventListener('change', (event) => {
  if (event.target !== search) render();
});
form.addEventListener('submit', (event) => {
  event.preventDefault();
  render();
});
form.addEventListener('reset', () => {
  marks.hidden.clear();
  window.clearTimeout(timer);
  timer = window.setTimeout(render); // значення скидаються вже після події reset
});
list.addEventListener('click', (event) => {
  if (handleCatalogClick(event, list, marks)) render();
});

// запит із пошуку в шапці (index.html?q=...)
search.value = new URLSearchParams(location.search).get('q') ?? '';
render();