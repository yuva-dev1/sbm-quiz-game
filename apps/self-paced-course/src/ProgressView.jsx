import './myProgress.css';

const dateLabel = new Intl.DateTimeFormat('en-US', { dateStyle: 'medium' });

function formatDate(value) {
  const d = new Date(value);
  return Number.isNaN(d.getTime()) ? '' : dateLabel.format(d);
}

function plural(n, word) {
  return `${n} ${word}${n === 1 ? '' : 's'}`;
}

function WeekCard({ week }) {
  const attempted = week.attempts.length > 0;
  let status = 'Not taken yet';
  if (attempted) status = 'Completed';
  else if (week.open === false) status = 'Not taken · closed';

  return (
    <article className="mp-week">
      <div className="mp-week-header">
        <div>
          <p className="eyebrow">Week {week.number}</p>
          <h3>{week.title}</h3>
        </div>
        <span className={'mp-status' + (attempted ? ' mp-completed' : '')}>{status}</span>
      </div>
      {attempted && (
        <>
          <dl className="mp-scores">
            <div className="mp-best"><dt>Best score</dt><dd>{week.best}%</dd></div>
            <div><dt>Attempts</dt><dd>{week.attempts.length}</dd></div>
            {week.attempts.length > 1 && (
              <div><dt>Latest</dt><dd>{week.latest}%</dd></div>
            )}
          </dl>
          <details>
            <summary>View {plural(week.attempts.length, 'attempt')}</summary>
            <ul className="mp-attempts" aria-label={`Week ${week.number} attempt history`}>
              {week.attempts.map((attempt, i) => (
                <li key={attempt.id || i}>
                  <time dateTime={attempt.date}>{formatDate(attempt.date)}</time>
                  <span>{attempt.correct}/{attempt.total} correct</span>
                  <strong>
                    {attempt.percentage}%
                    {attempt.percentage === week.best && <span className="mp-best-tag">Best</span>}
                  </strong>
                </li>
              ))}
            </ul>
          </details>
        </>
      )}
    </article>
  );
}

/**
 * The My Progress layout. Pure presentation over summarizeProgress()'s output
 * (server/progress.js), shared by the real /progress page and the sample-data
 * preview. `banner` and `controls` slot in preview-only bits.
 */
export default function ProgressView({ summary, firstName, banner, controls }) {
  const { rows, completed, total, average } = summary;

  return (
    <main className="mp-page">
      <header className="mp-hero">
        <div className="mp-topline">
          <p className="eyebrow">Srimad Bhagavatam · Self-paced course</p>
          {banner}
        </div>
        <h1>My Progress</h1>
        <p>
          {firstName ? `Welcome back, ${firstName}. ` : ''}
          Your quiz scores for every week of the course, all in one place.
        </p>
        {controls}
      </header>

      <section className="mp-overview" aria-label="Progress summary" aria-live="polite">
        <div className="mp-stat">
          <div className="mp-stat-label">
            <label htmlFor="mp-progress">Quizzes completed</label>
            <strong>{completed} of {total}</strong>
          </div>
          <progress id="mp-progress" max={total || 1} value={completed}>{completed} of {total}</progress>
        </div>
        <div className="mp-stat">
          <div className="mp-stat-label">
            <span>Average best score</span>
            <strong>{average == null ? '—' : `${average}%`}</strong>
          </div>
          <p>Your best attempt on each quiz you&rsquo;ve taken.</p>
        </div>
      </section>

      <section aria-labelledby="mp-weeks-title">
        <h2 id="mp-weeks-title">Weekly quizzes</h2>
        {total === 0 && <p className="mp-empty">No quizzes have been published yet.</p>}
        {total > 0 && completed === 0 && (
          <p className="mp-empty">No quiz attempts yet. Your scores will show up here after your first quiz.</p>
        )}
        <div className="mp-weeks">
          {rows.map((week) => <WeekCard key={week.number} week={week} />)}
        </div>
      </section>
    </main>
  );
}
