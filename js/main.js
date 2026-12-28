import { breeds } from './data.js';
import { getVisibleBreeds, getStats } from './catalog.js';

const form = document.querySelector('#filters-form');
const list = document.querySelector('#catalog-list');
const statsBox = document.querySelector('#stats');
const statusLine = document.querySelector('#catalog-status');
const sizeNames = { small: 'Маленька порода', medium: 'Середня порода', large: 'Велика порода' };

const state = { query: '', size: 'all', hypoallergenic: false, sort: 'name' };

const el = (tag, props = {}, ...children) => {
  const node = Object.assign(document.createElement(tag), props);
  node.append(...children);
  return node;
};

function debounce(fn, delay = 300) {
  let timer;
  const debounced = (...args) => {
    clearTimeout(timer);
    timer = setTimeout(() => fn(...args), delay);
  };
  debounced.cancel = () => clearTimeout(timer);
  return debounced;
}

// Повертає масив вузлів, де знайдений фрагмент обгорнуто в <mark>
function highlight(text, query) {
  const q = query.trim().toLocaleLowerCase('uk');
  const start = q ? text.toLocaleLowerCase('uk').indexOf(q) : -1;
  if (start < 0) return [text];
  const end = start + q.length;
  return [text.slice(0, start), el('mark', { textContent: text.slice(start, end) }), text.slice(end)];
}

function createCard(breed) {
  const url = `details.html?breed=${breed.id}`;
  const image = el('img', {
    className: 'card__image',
    src: breed.photo ? `images/${breed.id}-300.jpg` : 'images/placeholder.svg',
    width: 300,
    height: 225,
    alt: breed.photo ? `Фото породи ${breed.name}` : `Фото породи ${breed.name} ще не додано`,
    loading: 'lazy',
  });
  if (breed.photo) {
    image.srcset = `images/${breed.id}-300.jpg 300w, images/${breed.id}-600.jpg 600w`;
    image.sizes = '(max-width: 40rem) 90vw, 360px';
  }
  const link = el('a', { className: 'card__link', href: url, textContent: 'Детальніше' });
  link.setAttribute('aria-label', `Детальніше про породу ${breed.name}`);
  const badge = el('p', { className: 'badge', textContent: sizeNames[breed.size] });
  badge.dataset.size = breed.size;

  const card = el('article', { className: 'card' },
    el('h3', { className: 'card__title' }, el('a', { href: url }, ...highlight(breed.name, state.query))),
    image,
    badge,
    el('p', { className: 'card__text', textContent: breed.character }),
    el('footer', { className: 'card__footer' },
      el('p', { className: 'card__weight', textContent: `Середня вага: ${breed.weight} кг` }),
      el('p', { textContent: `Тривалість життя: ${breed.life} р.` }),
      el('p', {
        className: `card__state card__state--${breed.hypoallergenic ? 'yes' : 'no'}`,
        textContent: breed.hypoallergenic ? 'Гіпоалергенна' : 'Не гіпоалергенна',
      }),
      link));
  card.dataset.hypoallergenic = breed.hypoallergenic;
  return el('li', { className: 'catalog__item' }, card);
}

function createEmptyState() {
  const message = state.query.trim()
    ? `За запитом «${state.query.trim()}» нічого не знайдено.`
    : 'За обраними фільтрами нічого не знайдено.';
  const button = el('button', { type: 'button', className: 'button button--primary', textContent: 'Скинути фільтри' });
  button.addEventListener('click', () => {
    form.reset();
    form.elements.q.focus();
  });
  return el('li', { className: 'catalog__empty' }, el('p', { textContent: message }), button);
}

function renderStats(items) {
  const s = getStats(items);
  const describe = (b) => (b ? `${b.name} (${b.weight} кг)` : '—');
  const entries = [
    ['Середня вага', s.count ? `${s.averageWeight.toFixed(1)} кг` : '—'],
    ['Найлегша', describe(s.lightest)],
    ['Найважча', describe(s.heaviest)],
    ['Гіпоалергенних', s.hypoallergenic],
    ['За розмірними групами', `маленьких: ${s.sizes.small}, середніх: ${s.sizes.medium}, великих: ${s.sizes.large}`],
  ];
  statsBox.replaceChildren(...entries.map(([term, value]) =>
    el('div', {}, el('dt', { textContent: term }), el('dd', { textContent: value }))));
}

function render() {
  const items = getVisibleBreeds(breeds, state);
  list.replaceChildren(...(items.length ? items.map(createCard) : [createEmptyState()]));
  renderStats(items);
  statusLine.textContent = `Знайдено порід: ${items.length} з ${breeds.length}`;
}

function update() {
  const data = new FormData(form);
  Object.assign(state, {
    query: data.get('q'),
    size: data.get('size'),
    sort: data.get('sort'),
    hypoallergenic: data.has('feature'),
  });
  render();
}

const delayedUpdate = debounce(update);

form.addEventListener('input', (event) => {
  if (event.target.name === 'q') delayedUpdate();
});
form.addEventListener('change', (event) => {
  if (event.target.name !== 'q') update();
});
form.addEventListener('submit', (event) => {
  event.preventDefault();
  delayedUpdate.cancel();
  update();
});
form.addEventListener('reset', () => {
  delayedUpdate.cancel();
  setTimeout(update); // значення полів скидаються вже після події reset
});

// запит із пошуку в шапці (index.html?q=...)
form.elements.q.value = new URLSearchParams(location.search).get('q') ?? '';
update();