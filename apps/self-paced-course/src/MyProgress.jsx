import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { LoaderCircle } from 'lucide-react';
import { api } from './api.js';
import ProgressView from './ProgressView.jsx';

/**
 * The student's "My Progress" page, embedded in an <iframe> on the Squarespace
 * course site. Identity arrives as ?sid=<Squarespace siteUserId>, exactly as
 * on the weekly quiz embed. Read-only.
 */
export default function MyProgress() {
  const [params] = useSearchParams();
  const sid = params.get('sid') || '';
  const [state, setState] = useState({ loading: true, error: '', data: null });
  const rootRef = useRef(null);

  useEffect(() => {
    api
      .get(`/api/progress?sid=${encodeURIComponent(sid)}`)
      .then((data) => setState({ loading: false, error: '', data }))
      .catch((error) => setState({ loading: false, error: error.message, data: null }));
  }, [sid]);

  // Report height to the parent Squarespace page so the iframe can grow.
  useLayoutEffect(() => {
    const post = () => {
      const h = rootRef.current?.scrollHeight;
      if (h) window.parent?.postMessage({ type: 'sbm-progress-height', height: h }, '*');
    };
    post();
    const ro = new ResizeObserver(post);
    if (rootRef.current) ro.observe(rootRef.current);
    return () => ro.disconnect();
  });

  let body;
  if (state.loading) {
    body = <div className="center-load"><LoaderCircle className="spin" size={24} /></div>;
  } else if (state.error || !state.data) {
    body = (
      <div className="mp-page">
        <div className="card">
          <p className="error" style={{ margin: 0 }}>{state.error || 'Your progress could not be loaded.'}</p>
        </div>
      </div>
    );
  } else {
    body = <ProgressView summary={state.data} firstName={state.data.firstName} />;
  }

  return <div className="mp-embed" ref={rootRef}>{body}</div>;
}
