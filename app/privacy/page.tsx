import { Footer } from '@/components/Footer';
import { Navigation } from '@/components/Navigation';
import { legalSections } from '@/data/site';

export default function PrivacyPage() {
  return (
    <main className="page-shell">
      <div className="ambient-grid" />
      <Navigation />
      <section className="section" style={{ paddingTop: 72 }}>
        <div className="container">
          <div className="eyebrow">Privacy Policy</div>
          <div className="section-heading">
            <h2>Privacy and confidentiality</h2>
          </div>
          <div className="glass-card panel" style={{ marginTop: 28 }}>
            {legalSections.privacy.map((paragraph) => (
              <p key={paragraph} className="legal-copy" style={{ marginTop: 0, marginBottom: 16 }}>
                {paragraph}
              </p>
            ))}
          </div>
        </div>
      </section>
      <Footer />
    </main>
  );
}