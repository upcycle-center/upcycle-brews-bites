import { useState, type FormEvent } from 'react';
import { CONTACT_EMAIL, NEWSLETTER_FORM_URL, NEWSLETTER_INTAKE_URL } from '../data';

type SignupStatus = 'idle' | 'sending' | 'sent' | 'error';

function NewsletterIntakeForm() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<SignupStatus>('idle');

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    setStatus('sending');
    try {
      const res = await fetch(NEWSLETTER_INTAKE_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: email.trim() }),
      });
      const data = (await res.json().catch(() => null)) as { ok?: boolean } | null;
      setStatus(res.ok && data?.ok ? 'sent' : 'error');
    } catch {
      setStatus('error');
    }
  };

  if (status === 'sent') {
    return (
      <p style={{ font: "600 13px 'Inter'", color: 'oklch(96% 0.01 95)' }}>You're on the list — thanks for signing up!</p>
    );
  }

  return (
    <form onSubmit={submit} style={{ display: 'flex', gap: 8, justifyContent: 'center', flexWrap: 'wrap' }}>
      <input
        type="email"
        required
        placeholder="Your email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        style={{
          flex: '1 1 220px',
          maxWidth: 260,
          padding: '10px 12px',
          borderRadius: 7,
          border: '1px solid oklch(96% 0.01 95 / 0.3)',
          background: 'oklch(97% 0.01 95 / 0.08)',
          color: 'oklch(97% 0.01 95)',
          font: "400 13px 'Inter'",
        }}
      />
      <button
        type="submit"
        disabled={status === 'sending'}
        style={{
          padding: '10px 18px',
          borderRadius: 7,
          border: 'none',
          background: 'oklch(74% 0.14 85)',
          color: 'oklch(20% 0.03 90)',
          font: "700 13px 'Inter'",
          opacity: status === 'sending' ? 0.6 : 1,
          cursor: status === 'sending' ? 'not-allowed' : 'pointer',
        }}
      >
        {status === 'sending' ? 'Signing up…' : 'Sign Up'}
      </button>
      {status === 'error' && (
        <p style={{ width: '100%', font: "400 11.5px 'Inter'", color: 'oklch(80% 0.12 40)', margin: '4px 0 0' }}>
          Something went wrong — please try again.
        </p>
      )}
    </form>
  );
}

export default function Footer() {
  const useIntake = NEWSLETTER_INTAKE_URL.trim().length > 0;

  return (
    <footer
      style={{
        padding: '36px 32px',
        background: 'oklch(20% 0.04 152)',
        color: 'oklch(80% 0.01 95)',
        textAlign: 'center',
        font: "400 13px 'Inter'",
      }}
    >
      <div style={{ maxWidth: 420, margin: '0 auto 32px' }}>
        <div style={{ font: "800 16px 'Inter'", color: 'oklch(96% 0.01 95)', marginBottom: 4 }}>Join Our Newsletter</div>
        <p style={{ font: "400 12.5px/1.5 'Inter'", margin: '0 0 14px' }}>
          New pop-up locations, seasonal menu drops, and event announcements — straight to your inbox.
        </p>
        {useIntake ? (
          <NewsletterIntakeForm />
        ) : (
          <iframe
            src={NEWSLETTER_FORM_URL}
            title="Newsletter signup"
            width="100%"
            height="850"
            style={{ border: 'none', borderRadius: 10, background: 'oklch(98% 0.006 95)' }}
          />
        )}
      </div>

      <div style={{ font: "400 20px 'Anton', sans-serif", textTransform: 'uppercase', color: 'oklch(96% 0.01 95)', marginBottom: 8 }}>
        UPCYCLE Brews &amp; Bites
      </div>
      <div>A rotating-location food truck — check the schedule above to find us.</div>
      <div style={{ marginTop: 8 }}>
        {CONTACT_EMAIL} · 845.428.2687
      </div>
    </footer>
  );
}
