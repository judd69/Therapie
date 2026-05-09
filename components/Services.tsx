'use client';

import { services } from '@/data/site';
import { AnimatedSection } from './AnimatedSection';

export function Services() {
  return (
    <AnimatedSection className="section" delay={0.08}>
      <div className="container" id="services">
        <div className="eyebrow">Services</div>
        <div className="section-heading">
          <h2>Focused services with clear boundaries</h2>
          <p>
            The practice offers a concise set of services designed for appropriate online care. Anything outside that scope is stated plainly.
          </p>
        </div>
        <div className="grid-3" style={{ marginTop: 28 }}>
          {services.map((service) => (
            <article key={service.title} className="soft-card panel" style={{ minHeight: 180 }}>
              <h3 style={{ margin: 0, fontFamily: 'var(--font-space-grotesk)', fontSize: '1.38rem' }}>{service.title}</h3>
              <p className="service-copy" style={{ marginBottom: 0 }}>{service.copy}</p>
            </article>
          ))}
        </div>
      </div>
    </AnimatedSection>
  );
}