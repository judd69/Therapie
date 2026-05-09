'use client';

import { AnimatedSection } from './AnimatedSection';
import { legalSections } from '@/data/site';
import Link from 'next/link';

function LegalCard({ title, items, href }: { title: string; items: string[]; href: string }) {
  return (
    <article className="soft-card panel" style={{ minHeight: 260 }}>
      <h3 style={{ marginTop: 0, fontFamily: 'var(--font-space-grotesk)', fontSize: '1.5rem' }}>{title}</h3>
      <ul className="muted" style={{ margin: 0, paddingLeft: 18 }}>
        {items.map((item) => (
          <li key={item} style={{ marginBottom: 10 }}>{item}</li>
        ))}
      </ul>
      <div className="button-row" style={{ marginTop: 18 }}>
        <Link className="button button-secondary" href={href}>
          Read full policy
        </Link>
      </div>
    </article>
  );
}

export function LegalPanels() {
  return (
    <AnimatedSection className="section" delay={0.06}>
      <div className="container" id="legal">
        <div className="eyebrow">Legal & compliance</div>
        <div className="section-heading">
          <h2>Core policy structure</h2>
          <p>
            The legal pages are intentionally concise, modular, and easy to update as the practice evolves.
          </p>
        </div>
        <div className="grid-3" style={{ marginTop: 28 }}>
          <LegalCard title="Privacy Policy" items={legalSections.privacy} href="/privacy/" />
          <LegalCard title="Terms of Service" items={legalSections.terms} href="/terms/" />
          <LegalCard title="Crisis Policy" items={legalSections.crisis} href="/crisis/" />
        </div>
      </div>
    </AnimatedSection>
  );
}