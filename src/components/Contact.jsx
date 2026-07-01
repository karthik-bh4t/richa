import React, { useState } from 'react';
import { Mail, MapPin, Send, MessageCircle } from 'lucide-react';
import { Instagram } from './Icons';

export default function Contact({ settings }) {
  const [loading, setLoading] = useState(false);

  const getInstagramHandle = (url) => {
    if (!url) return '@richasartclub';
    try {
      const path = new URL(url).pathname.split('/').filter(Boolean)[0];
      return path ? `@${path}` : '@richasartclub';
    } catch {
      return '@richasartclub';
    }
  };

  const handleGeneralEnquiry = () => {
    setLoading(true);
    const message = `Hi Richa! \uD83D\uDC4B I came across your art website and would love to learn more about private catalog acquisition and upcoming workshops.`;
    const encodedText = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/${settings?.whatsappNumber || '919535232320'}?text=${encodedText}`;

    setTimeout(() => {
      window.open(whatsappUrl, '_blank');
      setLoading(false);
    }, 450);
  };

  return (
    <section
      id="contact"
      style={{
        paddingTop: '100px',
        paddingBottom: '120px',
        position: 'relative',
        backgroundColor: '#C2622D',
        maxWidth: '100%',
        width: '100vw',
        marginLeft: 'calc(-50vw + 50%)',
        marginRight: 'calc(-50vw + 50%)',
        paddingLeft: 'max(40px, calc((100vw - 1200px)/2))',
        paddingRight: 'max(40px, calc((100vw - 1200px)/2))',
      }}
    >
      {/* Page Header */}
      <div className="section-header" style={{ position: 'relative', zIndex: 1, marginBottom: '60px' }}>
        <span className="section-subtitle" style={{ color: '#D9A441', fontWeight: 700 }}>Exhibition Desk</span>
        <h2 className="section-title" style={{ color: '#FFFDF8', fontStyle: 'normal' }}>Visit the Studio</h2>
      </div>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: '0.9fr 1.1fr',
          gap: '64px',
          alignItems: 'stretch',
          width: '100%',
          position: 'relative',
          zIndex: 1
        }}
        className="contact-grid"
      >
        {/* Left Column: Illustrated Info Card */}
        <div
          style={{
            background: 'linear-gradient(145deg, rgba(255, 253, 248, 0.98), rgba(255, 240, 243, 0.74))',
            border: '1px solid rgba(211, 49, 91, 0.24)',
            borderRadius: '8px',
            padding: '48px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            textAlign: 'left'
          }}
          className="contact-info-plate"
        >
          <h3
            style={{
              fontFamily: 'var(--font-serif)',
              fontSize: '2rem',
              fontWeight: 300,
              color: 'var(--color-black)',
              marginBottom: '16px'
            }}
          >
            Get in Touch
          </h3>
          <p
            style={{
              fontSize: '0.98rem',
              color: 'var(--text-muted)',
              fontWeight: 300,
              lineHeight: 1.7,
              marginBottom: '36px'
            }}
          >
            Have a question about canvas commissions, custom wall murals, or registration for workshops? Drop a line or visit the studio in Mysore.
          </p>

          {/* Structured Details Cards */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '24px', marginBottom: '40px' }}>
            <div style={{ display: 'flex', gap: '16px', alignItems: 'flex-start' }}>
              <div
                style={{
                  width: '36px',
                  height: '36px',
                  background: 'linear-gradient(135deg, rgba(240, 184, 75, 0.24), rgba(25, 200, 210, 0.16))',
                  borderRadius: '8px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'var(--color-gold-dark)',
                  flexShrink: 0
                }}
              >
                <MapPin size={16} />
              </div>
              <div>
                <h4 style={{ fontSize: '0.72rem', textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--text-muted)', marginBottom: '4px', fontWeight: 600 }}>Location</h4>
                <a
                  href={settings?.location?.mapsLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ fontSize: '0.9rem', fontWeight: 600, color: 'var(--color-black)' }}
                  className="contact-anchor"
                >
                  {settings?.location?.address}
                </a>
              </div>
            </div>

            <div style={{ display: 'flex', gap: '16px', alignItems: 'flex-start' }}>
              <div
                style={{
                  width: '36px',
                  height: '36px',
                  background: 'linear-gradient(135deg, rgba(217, 43, 161, 0.14), rgba(249, 217, 73, 0.18))',
                  borderRadius: '8px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'var(--color-gold-dark)',
                  flexShrink: 0
                }}
              >
                <Mail size={16} />
              </div>
              <div>
                <h4 style={{ fontSize: '0.72rem', textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--text-muted)', marginBottom: '4px', fontWeight: 600 }}>Email</h4>
                <a
                  href={`mailto:${settings?.email}`}
                  style={{ fontSize: '0.9rem', fontWeight: 600, color: 'var(--color-black)' }}
                  className="contact-anchor"
                >
                  {settings?.email}
                </a>
              </div>
            </div>

            <div style={{ display: 'flex', gap: '16px', alignItems: 'flex-start' }}>
              <div
                style={{
                  width: '36px',
                  height: '36px',
                  background: 'linear-gradient(135deg, rgba(124, 58, 237, 0.12), rgba(255, 107, 107, 0.16))',
                  borderRadius: '8px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'var(--color-gold-dark)',
                  flexShrink: 0
                }}
              >
                <Instagram size={16} />
              </div>
              <div>
                <h4 style={{ fontSize: '0.72rem', textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--text-muted)', marginBottom: '4px', fontWeight: 600 }}>Instagram</h4>
                <a
                  href={settings?.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ fontSize: '0.9rem', fontWeight: 600, color: 'var(--color-black)' }}
                  className="contact-anchor"
                >
                  {getInstagramHandle(settings?.instagramUrl)}
                </a>
              </div>
            </div>
          </div>

          {/* Contact CTA */}
          <div>
            <button
              onClick={handleGeneralEnquiry}
              disabled={loading}
              className="btn-primary"
              style={{
                width: '100%',
                padding: '16px',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '10px'
              }}
            >
              <MessageCircle size={15} />
              {loading ? 'Opening...' : 'Launch WhatsApp Thread'}
            </button>
          </div>
        </div>

        {/* Right Column: Framed Google Map embed */}
        <div
          style={{
            background: 'linear-gradient(145deg, rgba(255, 253, 248, 0.98), rgba(234, 251, 244, 0.72))',
            padding: '24px',
            border: '1px solid rgba(0, 167, 157, 0.18)',
            borderRadius: '8px',
            boxShadow: 'var(--shadow-canvas)',
            display: 'flex',
            flexDirection: 'column',
            height: '100%',
            minHeight: '440px'
          }}
          className="map-frame"
        >
          {settings?.location?.embedUrl ? (
            <iframe
              title="Richa's Studio Map Location"
              src={settings.location.embedUrl}
              style={{
                width: '100%',
                height: '100%',
                border: 'none',
                flexGrow: 1
              }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          ) : (
            <div
              style={{
                width: '100%',
                height: '100%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                backgroundColor: 'var(--bg-beige)',
                color: 'var(--text-muted)'
              }}
            >
              Loading maps integration...
            </div>
          )}
        </div>
      </div>

      {/* Floating Bottom WhatsApp Action */}
      <div
        style={{
          position: 'fixed',
          bottom: '32px',
          right: '32px',
          zIndex: 9999,
        }}
        className="whatsapp-pulse"
      >
        <a
          href={`https://wa.me/${settings?.whatsappNumber || '919535232320'}?text=${encodeURIComponent("Hi Richa! \uD83D\uDC4B I came across your art club website and would love to enquire about your artwork and workshops.")}`}
          target="_blank"
          rel="noopener noreferrer"
          style={{
            backgroundColor: '#25D366',
            color: '#FFFFFF',
            width: '58px',
            height: '58px',
            borderRadius: '50%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: '0 8px 30px rgba(37, 211, 102, 0.45)',
            cursor: 'pointer'
          }}
          aria-label="Contact Richa via WhatsApp"
        >
          <MessageCircle size={26} fill="#FFFFFF" color="#25D366" />
        </a>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .contact-grid {
            grid-template-columns: 1fr !important;
            gap: 40px !important;
          }
          .contact-info-plate {
            padding: 32px 24px !important;
          }
          .map-frame {
            min-height: 380px !important;
          }
        }
        .contact-anchor:hover {
          color: var(--color-gold-dark) !important;
        }
      `}</style>
    </section>
  );
}
