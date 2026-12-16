import { createRoot } from 'react-dom/client';
import { useState } from 'react';
import '../../src/styles.css';
import ProgressView from '../../src/ProgressView.jsx';
import { getDemoAttempts, summarizeProgress, weeks } from './progress.js';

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

function Preview() {
  const [profile, setProfile] = useState('demo-progress');
  return (
    <ProgressView
      key={profile}
      summary={summarizeProgress(weeks, getDemoAttempts(profile))}
      banner={<span className="mp-demo">Preview · sample data</span>}
      controls={<SampleProfile value={profile} onChange={setProfile} />}
    />
  );
}

createRoot(document.getElementById('root')).render(<Preview />);
