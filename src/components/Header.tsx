import { useState } from 'react';
import logo from '../assets/logo.png';
import { COLORS, SQUARE_SHOP_URL } from '../data';

const NAV_LINKS = [
  { label: 'love at first bite', href: '#menu-section' },
  { label: 'order online', href: '#order-section' },
  { label: 'sips & cans', href: '#sips-section' },
  { label: 'happening at the garden', href: '#happening-section' },
  { label: 'casual catering', href: '#catering-section' },
];

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header
      style={{
        position: 'sticky',
        top: 0,
        zIndex: 50,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: 16,
        padding: '14px 32px',
        background: 'oklch(99% 0.003 95)',
        borderBottom: `3px solid ${COLORS.gold}`,
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
        <img src={logo} alt="UPCYCLE Brews & Bites" style={{ height: 76, width: 'auto', borderRadius: 6 }} />
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
        <a
          href={SQUARE_SHOP_URL}
          target="_blank"
          rel="noopener"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 8,
            padding: '11px 20px',
            borderRadius: 8,
            background: COLORS.gold,
            color: 'oklch(20% 0.03 90)',
            font: "700 14px 'Inter'",
            letterSpacing: '.02em',
            textDecoration: 'none',
            whiteSpace: 'nowrap',
          }}
        >
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z" />
            <path d="M3 6h18" />
            <path d="M16 10a4 4 0 0 1-8 0" />
          </svg>
          Order Now
        </a>
        <div style={{ position: 'relative' }}>
          <button
            onClick={() => setMenuOpen((v) => !v)}
            aria-label="Open menu"
            aria-expanded={menuOpen}
            style={{ display: 'flex', flexDirection: 'column', gap: 5, width: 32, padding: 0, background: 'transparent', border: 'none' }}
          >
            <span
              style={{
                height: 2.5,
                borderRadius: 2,
                background: 'oklch(24% 0.045 152)',
                transform: menuOpen ? 'translateY(7.5px) rotate(45deg)' : 'none',
                transition: 'transform .2s',
              }}
            />
            <span
              style={{
                height: 2.5,
                borderRadius: 2,
                background: 'oklch(24% 0.045 152)',
                opacity: menuOpen ? 0 : 1,
                transition: 'opacity .2s',
              }}
            />
            <span
              style={{
                height: 2.5,
                borderRadius: 2,
                background: 'oklch(24% 0.045 152)',
                transform: menuOpen ? 'translateY(-7.5px) rotate(-45deg)' : 'none',
                transition: 'transform .2s',
              }}
            />
          </button>
        {menuOpen && (
          <nav
            style={{
              position: 'absolute',
              top: 52,
              right: 0,
              display: 'flex',
              flexDirection: 'column',
              minWidth: 220,
              background: 'oklch(99% 0.003 95)',
              border: '1px solid oklch(90% 0.01 95)',
              borderRadius: 10,
              boxShadow: '0 12px 28px oklch(0% 0 0 / 0.14)',
              overflow: 'hidden',
              zIndex: 60,
            }}
          >
            {NAV_LINKS.map((link, i) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                style={{
                  padding: '14px 20px',
                  font: "600 14px 'Inter'",
                  color: 'oklch(24% 0.045 152)',
                  letterSpacing: '.03em',
                  borderBottom: i === NAV_LINKS.length - 1 ? 'none' : '1px solid oklch(92% 0.01 95)',
                }}
              >
                {link.label}
              </a>
            ))}
          </nav>
        )}
        </div>
      </div>
    </header>
  );
}
