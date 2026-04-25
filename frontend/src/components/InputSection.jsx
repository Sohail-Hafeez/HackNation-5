import React, { useState } from 'react';
import { Sparkles, ArrowRight } from 'lucide-react';

const sampleInputs = [
  {
    category: "Diagnostics",
    short: "Fast blood test for inflammation without lab equipment",
    full: "A paper-based electrochemical biosensor functionalized with anti-CRP antibodies will detect C-reactive protein in whole blood at concentrations below 0.5 mg/L within 10 minutes, matching laboratory ELISA sensitivity without requiring sample preprocessing."
  },
  {
    category: "Gut Health",
    short: "Does a specific probiotic strengthen the gut lining in mice?",
    full: "Supplementing C57BL/6 mice with Lactobacillus rhamnosus GG for 4 weeks will reduce intestinal permeability by at least 30% compared to controls, measured by FITC-dextran assay, due to upregulation of tight junction proteins claudin-1 and occludin."
  },
  {
    category: "Cell Biology",
    short: "Keep more cells alive when freezing by swapping a preservative",
    full: "Replacing sucrose with trehalose as a cryoprotectant in the freezing medium will increase post-thaw viability of HeLa cells by at least 15 percentage points compared to the standard DMSO protocol, due to trehalose's superior membrane stabilization at low temperatures."
  },
  {
    category: "Climate",
    short: "Use a microbe to convert CO₂ into a useful chemical",
    full: "Introducing Sporomusa ovata into a bioelectrochemical system at a cathode potential of −400mV vs SHE will fix CO₂ into acetate at a rate of at least 150 mmol/L/day, outperforming current biocatalytic carbon capture benchmarks by at least 20%."
  }
];

const InputSection = ({ onSubmit }) => {
  const [query, setQuery] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (query.trim()) onSubmit(query);
  };

  return (
    <div className="animate-fade-in" style={{ maxWidth: '800px', margin: '60px auto', padding: '0 24px' }}>
      <div style={{ textAlign: 'center', marginBottom: '40px' }}>
        <h2 className="text-gradient" style={{ fontSize: '48px', fontWeight: 700, marginBottom: '16px' }}>
          From hypothesis to runnable experiment plan
        </h2>
        <p style={{ fontSize: '18px', color: 'var(--text-muted)' }}>
          Enter a scientific question and generate a complete, operationally realistic plan.
        </p>
      </div>

      <form onSubmit={handleSubmit} style={{ position: 'relative', marginBottom: '32px' }}>
        <textarea
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="e.g., Can we build a cheap, fast blood test for inflammation that works without lab equipment?"
          className="glass-panel"
          style={{
            width: '100%',
            height: '160px',
            padding: '24px',
            fontSize: '16px',
            color: 'var(--text-main)',
            resize: 'none',
            outline: 'none',
            border: '1px solid var(--primary)',
            boxShadow: '0 0 20px var(--accent-glow)'
          }}
        />
        <button
          type="submit"
          disabled={!query.trim()}
          className="btn"
          style={{ position: 'absolute', bottom: '24px', right: '24px', padding: '12px 24px' }}
        >
          <Sparkles size={18} /> Generate Plan
        </button>
      </form>

      <div>
        <p style={{ fontSize: '14px', color: 'var(--text-muted)', marginBottom: '16px' }}>Try a sample hypothesis:</p>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
          {sampleInputs.map((sample, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => setQuery(sample.full)}
              className="glass-panel btn-secondary"
              style={{
                padding: '16px',
                textAlign: 'left',
                display: 'flex',
                flexDirection: 'column',
                gap: '8px',
                cursor: 'pointer',
                transition: 'all 0.2s',
                border: '1px solid var(--panel-border)'
              }}
              onMouseEnter={(e) => e.currentTarget.style.borderColor = 'var(--primary)'}
              onMouseLeave={(e) => e.currentTarget.style.borderColor = 'var(--panel-border)'}
            >
              <span style={{ fontSize: '12px', color: 'var(--primary)', fontWeight: 600, textTransform: 'uppercase' }}>
                {sample.category}
              </span>
              <span style={{ fontSize: '14px', color: 'var(--text-main)' }}>{sample.short}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default InputSection;
