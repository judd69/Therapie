'use client';

import Link from 'next/link';

export function Footer() {
  return (
    <footer className="section-tight" style={{ paddingTop: 0, paddingBottom: 44 }}>
      <div className="container">
        <div className="section-divider" style={{ marginBottom: 24 }} />
        <div style={{ display: 'flex', justifyContent: 'space-between', gap: 16, flexWrap: 'wrap', alignItems: 'center' }}>
          <div>
            <strong style={{ fontFamily: 'var(--font-space-grotesk)' }}>Therapie</strong>
            <div className="muted" style={{ marginTop: 8, maxWidth: 560 }}>
              A premium online practice for counselling, emotional support, and psychiatric wellness.
            </div>
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
            <Link className="button button-secondary" href="/privacy/">Privacy</Link>
            <Link className="button button-secondary" href="/terms/">Terms</Link>
            <Link className="button button-alert" href="/crisis/">Crisis policy</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}