'use client';

import { founders } from '@/data/site';
import { AnimatedSection } from './AnimatedSection';

export function Founders() {
  return (
    <AnimatedSection className="section" delay={0.1}>
      <div className="container" id="founders">
        <div className="eyebrow">Transparency</div>
        <div className="section-heading">
          <h2>The founders and qualifications</h2>
          <p>
            Roles are clearly separated so clients understand who is responsible for clinical oversight and who manages operations, scheduling, and client support.
          </p>
        </div>
        <div className="grid-2" style={{ marginTop: 28 }}>
          {founders.map((person) => (
            <article key={person.name} className="glass-card panel">
              <div className="surface-label">{person.role}</div>
              <h3 style={{ margin: '14px 0 8px', fontSize: '1.8rem', fontFamily: 'var(--font-space-grotesk)' }}>{person.name}</h3>
              <p className="card-copy" style={{ marginTop: 0 }}>{person.summary}</p>
              <div className="grid-2" style={{ marginTop: 18 }}>
                <div>
                  <strong style={{ display: 'block', marginBottom: 8 }}>Qualifications</strong>
                  <ul className="muted" style={{ margin: 0, paddingLeft: 18 }}>
                    {person.qualifications.map((item) => (
                      <li key={item} style={{ marginBottom: 8 }}>{item}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <strong style={{ display: 'block', marginBottom: 8 }}>Areas of focus</strong>
                  <ul className="muted" style={{ margin: 0, paddingLeft: 18 }}>
                    {person.expertise.map((item) => (
                      <li key={item} style={{ marginBottom: 8 }}>{item}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </AnimatedSection>
  );
}