import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

import { hasSeenWalkthrough } from '../utils/walkthroughStorage';
import StartPage from '../pages/StartPage';

/**
 * Renders the home route. If the user has never completed/skipped the walkthrough,
 * redirects to /walkthrough once so they see it only after installing the app.
 */
const HomeGate: React.FC = () => {
  const navigate = useNavigate();
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let cancelled = false;
    hasSeenWalkthrough().then((seen) => {
      if (cancelled) return;
      if (!seen) {
        navigate('/walkthrough', { replace: true });
        return;
      }
      setReady(true);
    });
    return () => {
      cancelled = true;
    };
  }, [navigate]);

  if (!ready) {
    return (
      <div className="page-container" style={{ justifyContent: 'center', alignItems: 'center' }}>
        <div style={{ opacity: 0.6 }}>Loading…</div>
      </div>
    );
  }

  return <StartPage />;
};

export default HomeGate;
