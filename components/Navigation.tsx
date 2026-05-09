'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';

const navLinks = [
  { href: '#founders', label: 'Founders' },
  { href: '#services', label: 'Services' },
  { href: '#onboarding', label: 'Onboarding' },
  { href: '#legal', label: 'Legal' },
];

export function Navigation() {
  return (
    <motion.header
      className="section-tight"
      style={{ position: 'sticky', top: 0, zIndex: 50, paddingBottom: 0 }}
      initial={{ y: -28, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="container">
        <div className="glass-card" style={{ padding: '14px 18px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 16 }}>
          <Link href="/" style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
            <strong style={{ fontFamily: 'var(--font-space-grotesk)', letterSpacing: '-0.04em', fontSize: '1.3rem' }}>Therapie</strong>
            <span className="muted" style={{ fontSize: '0.84rem' }}>Counselling and psychiatric wellness</span>
          </Link>
          <nav style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap', justifyContent: 'flex-end' }}>
            {navLinks.map((link) => (
              <Link key={link.href} className="button button-secondary" href={link.href} style={{ minHeight: 42, padding: '0 14px' }}>
                {link.label}
              </Link>
            ))}
            <Link className="button button-alert" href="#crisis" style={{ minHeight: 42, padding: '0 14px', fontWeight: 700 }}>
              Crisis / Emergency Info
            </Link>
          </nav>
        </div>
      </div>
    </motion.header>
  );
}