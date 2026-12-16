/**
 * The student "My Progress" summary: one row per course week, each carrying
 * that student's attempts at the week's quiz (newest first) plus the best and
 * latest score. The best score is the headline number, because that is what
 * students and the course team asked to see. Every retake is still listed so
 * the student can see their history.
 *
 * Shared by the server (`GET /api/progress`) and the sample-data preview at
 * /preview/my-progress/, so both render exactly the same shape. Pure, no I/O.
 *
 * @param {Array<{ number, title, open? }>} courseWeeks  in display order
 * @param {Array<{ id?, week, date, correct, total, percentage? }>} attempts
 */
export function summarizeProgress(courseWeeks, attempts) {
  const history = new Map();
  for (const attempt of attempts || []) {
    const week = Number(attempt.week);
    const total = Number(attempt.total) || 0;
    const correct = Number(attempt.correct) || 0;
    const percentage =
      attempt.percentage != null && attempt.percentage !== ''
        ? Number(attempt.percentage) || 0
        : total > 0
          ? Math.round((100 * correct) / total)
          : 0;
    const weekHistory = history.get(week) || [];
    weekHistory.push({ ...attempt, week, correct, total, percentage });
    history.set(week, weekHistory);
  }

  const rows = courseWeeks.map((week) => {
    const attempts = (history.get(week.number) || []).sort((a, b) =>
      String(b.date).localeCompare(String(a.date))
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
    ? Math.round(completed.reduce((sum, row) => sum + row.best, 0) / completed.length)
    : null;

  return { rows, completed: completed.length, total: rows.length, average };
}

/** "Week 3 Quiz — Mahatmyam" → "Mahatmyam": the card already says "Week 3". */
export function displayTitle(title) {
  const raw = String(title || '').trim();
  const stripped = raw.replace(/^week\s*\d+\s*(quiz)?\s*[—–:-]\s*/i, '').trim();
  return stripped || raw;
}

/**
 * Adapts the Sheet's Weeks + this member's Attempts rows to summarizeProgress.
 * Only weeks a student can actually reach count: PUBLISHED with at least one
 * question. A week's correct answers never leave this function. Only its
 * number, title and open/closed state do.
 */
export function buildStudentProgress(weeks, attempts, isOpen) {
  const courseWeeks = (weeks || [])
    .filter((w) => w.status === 'PUBLISHED' && Array.isArray(w.quiz) && w.quiz.length > 0)
    .sort((a, b) => a.weekNumber - b.weekNumber)
    .map((w) => ({ number: w.weekNumber, title: displayTitle(w.title), open: Boolean(isOpen?.(w)) }));

  const rows = (attempts || []).map((a) => ({
    id: String(a.id || ''),
    week: Number(a.weekNumber),
    date: String(a.submittedAt || ''),
    correct: a.correctCount,
    total: a.totalQuestions,
    percentage: a.percentage
  }));

  return summarizeProgress(courseWeeks, rows);
}
