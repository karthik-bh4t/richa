import React from 'react';
import { Mail } from 'lucide-react';
import { Instagram, Youtube } from './Icons';

export default function Footer({ settings }) {
  const currentYear = new Date().getFullYear();

  return (
    <footer
      style={{
        backgroundColor: 'var(--color-charcoal)',
        color: '#F7F1E3',
        padding: '50px 24px',
        borderTop: '1px solid rgba(255, 255, 255, 0.05)',
        marginTop: 'auto',
      }}
    >
      <div
        style={{
          maxWidth: '1200px',
          margin: '0 auto',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '24px',
        }}
        className="footer-content"
      >
        {/* Logo and Credits */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px', textAlign: 'left' }} className="footer-credits">
          <img
            src="/assets/logo.jpg"
            alt="Richa's Art Club Logo"
            style={{
              width: '72px',
              height: '72px',
              borderRadius: '50%',
              objectFit: 'cover',
              border: '2px solid #F7F1E3'
            }}
          />
          <div>
            <h3
              style={{
                fontFamily: "'Cormorant Garamond', Georgia, serif",
                fontSize: '1.45rem',
                fontWeight: 400,
                color: '#F9F7F2',
                letterSpacing: '0.05em',
                marginBottom: '4px',
                lineHeight: 1.1
              }}
            >
              RICHA'S ART CLUB
            </h3>
            <p
              style={{
                fontSize: '0.8rem',
                color: '#D4CEBF',
                fontWeight: 300,
                margin: 0
              }}
            >
              &copy; {currentYear} Richa's Art Club. All Rights Reserved.
            </p>
          </div>
        </div>

        {/* Social Icons links */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
          {settings?.instagramUrl && (
            <a
              href={settings.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              style={{
                color: '#D4CEBF',
                transition: 'var(--transition-quick)',
              }}
              className="footer-social-link"
            >
              <Instagram size={20} />
            </a>
          )}
          {settings?.youtubeChannelUrl && (
            <a
              href={settings.youtubeChannelUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="YouTube"
              style={{
                color: '#D4CEBF',
                transition: 'var(--transition-quick)',
              }}
              className="footer-social-link"
            >
              <Youtube size={20} />
            </a>
          )}
          {settings?.email && (
            <a
              href={`mailto:${settings.email}`}
              aria-label="Email"
              style={{
                color: '#D4CEBF',
                transition: 'var(--transition-quick)',
              }}
              className="footer-social-link"
            >
              <Mail size={20} />
            </a>
          )}
        </div>
      </div>

      <style>{`
        @media (max-width: 600px) {
          .footer-content {
            flex-direction: column !important;
            text-align: center !important;
          }
          .footer-credits {
            text-align: center !important;
          }
          .footer-content div {
            justify-content: center !important;
          }
        }
        .footer-social-link:hover {
          color: var(--color-gold) !important;
          transform: translateY(-2px);
        }
      `}</style>
    </footer>
  );
}
