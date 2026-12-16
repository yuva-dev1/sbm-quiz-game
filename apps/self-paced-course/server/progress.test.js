import { describe, expect, it } from 'vitest';
import { buildStudentProgress, displayTitle, summarizeProgress } from './progress.js';

const weeks = [
  { number: 1, title: 'One' },
  { number: 2, title: 'Two' },
  { number: 3, title: 'Three' }
];

describe('summarizeProgress', () => {
  it('keeps every attempt newest first, with best and latest separate', () => {
    const { rows } = summarizeProgress(weeks, [
      { id: 'a', week: 1, date: '2026-09-01T10:00:00Z', correct: 4, total: 10, percentage: 40 },
      { id: 'b', week: 1, date: '2026-09-03T10:00:00Z', correct: 7, total: 10, percentage: 70 },
      { id: 'c', week: 1, date: '2026-09-02T10:00:00Z', correct: 9, total: 10, percentage: 90 }
    ]);
    expect(rows[0].attempts.map((a) => a.id)).toEqual(['b', 'c', 'a']);
    expect(rows[0]).toMatchObject({ best: 90, latest: 70 });
    expect(rows[1]).toMatchObject({ best: null, latest: null, attempts: [] });
  });

  it('averages the best score of each attempted week only', () => {
    const result = summarizeProgress(weeks, [
      { week: 1, date: '2026-09-01', correct: 5, total: 10, percentage: 50 },
      { week: 1, date: '2026-09-02', correct: 9, total: 10, percentage: 90 },
      { week: 3, date: '2026-09-05', correct: 7, total: 10, percentage: 70 }
    ]);
    expect(result).toMatchObject({ completed: 2, total: 3, average: 80 });
  });

  it('computes a percentage when none is stored and counts an earned zero', () => {
    const result = summarizeProgress(weeks, [{ week: 2, date: '2026-09-01', correct: 0, total: 8 }]);
    expect(result.rows[1]).toMatchObject({ best: 0, latest: 0 });
    expect(result).toMatchObject({ completed: 1, average: 0 });
  });

  it('ignores attempts for weeks not in the course list', () => {
    const result = summarizeProgress(weeks, [{ week: 9, date: '2026-09-01', correct: 1, total: 1 }]);
    expect(result).toMatchObject({ completed: 0, average: null });
  });
});

describe('buildStudentProgress', () => {
  const sheetWeeks = [
    { weekNumber: 2, title: 'Two', status: 'PUBLISHED', quiz: [{ correctChoices: ['x'] }], responsesOpen: true },
    { weekNumber: 1, title: 'One', status: 'PUBLISHED', quiz: [{ correctChoices: ['y'] }], responsesOpen: false },
    { weekNumber: 3, title: 'Draft', status: 'DRAFT', quiz: [{}] },
    { weekNumber: 4, title: 'No quiz yet', status: 'PUBLISHED', quiz: [] }
  ];

  it('lists only reachable weeks, in order, without leaking quiz content', () => {
    const { rows } = buildStudentProgress(sheetWeeks, [], (w) => w.responsesOpen);
    expect(rows.map((r) => [r.number, r.title, r.open])).toEqual([
      [1, 'One', false],
      [2, 'Two', true]
    ]);
    expect(JSON.stringify(rows)).not.toContain('correctChoices');
  });

  it('maps Sheet attempt rows onto the summary', () => {
    const { rows, average } = buildStudentProgress(sheetWeeks, [
      { id: 'x', weekNumber: '2', submittedAt: '2026-09-04T00:00:00Z', correctCount: 3, totalQuestions: 4, percentage: 75 }
    ]);
    expect(rows[1].attempts).toEqual([
      { id: 'x', week: 2, date: '2026-09-04T00:00:00Z', correct: 3, total: 4, percentage: 75 }
    ]);
    expect(average).toBe(75);
  });
});

describe('displayTitle', () => {
  it('drops a redundant "Week N Quiz —" prefix but keeps everything else', () => {
    expect(displayTitle('Week 3 Quiz — Srimad Bhagavata Mahatmyam')).toBe('Srimad Bhagavata Mahatmyam');
    expect(displayTitle('Week 12: Canto 2')).toBe('Canto 2');
    expect(displayTitle('The path of devotion')).toBe('The path of devotion');
    expect(displayTitle('Week 4 Quiz')).toBe('Week 4 Quiz');
  });
});
