import { renderDetails } from './details.js';
import { requireElement } from './dom.js';
import { lookupItem } from './logic.js';
import { loadBreeds } from './store.js';

const id = new URLSearchParams(location.search).get('id');

renderDetails(
  {
    heading: requireElement('#details-title', HTMLHeadingElement),
    crumb: requireElement('#details-crumb', HTMLLIElement),
    content: requireElement('#details-content', HTMLDivElement),
    missing: requireElement('#details-missing', HTMLParagraphElement),
  },
  lookupItem(loadBreeds(), id),
);