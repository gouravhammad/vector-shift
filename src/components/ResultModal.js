import { useEffect } from 'react';

export const ResultModal = ({ isOpen, onClose, type, data }) => {
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const isSuccess = type === 'success';
  const isDag = data?.is_dag;

  return (
    <div className="modal-overlay" onClick={onClose} role="presentation">
      <div
        className={`result-modal ${isSuccess ? 'result-modal--success' : 'result-modal--error'}`}
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-labelledby="result-modal-title"
      >
        <button
          type="button"
          className="result-modal-close"
          onClick={onClose}
          aria-label="Close"
        >
          ×
        </button>

        <div className="result-modal-icon">
          {isSuccess ? (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M9 12l2 2 4-4" />
              <circle cx="12" cy="12" r="10" />
            </svg>
          ) : (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="12" cy="12" r="10" />
              <line x1="12" y1="8" x2="12" y2="12" />
              <line x1="12" y1="16" x2="12.01" y2="16" />
            </svg>
          )}
        </div>

        <h2 id="result-modal-title" className="result-modal-title">
          {isSuccess ? 'Pipeline Analysis Complete' : 'Submission Failed'}
        </h2>

        <p className="result-modal-subtitle">
          {isSuccess
            ? 'Your pipeline was parsed successfully.'
            : 'We could not analyze your pipeline.'}
        </p>

        {isSuccess ? (
          <div className="result-modal-stats">
            <div className="result-stat">
              <span className="result-stat-value">{data.num_nodes}</span>
              <span className="result-stat-label">Nodes</span>
            </div>
            <div className="result-stat">
              <span className="result-stat-value">{data.num_edges}</span>
              <span className="result-stat-label">Edges</span>
            </div>
            <div className={`result-stat result-stat--dag ${isDag ? 'valid' : 'invalid'}`}>
              <span className="result-stat-value">{isDag ? '✓' : '✗'}</span>
              <span className="result-stat-label">{isDag ? 'Valid DAG' : 'Not a DAG'}</span>
            </div>
          </div>
        ) : (
          <div className="result-modal-error">
            <p className="result-modal-error-message">{data?.message}</p>
            {data?.hint && <p className="result-modal-error-hint">{data.hint}</p>}
          </div>
        )}

        {isSuccess && !isDag && (
          <div className="result-modal-warning">
            This pipeline contains a cycle. Remove circular connections to make it a valid DAG.
          </div>
        )}

        <button type="button" className="result-modal-button" onClick={onClose}>
          {isSuccess ? 'Got it' : 'Close'}
        </button>
      </div>
    </div>
  );
};
