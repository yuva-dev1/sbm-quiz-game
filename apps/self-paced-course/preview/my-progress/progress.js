export const weeks = [
  { number: 1, title: 'Introduction to Srimad Bhagavatam' },
  { number: 2, title: 'The questions of the sages' },
  { number: 3, title: 'The path of devotion' },
  { number: 4, title: 'Remembering Bhagavan' },
  { number: 5, title: 'Lessons from the devotees' },
  { number: 6, title: 'Putting the teachings into practice' }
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

export function summarizeProgress(courseWeeks, attempts) {
  const history = new Map();
  for (const attempt of attempts) {
    const weekHistory = history.get(attempt.week) || [];
    weekHistory.push({ ...attempt, percentage: Math.round(100 * attempt.correct / attempt.total) });
    history.set(attempt.week, weekHistory);
  }

  // Mirror the original CourseHome/Results layout, with latest and best
  // kept separately so a lower-scoring retake is visible.
  const rows = courseWeeks.map((week) => {
    const attempts = (history.get(week.number) || []).sort((a, b) =>
      b.date.localeCompare(a.date)
    );
    return {
      ...week,
      attempts,
      latest: attempts[0]?.percentage ?? null,
      best: attempts.length ? Math.max(...attempts.map(({ percentage }) => percentage)) : null
    };
  });
  const completed = rows.filter((row) => row.attempts.length);
  const average = completed.length
    ? Math.round(completed.reduce((sum, row) => sum + row.latest, 0) / completed.length)
    : null;

  return { rows, completed: completed.length, total: rows.length, average };
}
