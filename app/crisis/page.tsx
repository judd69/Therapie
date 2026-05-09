import Link from 'next/link';
import { Footer } from '@/components/Footer';
import { Navigation } from '@/components/Navigation';
import { crisisHotlines, legalSections } from '@/data/site';

export default function CrisisPage() {
  return (
    <main className="page-shell">
      <div className="ambient-grid" />
      <Navigation />
      <section className="section" style={{ paddingTop: 72 }}>
        <div className="container">
          <div className="eyebrow">Crisis Policy</div>
          <div className="glass-card panel" style={{ marginTop: 24 }}>
            <h1 style={{ marginTop: 0, fontFamily: 'var(--font-space-grotesk)', fontSize: 'clamp(2.2rem, 5vw, 4rem)', lineHeight: 1 }}>
              This service is not for emergency mental-health crises.
            </h1>
            {legalSections.crisis.map((paragraph) => (
              <p key={paragraph} className="legal-copy" style={{ fontSize: '1.03rem' }}>
                {paragraph}
              </p>
            ))}
            <div className="grid-2" style={{ marginTop: 20 }}>
              {crisisHotlines.map((hotline) => (
                <div key={hotline.region} className="soft-card panel" style={{ padding: 18 }}>
                  <strong>{hotline.region}</strong>
                  <div style={{ marginTop: 6, fontSize: '1.08rem' }}>{hotline.number}</div>
                  <p className="muted" style={{ marginBottom: 0 }}>{hotline.note}</p>
                </div>
              ))}
            </div>
            <div className="button-row" style={{ marginTop: 24 }}>
              <Link className="button button-primary" href="/">
                Return home
              </Link>
              <a className="button button-secondary" href="tel:999">
                Call emergency services
              </a>
            </div>
          </div>
        </div>
      </section>
      <Footer />
    </main>
  );
}