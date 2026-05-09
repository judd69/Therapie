import { CrisisDisclaimer } from '@/components/CrisisDisclaimer';
import { Footer } from '@/components/Footer';
import { Founders } from '@/components/Founders';
import { Hero } from '@/components/Hero';
import { LegalPanels } from '@/components/LegalPanels';
import { Navigation } from '@/components/Navigation';
import { Onboarding } from '@/components/Onboarding';
import { Services } from '@/components/Services';

export default function HomePage() {
  return (
    <main className="page-shell">
      <div className="ambient-grid" />
      <Navigation />
      <Hero />
      <div className="section-divider" />
      <Founders />
      <Services />
      <Onboarding />
      <section className="section" id="crisis">
        <div className="container">
          <CrisisDisclaimer />
        </div>
      </section>
      <LegalPanels />
      <Footer />
    </main>
  );
}