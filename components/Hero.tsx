'use client';

import { motion, useReducedMotion } from 'framer-motion';
import Link from 'next/link';

const heroLines = ['Counselling', 'Emotional Support', 'Psychiatric Wellness'];

export function Hero() {
  const reduceMotion = useReducedMotion();

  const content = (
    <section className="hero section" style={{ paddingTop: '56px' }}>
      <div className="container">
        <div className="grid-2" style={{ alignItems: 'center' }}>
          <div className="hero-copy">
            <div className="eyebrow">UK-based practice • global online care</div>
            <h1 style={{ fontSize: 'clamp(3.4rem, 8vw, 7.6rem)', marginTop: 22 }}>
              A discreet, clinically grounded place for {heroLines[0].toLowerCase()}, {heroLines[1].toLowerCase()}, and {heroLines[2].toLowerCase()}.
            </h1>
            <p style={{ marginTop: 20, maxWidth: 640, fontSize: '1.08rem' }}>
              Therapie is a boutique practice built around calm, transparency, and secure remote care. We support clients with measured, professional guidance and clear boundaries about what online sessions can and cannot do.
            </p>
            <div className="button-row" style={{ marginTop: 28 }}>
              <Link className="button button-primary" href="#onboarding">
                Begin secure onboarding
              </Link>
              <Link className="button button-secondary" href="#services">
                View services
              </Link>
            </div>
            <div className="pill-list" style={{ marginTop: 28 }}>
              <span className="pill">Confidential intake</span>
              <span className="pill">Manual suitability review</span>
              <span className="pill">Online sessions where appropriate</span>
            </div>
          </div>
          <div>
            <div className="glass-card panel" style={{ position: 'relative', overflow: 'hidden' }}>
              <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(circle at top right, rgba(18,60,59,0.12), transparent 28%), radial-gradient(circle at bottom left, rgba(111,144,132,0.15), transparent 30%)' }} />
              <div style={{ position: 'relative' }}>
                <div className="surface-label">Secure practice overview</div>
                <div className="grid-2" style={{ gap: 16, marginTop: 18 }}>
                  {[
                    { label: 'Confidentiality', value: 'Encrypted pathways and minimal data collection.' },
                    { label: 'Clinical clarity', value: 'Transparent roles, qualifications, and service limits.' },
                    { label: 'Global access', value: 'Remote support for suitable clients across regions.' },
                    { label: 'Safety first', value: 'Emergency pathways are surfaced immediately.' },
                  ].map((item) => (
                    <div key={item.label} className="soft-card" style={{ padding: 18, background: 'rgba(255,255,255,0.75)' }}>
                      <div style={{ color: 'var(--primary)', fontWeight: 700, marginBottom: 8 }}>{item.label}</div>
                      <div className="card-copy" style={{ fontSize: '0.95rem' }}>{item.value}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );

  if (reduceMotion) {
    return content;
  }

  return (
    <motion.section
      className="hero section"
      style={{ paddingTop: '56px' }}
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
    >
      {content.props.children}
    </motion.section>
  );
}