import { describe, expect, it } from 'vitest';
import { demoAttempts, getDemoAttempts, summarizeProgress, weeks } from './progress.js';

describe('My Progress demo', () => {
  it('separates latest from best and orders each quiz history newest first', () => {
    const { rows, completed, total, average } = summarizeProgress(weeks, demoAttempts);
    expect({ completed, total, average }).toEqual({ completed: 3, total: 6, average: 85 });
    expect(rows[1]).toMatchObject({ latest: 85, best: 95 });
    expect(rows[1].attempts.map(({ id }) => id)).toEqual(['w2-retake', 'w2-first']);
    expect(rows[3]).toMatchObject({ latest: null, best: null, attempts: [] });
  });

  it('shows no average for a new student and counts an earned zero as an attempt', () => {
    expect(summarizeProgress(weeks, getDemoAttempts('demo-new'))).toMatchObject({ completed: 0, average: null });
    const attempts = [{ week: 1, date: '2026-09-07', correct: 0, total: 10 }];
    expect(summarizeProgress(weeks, attempts)).toMatchObject({ completed: 1, average: 0 });
  });

  it('does not use an unknown sample selector as a student lookup', () => {
    expect(getDemoAttempts('unknown')).toBe(demoAttempts);
  });
});
