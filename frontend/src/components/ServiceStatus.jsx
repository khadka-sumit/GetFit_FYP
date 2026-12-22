import { useEffect, useState } from 'react';
import { checkService, healthChecks } from '../services/healthApi.js';

export default function ServiceStatus() {
  const [results, setResults] = useState(null);
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    const request = new AbortController();

    Promise.allSettled(healthChecks.map(({ path }) => checkService(path, request.signal)))
      .then((responses) => {
        if (!request.signal.aborted) {
          setResults(responses.map((response) => response.status === 'fulfilled' && response.value));
        }
      });

    return () => request.abort();
  }, [attempt]);

  return (
    <section className="status-panel" aria-labelledby="status-title">
      <h2 id="status-title">Development services</h2>
      <ul className="status-list" aria-live="polite">
        {healthChecks.map(({ name }, index) => (
          <li key={name}>
            <span>{name}</span>
            <span className={results?.[index] ? 'online' : undefined}>
              {results === null ? 'Checking…' : results[index] ? 'Online' : 'Unavailable'}
            </span>
          </li>
        ))}
      </ul>
      <button type="button" onClick={() => { setResults(null); setAttempt(attempt + 1); }}>
        Check again
      </button>
    </section>
  );
}
