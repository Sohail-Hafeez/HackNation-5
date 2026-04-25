import React, { useState } from 'react';
import { ClipboardList, Package, DollarSign, Calendar, Activity, Loader2, MessageSquare } from 'lucide-react';
import ScientistReview from './ScientistReview';

const ExperimentPlan = ({ loading, data }) => {
  const [activeTab, setActiveTab] = useState('protocol');
  const [reviewOpen, setReviewOpen] = useState(false);

  if (loading) {
    return (
      <div className="glass-panel animate-fade-in" style={{ padding: '60px', textAlign: 'center', maxWidth: '800px', margin: '40px auto' }}>
        <Loader2 className="loading-pulse" size={64} color="var(--primary)" style={{ margin: '0 auto 24px' }} />
        <h3 className="text-gradient" style={{ fontSize: '24px', marginBottom: '16px' }}>Generating Operational Plan...</h3>
        <p style={{ color: 'var(--text-muted)' }}>Synthesizing protocols, estimating costs, and mapping timelines.</p>
      </div>
    );
  }

  if (!data) return null;

  const tabs = [
    { id: 'protocol', label: 'Protocol', icon: <ClipboardList size={18} /> },
    { id: 'materials', label: 'Materials', icon: <Package size={18} /> },
    { id: 'budget', label: 'Budget', icon: <DollarSign size={18} /> },
    { id: 'timeline', label: 'Timeline', icon: <Calendar size={18} /> },
    { id: 'validation', label: 'Validation', icon: <Activity size={18} /> }
  ];

  return (
    <div className="animate-fade-in" style={{ maxWidth: '1000px', margin: '40px auto' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
        <h2 style={{ fontSize: '28px', fontWeight: 700 }}>Experiment Plan</h2>
        <button className="btn btn-secondary" onClick={() => setReviewOpen(true)}>
          <MessageSquare size={18} /> Expert Review
        </button>
      </div>

      <div className="glass-panel" style={{ display: 'flex', overflow: 'hidden' }}>
        {/* Sidebar Tabs */}
        <div style={{ width: '250px', background: 'rgba(0,0,0,0.2)', borderRight: '1px solid var(--panel-border)' }}>
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              style={{
                width: '100%',
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                padding: '20px 24px',
                background: activeTab === tab.id ? 'rgba(59, 130, 246, 0.1)' : 'transparent',
                border: 'none',
                borderLeft: activeTab === tab.id ? '4px solid var(--primary)' : '4px solid transparent',
                color: activeTab === tab.id ? 'var(--text-main)' : 'var(--text-muted)',
                cursor: 'pointer',
                textAlign: 'left',
                fontSize: '16px',
                fontWeight: activeTab === tab.id ? 600 : 400,
                transition: 'all 0.2s'
              }}
            >
              {React.cloneElement(tab.icon, { color: activeTab === tab.id ? 'var(--primary)' : 'var(--text-muted)' })}
              {tab.label}
            </button>
          ))}
        </div>

        {/* Content Area */}
        <div style={{ flex: 1, padding: '40px' }}>
          {activeTab === 'protocol' && (
            <div className="animate-fade-in">
              <h3 style={{ marginBottom: '24px', fontSize: '20px', color: 'var(--primary)' }}>Step-by-Step Methodology</h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                {data.protocol.map((step, idx) => (
                  <div key={idx} style={{ display: 'flex', gap: '16px' }}>
                    <div style={{ background: 'var(--primary)', color: 'white', width: '32px', height: '32px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold', flexShrink: 0 }}>
                      {step.step}
                    </div>
                    <div>
                      <h4 style={{ fontSize: '18px', marginBottom: '4px' }}>{step.title}</h4>
                      <p style={{ color: 'var(--text-muted)', lineHeight: '1.6' }}>{step.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'materials' && (
            <div className="animate-fade-in">
              <h3 style={{ marginBottom: '24px', fontSize: '20px', color: 'var(--primary)' }}>Materials & Supply Chain</h3>
              <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                <thead>
                  <tr style={{ borderBottom: '1px solid var(--panel-border)', textAlign: 'left' }}>
                    <th style={{ padding: '12px', color: 'var(--text-muted)' }}>Item Name</th>
                    <th style={{ padding: '12px', color: 'var(--text-muted)' }}>Catalog #</th>
                    <th style={{ padding: '12px', color: 'var(--text-muted)' }}>Supplier</th>
                  </tr>
                </thead>
                <tbody>
                  {data.materials.map((item, idx) => (
                    <tr key={idx} style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                      <td style={{ padding: '16px 12px', fontWeight: 500 }}>{item.name}</td>
                      <td style={{ padding: '16px 12px', color: 'var(--text-muted)' }}>{item.cat}</td>
                      <td style={{ padding: '16px 12px' }}>{item.supplier}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {activeTab === 'budget' && (
            <div className="animate-fade-in">
              <h3 style={{ marginBottom: '24px', fontSize: '20px', color: 'var(--primary)' }}>Estimated Budget</h3>
              <div style={{ background: 'rgba(0,0,0,0.2)', borderRadius: '12px', overflow: 'hidden' }}>
                {data.budget.map((item, idx) => (
                  <div key={idx} style={{ 
                    display: 'flex', 
                    justifyContent: 'space-between', 
                    padding: '20px',
                    borderBottom: idx === data.budget.length - 1 ? 'none' : '1px solid var(--panel-border)',
                    background: item.isTotal ? 'rgba(59, 130, 246, 0.1)' : 'transparent',
                    fontWeight: item.isTotal ? 'bold' : 'normal',
                    fontSize: item.isTotal ? '18px' : '16px'
                  }}>
                    <span>{item.item}</span>
                    <span style={{ color: item.isTotal ? 'var(--accent)' : 'inherit' }}>{item.cost}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'timeline' && (
            <div className="animate-fade-in">
              <h3 style={{ marginBottom: '24px', fontSize: '20px', color: 'var(--primary)' }}>Project Timeline</h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', position: 'relative' }}>
                <div style={{ position: 'absolute', left: '16px', top: '16px', bottom: '16px', width: '2px', background: 'var(--panel-border)' }} />
                {data.timeline.map((item, idx) => (
                  <div key={idx} style={{ display: 'flex', gap: '24px', position: 'relative' }}>
                    <div style={{ width: '12px', height: '12px', borderRadius: '50%', background: 'var(--primary)', position: 'absolute', left: '11px', top: '6px' }} />
                    <div style={{ paddingLeft: '40px' }}>
                      <span style={{ display: 'inline-block', padding: '4px 12px', background: 'rgba(255,255,255,0.1)', borderRadius: '20px', fontSize: '12px', marginBottom: '8px' }}>
                        {item.phase}
                      </span>
                      <h4 style={{ fontSize: '16px', fontWeight: 500 }}>{item.task}</h4>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'validation' && (
            <div className="animate-fade-in">
              <h3 style={{ marginBottom: '24px', fontSize: '20px', color: 'var(--primary)' }}>Validation Approach</h3>
              <div style={{ padding: '24px', background: 'rgba(16, 185, 129, 0.1)', borderRadius: '12px', border: '1px solid var(--accent-glow)' }}>
                <Activity color="var(--accent)" size={32} style={{ marginBottom: '16px' }} />
                <p style={{ fontSize: '18px', lineHeight: '1.6', color: 'var(--text-main)' }}>
                  {data.validation}
                </p>
              </div>
            </div>
          )}
        </div>
      </div>

      {reviewOpen && (
        <ScientistReview data={data} onClose={() => setReviewOpen(false)} />
      )}
    </div>
  );
};

export default ExperimentPlan;
