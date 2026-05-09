'use client';

import { motion, useReducedMotion } from 'framer-motion';
import Link from 'next/link';
import { crisisHotlines, legalSections } from '@/data/site';

export function CrisisDisclaimer() {
  const reduceMotion = useReducedMotion();

  const content = (
    <section className="glass-card panel" aria-labelledby="crisis-title">
      <div className="surface-label">Crisis / Emergency Info</div>
      <h2 id="crisis-title" style={{ margin: '16px 0 12px', fontSize: 'clamp(1.7rem, 3vw, 2.6rem)', fontFamily: 'var(--font-space-grotesk)', lineHeight: 1 }}>
        This service is not for emergency mental-health crises.
      </h2>
      <p className="legal-copy" style={{ margin: 0, fontSize: '1.02rem' }}>
        If you are suicidal, psychotic, or in immediate danger, please contact local emergency services or a crisis hotline immediately.
      </p>
      <div className="grid-2" style={{ marginTop: 22 }}>
        <div className="soft-card panel" style={{ padding: 20 }}>
          <strong style={{ display: 'block', marginBottom: 10, color: 'var(--primary)' }}>International hotlines</strong>
          <div className="grid-2" style={{ gap: 14 }}>
            {crisisHotlines.map((hotline) => (
              <div key={hotline.region} className="soft-card" style={{ padding: 16, background: 'rgba(255,255,255,0.8)' }}>
                <div style={{ fontWeight: 700 }}>{hotline.region}</div>
                <div style={{ fontSize: '1.05rem', marginTop: 4 }}>{hotline.number}</div>
                <div className="muted" style={{ marginTop: 6, fontSize: '0.92rem' }}>{hotline.note}</div>
              </div>
            ))}
          </div>
        </div>
        <div className="soft-card panel" style={{ padding: 20 }}>
          <strong style={{ display: 'block', marginBottom: 10, color: 'var(--primary)' }}>What to do now</strong>
          <ul style={{ margin: 0, paddingLeft: 18, color: 'var(--muted)' }}>
            {legalSections.crisis.map((item) => (
              <li key={item} style={{ marginBottom: 10 }}>{item}</li>
            ))}
          </ul>
          <div className="button-row" style={{ marginTop: 18 }}>
            <Link className="button button-primary" href="/crisis/">
              Crisis policy
            </Link>
            <a className="button button-secondary" href="tel:999">
              Call emergency services
            </a>
          </div>
        </div>
      </div>
    </section>
  );

  if (reduceMotion) {
    return content;
  }

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.98 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
    >
      {content}
    </motion.div>
  );
}