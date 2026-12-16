import { describe, expect, it } from 'vitest';
import { demoAttempts, getDemoAttempts, summarizeProgress, weeks } from './progress.js';

describe('My Progress sample data', () => {
  it('summarizes the demo student with best scores leading the average', () => {
    const { rows, completed, total, average } = summarizeProgress(weeks, demoAttempts);
    // Best per attempted week: 90, 95, 80.
    expect({ completed, total, average }).toEqual({ completed: 3, total: 6, average: 88 });
    expect(rows[1]).toMatchObject({ latest: 85, best: 95 });
    expect(rows[1].attempts.map(({ id }) => id)).toEqual(['w2-retake', 'w2-first']);
  });

  it('shows no average for a new student', () => {
    expect(summarizeProgress(weeks, getDemoAttempts('demo-new'))).toMatchObject({ completed: 0, average: null });
  });
});
