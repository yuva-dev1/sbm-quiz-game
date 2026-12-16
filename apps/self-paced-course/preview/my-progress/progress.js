export { summarizeProgress } from '../../server/progress.js';

export const weeks = [
  { number: 1, title: 'Introduction to Srimad Bhagavatam', open: true },
  { number: 2, title: 'The questions of the sages', open: true },
  { number: 3, title: 'The path of devotion', open: true },
  { number: 4, title: 'Remembering Bhagavan', open: true },
  { number: 5, title: 'Lessons from the devotees', open: false },
  { number: 6, title: 'Putting the teachings into practice', open: true }
];

export const demoAttempts = [
  { id: 'w1-first', week: 1, date: '2026-09-07', correct: 7, total: 10 },
  { id: 'w1-retake', week: 1, date: '2026-09-10', correct: 9, total: 10 },
  { id: 'w2-first', week: 2, date: '2026-09-14', correct: 19, total: 20 },
  { id: 'w2-retake', week: 2, date: '2026-09-17', correct: 17, total: 20 },
  { id: 'w3-first', week: 3, date: '2026-09-23', correct: 8, total: 10 }
];

export function getDemoAttempts(member) {
  return member === 'demo-new' ? [] : demoAttempts;
}
