import { createRoot } from 'react-dom/client';
import { useState } from 'react';
import '../../src/styles.css';
import './preview.css';
import { getDemoAttempts, summarizeProgress, weeks } from './progress.js';

const dateLabel = new Intl.DateTimeFormat('en-US', {
  dateStyle: 'medium',
  timeZone: 'UTC'
});

function SampleProfile({ value, onChange }) {
  return (
    <label className="mp-profile">
      Sample profile
      <select value={value} onChange={(event) => onChange(event.target.value)}>
        <option value="demo-progress">Student with attempts</option>
        <option value="demo-new">Student just starting</option>
      </select>
    </label>
  );
}

function WeekCard({ week }) {
  const attempted = week.attempts.length > 0;
  return (
    <article className="mp-week">
      <div className="mp-week-header">
        <div>
          <p className="eyebrow">Week {week.number}</p>
          <h3>{week.title}</h3>
        </div>
        <span className={'mp-status' + (attempted ? ' mp-completed' : '')}>
          {attempted ? 'Attempted' : 'Not taken'}
        </span>
      </div>
      {attempted && (
        <>
          <dl className="mp-scores">
            <div><dt>Latest</dt><dd>{week.latest}%</dd></div>
            <div><dt>Best</dt><dd>{week.best}%</dd></div>
          </dl>
          <details>
            <summary>View {week.attempts.length} {week.attempts.length === 1 ? 'attempt' : 'attempts'}</summary>
            <ul className="mp-attempts" aria-label={'Week ' + week.number + ' attempt history'}>
              {week.attempts.map((attempt) => (
                <li key={attempt.id}>
                  <time dateTime={attempt.date}>{dateLabel.format(new Date(attempt.date))}</time>
                  <span>{attempt.correct}/{attempt.total} correct</span>
                  <strong>{attempt.percentage}%</strong>
                </li>
              ))}
            </ul>
          </details>
        </>
      )}
    </article>
  );
}

function MyProgress() {
  const [profile, setProfile] = useState('demo-progress');
  const { rows, completed, total, average } = summarizeProgress(weeks, getDemoAttempts(profile));

  return (
    <main className="mp-page">
      <header className="mp-hero">
        <div className="mp-topline">
          <p className="eyebrow">Srimad Bhagavatam · Self-paced course</p>
          <span className="mp-demo">Preview · sample data</span>
        </div>
        <h1>My Progress</h1>
        <p>See your weekly quiz scores and revisit past attempts.</p>
        <SampleProfile value={profile} onChange={setProfile} />
      </header>

      <section className="mp-overview" aria-label="Progress summary" aria-live="polite">
        <div className="mp-stat">
          <div className="mp-stat-label"><label htmlFor="mp-progress">Weeks attempted</label><strong>{completed} of {total}</strong></div>
          <progress id="mp-progress" max={total || 1} value={completed}>{completed} of {total}</progress>
        </div>
        <div className="mp-stat">
          <div className="mp-stat-label"><span>Quiz average</span><strong>{average == null ? '—' : average + '%'}</strong></div>
          <p>Latest score per attempted week. Not a course grade.</p>
        </div>
      </section>

      <section aria-labelledby="mp-weeks-title">
        <h2 id="mp-weeks-title">Weekly quizzes</h2>
        {completed === 0 && <p className="mp-empty">No quiz attempts yet. Your scores and retakes will show up here after your first quiz.</p>}
        <div className="mp-weeks" key={profile}>
          {rows.map((week) => <WeekCard key={week.number} week={week} />)}
        </div>
      </section>
    </main>
  );
}

createRoot(document.getElementById('root')).render(<MyProgress />);
