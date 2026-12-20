import { CH1_2 } from './ch1-2.js?v=20261220c';
import { CH3_4 } from './ch3-4.js?v=20261220c';
import { CH5_6 } from './ch5-6.js?v=20261220c';
import { CH7_8 } from './ch7-8.js?v=20261220c';

export const CHAPTERS = [...CH1_2, ...CH3_4, ...CH5_6, ...CH7_8];

export function getChapterById(id) {
  return CHAPTERS.find((c) => c.id === Number(id)) || CHAPTERS[0];
}
