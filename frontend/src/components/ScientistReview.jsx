import React, { useState } from 'react';
import { X, Save, CheckCircle } from 'lucide-react';

const ScientistReview = ({ data, onClose }) => {
  const [feedback, setFeedback] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = () => {
    // In a real app, this would send feedback to the backend to improve future generation
    setSubmitted(true);
    setTimeout(() => {
      onClose();
    }, 2000);
  };

  return (
    <div style={{
      position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
      background: 'rgba(0,0,0,0.7)',
      backdropFilter: 'blur(4px)',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      zIndex: 1000
    }}>
      <div className="glass-panel animate-fade-in" style={{
        width: '100%', maxWidth: '600px', padding: '32px', position: 'relative'
      }}>
        <button 
          onClick={onClose}
          style={{ position: 'absolute', top: '16px', right: '16px', background: 'transparent', border: 'none', color: 'var(--text-muted)', cursor: 'pointer' }}
        >
          <X size={24} />
        </button>

        {!submitted ? (
          <>
            <h2 style={{ fontSize: '24px', marginBottom: '16px' }}>Scientist Review</h2>
            <p style={{ color: 'var(--text-muted)', marginBottom: '24px' }}>
              Your feedback improves future generations. Please note any corrections or adjustments needed for this plan.
            </p>

            <textarea
              value={feedback}
              onChange={(e) => setFeedback(e.target.value)}
              placeholder="e.g. The blocking buffer should be 3% BSA instead of 1% to prevent cross-reactivity..."
              style={{
                width: '100%',
                height: '150px',
                padding: '16px',
                background: 'rgba(0,0,0,0.3)',
                border: '1px solid var(--panel-border)',
                borderRadius: '8px',
                color: 'white',
                fontFamily: 'inherit',
                resize: 'none',
                marginBottom: '24px'
              }}
            />

            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '12px' }}>
              <button className="btn btn-secondary" onClick={onClose}>Cancel</button>
              <button className="btn" onClick={handleSubmit} disabled={!feedback.trim()}>
                <Save size={18} /> Submit Feedback
              </button>
            </div>
          </>
        ) : (
          <div style={{ textAlign: 'center', padding: '40px 0' }}>
            <CheckCircle size={64} color="var(--accent)" style={{ margin: '0 auto 16px' }} />
            <h3 style={{ fontSize: '24px', marginBottom: '8px' }}>Feedback Saved</h3>
            <p style={{ color: 'var(--text-muted)' }}>This feedback will be used to improve future experiment plans.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default ScientistReview;
