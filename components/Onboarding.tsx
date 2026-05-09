'use client';

import { useState } from 'react';
import { booking } from '@/data/site';
import { AnimatedSection } from './AnimatedSection';

export function Onboarding() {
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');
  const [message, setMessage] = useState('');

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);
    const consentChecks = ['consent1', 'consent2', 'consent3'];

    if (consentChecks.some((key) => !formData.get(key))) {
      setStatus('error');
      setMessage('Please confirm all consent checkboxes before submitting.');
      return;
    }

    setStatus('sending');
    setMessage('Submitting securely...');

    const payload = Object.fromEntries(formData.entries());

    try {
      if (booking.intakeEndpoint) {
        const response = await fetch(booking.intakeEndpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            ...payload,
            source: 'therapie-onboarding',
            submittedAt: new Date().toISOString(),
          }),
        });

        if (!response.ok) {
          throw new Error('Submission failed');
        }

        setStatus('success');
        setMessage('Request sent. A manual review will follow if the practice can safely support the request.');
        form.reset();
        return;
      }

      const subject = encodeURIComponent('Therapie onboarding request');
      const body = encodeURIComponent(
        `Name: ${String(payload.fullName ?? '')}\nEmail: ${String(payload.email ?? '')}\nCountry: ${String(payload.country ?? '')}\nService: ${String(payload.service ?? '')}\nReason: ${String(payload.summary ?? '')}`,
      );
      window.location.href = `mailto:${booking.fallbackEmail}?subject=${subject}&body=${body}`;
      setStatus('success');
      setMessage('Your email client opened with the secure request details.');
    } catch {
      setStatus('error');
      setMessage('The request could not be sent right now. Please try again or use the contact fallback.');
    }
  }

  return (
    <AnimatedSection className="section" delay={0.06}>
      <div className="container" id="onboarding">
        <div className="eyebrow">Secure onboarding</div>
        <div className="section-heading">
          <h2>Manual intake designed for privacy and fit</h2>
          <p>
            This front-end flow only collects information that is strictly necessary to assess suitability, contact you securely, and confirm consent before any session.
          </p>
        </div>
        <div className="grid-2" style={{ marginTop: 28, alignItems: 'start' }}>
          <form className="glass-card panel" aria-label="Secure onboarding form" onSubmit={handleSubmit}>
            <div className="grid-2">
              <div className="form-field">
                <label htmlFor="fullName">Full name</label>
                <input id="fullName" name="fullName" autoComplete="name" placeholder="Your name" required />
              </div>
              <div className="form-field">
                <label htmlFor="email">Secure email</label>
                <input id="email" name="email" type="email" autoComplete="email" placeholder="you@example.com" required />
              </div>
              <div className="form-field">
                <label htmlFor="country">Country</label>
                <input id="country" name="country" autoComplete="country-name" placeholder="United Kingdom" required />
              </div>
              <div className="form-field">
                <label htmlFor="service">Service interest</label>
                <select id="service" name="service" defaultValue="" required>
                  <option value="" disabled>Select one</option>
                  <option>Talk Therapy</option>
                  <option>Psychiatric Wellness Consultation</option>
                  <option>Tele-psychiatry</option>
                  <option>Wellness Coaching</option>
                </select>
              </div>
            </div>
            <div className="form-field" style={{ marginTop: 16 }}>
              <label htmlFor="summary">Brief reason for contact</label>
              <textarea id="summary" name="summary" rows={5} placeholder="A short, factual summary of what you are seeking support for." />
            </div>
            <div style={{ display: 'grid', gap: 12, marginTop: 18 }}>
              <label className="checkbox">
                <input type="checkbox" name="consent1" />
                <span>I understand that online sessions have practical and clinical limits, and this service is not for emergencies.</span>
              </label>
              <label className="checkbox">
                <input type="checkbox" name="consent2" />
                <span>I consent to confidential handling of the minimum necessary information for onboarding and scheduling.</span>
              </label>
              <label className="checkbox">
                <input type="checkbox" name="consent3" />
                <span>I understand urgent risk, crises, or safety concerns must be directed to local emergency services.</span>
              </label>
            </div>
            <div className="button-row" style={{ marginTop: 22 }}>
              <button className="button button-primary" type="submit" disabled={status === 'sending'}>
                {status === 'sending' ? 'Submitting...' : 'Submit secure request'}
              </button>
              <div className="surface-label">{booking.privacyStatement}</div>
            </div>
            {message ? (
              <p
                className="muted"
                style={{
                  marginBottom: 0,
                  marginTop: 14,
                  color: status === 'error' ? 'var(--danger)' : 'var(--muted)',
                }}
              >
                {message}
              </p>
            ) : null}
          </form>
          <aside className="soft-card panel">
            <strong style={{ display: 'block', marginBottom: 10 }}>Privacy by design</strong>
            <p className="card-copy">
              The interface is intentionally minimal: no free-form medical history dump, no unnecessary demographic collection, and no casual data capture.
            </p>
            <div className="pill-list" style={{ marginTop: 18 }}>
              <span className="pill">Minimum necessary data</span>
              <span className="pill">Consent before session</span>
              <span className="pill">Encrypted transfer ready</span>
            </div>
            <div className="soft-card" style={{ marginTop: 20, padding: 18, background: 'rgba(255,255,255,0.72)' }}>
              <strong style={{ display: 'block', marginBottom: 10 }}>Current workflow</strong>
              <ol className="muted" style={{ margin: 0, paddingLeft: 18 }}>
                <li style={{ marginBottom: 10 }}>Submit a short request.</li>
                <li style={{ marginBottom: 10 }}>Manual suitability review.</li>
                <li style={{ marginBottom: 10 }}>Secure scheduling if appropriate.</li>
                <li>Policy and consent confirmation before the first session.</li>
              </ol>
            </div>
          </aside>
        </div>
      </div>
    </AnimatedSection>
  );
}