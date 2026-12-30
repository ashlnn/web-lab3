import { createElement } from './dom.js';

export const createHighlightedText = (text: string, query: string): (string | HTMLElement)[] => {
  const q = query.trim().toLocaleLowerCase('uk');
  const start = q ? text.toLocaleLowerCase('uk').indexOf(q) : -1;
  if (start < 0) return [text];
  const end = start + q.length;
  return [text.slice(0, start), createElement('mark', text.slice(start, end)), text.slice(end)];
};