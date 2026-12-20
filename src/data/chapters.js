import { CHAPTERS_1_3 } from './chapters-1-3.js';
import { CHAPTERS_4_8 } from './chapters-4-8.js';

export const CHAPTERS = [...CHAPTERS_1_3, ...CHAPTERS_4_8];

export function getChapterById(id) {
  return CHAPTERS.find((c) => c.id === Number(id)) || CHAPTERS[0];
}
