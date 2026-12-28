import { useEffect, useState } from 'react';
import { initAnalytics } from '../analytics';

const consentKey = 'analytics-consent';

export default function AnalyticsConsent() {
  const [choice, setChoice] = useState(() => localStorage.getItem(consentKey));

  useEffect(() => {
    if (choice === 'accepted') initAnalytics();
  }, [choice]);

  const saveChoice = (accepted: boolean) => {
    localStorage.setItem(consentKey, accepted ? 'accepted' : 'declined');
    setChoice(accepted ? 'accepted' : 'declined');
    if (accepted) window.dispatchEvent(new Event('analytics-consent-updated'));
  };

  if (choice) {
    return null;
  }

  return (
    <aside
      role="dialog"
      aria-label="Analytics consent"
      className="fixed bottom-4 left-4 right-4 z-[70] mx-auto max-w-xl border-2 border-black bg-panel p-4 shadow-[6px_6px_0_rgba(24,24,27,.35)] md:right-4 md:left-auto"
    >
      <p className="text-sm leading-relaxed">
        This website uses Google Analytics to understand visits and improve the portfolio. Analytics
        is optional.
      </p>
      <div className="mt-4 flex gap-3">
        <button type="button" className="btn btn-primary" onClick={() => saveChoice(true)}>
          Accept
        </button>
        <button type="button" className="btn" onClick={() => saveChoice(false)}>
          Decline
        </button>
      </div>
    </aside>
  );
}
