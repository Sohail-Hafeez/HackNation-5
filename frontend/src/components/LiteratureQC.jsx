import React from 'react';
import { CheckCircle2, AlertTriangle, BookOpen, ExternalLink, Loader2 } from 'lucide-react';

const LiteratureQC = ({ loading, data, onContinue }) => {
  if (loading) {
    return (
      <div className="glass-panel animate-fade-in" style={{ padding: '40px', textAlign: 'center', maxWidth: '600px', margin: '40px auto' }}>
        <Loader2 className="loading-pulse" size={48} color="var(--primary)" style={{ margin: '0 auto 24px' }} />
        <h3 style={{ fontSize: '20px', marginBottom: '8px' }}>Performing Literature QC...</h3>
        <p style={{ color: 'var(--text-muted)' }}>Checking protocols.io, Nature Protocols, and semantic scholar for exact matches.</p>
      </div>
    );
  }

  if (!data) return null;

  const isSimilar = data.signal.includes('similar') || data.signal.includes('match');
  const icon = isSimilar ? <AlertTriangle color="var(--warning)" size={32} /> : <CheckCircle2 color="var(--accent)" size={32} />;

  return (
    <div className="glass-panel animate-fade-in" style={{ padding: '32px', maxWidth: '800px', margin: '40px auto' }}>
      <div style={{ display: 'flex', alignItems: 'flex-start', gap: '20px', marginBottom: '32px' }}>
        <div style={{ background: isSimilar ? 'rgba(245, 158, 11, 0.1)' : 'rgba(16, 185, 129, 0.1)', padding: '16px', borderRadius: '50%' }}>
          {icon}
        </div>
        <div>
          <h2 style={{ fontSize: '24px', marginBottom: '8px' }}>Literature QC Result</h2>
          <p style={{ fontSize: '18px', color: isSimilar ? 'var(--warning)' : 'var(--accent)', fontWeight: 600, textTransform: 'capitalize' }}>
            Signal: {data.signal}
          </p>
        </div>
      </div>

      {data.references && data.references.length > 0 && (
        <div style={{ background: 'rgba(0,0,0,0.2)', padding: '24px', borderRadius: '12px', marginBottom: '32px' }}>
          <h4 style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '16px', color: 'var(--text-muted)' }}>
            <BookOpen size={18} /> Relevant References Found
          </h4>
          <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {data.references.map((ref, idx) => (
              <li key={idx} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px', background: 'var(--panel-bg)', borderRadius: '8px', border: '1px solid var(--panel-border)' }}>
                <div>
                  <p style={{ fontWeight: 500, marginBottom: '4px' }}>{ref.title}</p>
                  <p style={{ fontSize: '12px', color: 'var(--text-muted)' }}>{ref.source}</p>
                </div>
                <a href={ref.url} style={{ color: 'var(--primary)', display: 'flex', alignItems: 'center', gap: '4px', textDecoration: 'none', fontSize: '14px' }}>
                  View <ExternalLink size={14} />
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}

      <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
        <button className="btn" onClick={onContinue}>
          Acknowledge & Generate Full Plan <CheckCircle2 size={18} />
        </button>
      </div>
    </div>
  );
};

export default LiteratureQC;
