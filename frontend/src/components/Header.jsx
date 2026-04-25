import React from 'react';
import { FlaskConical } from 'lucide-react';

const Header = () => {
  return (
    <header style={{ padding: '24px 48px', display: 'flex', alignItems: 'center', gap: '12px', borderBottom: '1px solid var(--panel-border)' }}>
      <div style={{ background: 'var(--primary)', padding: '8px', borderRadius: '8px' }}>
        <FlaskConical size={24} color="white" />
      </div>
      <div>
        <h1 style={{ fontSize: '20px', fontWeight: 600, letterSpacing: '0.5px' }}>THE AI SCIENTIST</h1>
        <p style={{ fontSize: '12px', color: 'var(--text-muted)', marginTop: '2px' }}>FULCRUM × Hack-Nation</p>
      </div>
    </header>
  );
};

export default Header;
