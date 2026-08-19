import React, { useState } from 'react';
import { Calendar, MapPin, Clock, Users, ArrowRight } from 'lucide-react';
import { workshops } from '../data/workshops.js';

export default function FeaturedWorkshopSection({ settings, onNavigate }) {
  const [loading, setLoading] = useState(false);
  const whatsappNumber = settings?.whatsappNumber || '919535232320';

  // Find the first upcoming workshop
  const upcoming = workshops.find((ws) => ws.status?.toLowerCase() === 'upcoming');

  if (!upcoming) return null; // Hide the section if no live workshops are available

  const handleRegisterClick = () => {
    setLoading(true);
    const message = `Hi Richa! \uD83D\uDC4B I would like to join your upcoming "${upcoming.title}" on ${upcoming.date}. Please share booking details.`;
    const encodedText = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodedText}`;

    setTimeout(() => {
      window.open(whatsappUrl, '_blank');
      setLoading(false);
    }, 400);
  };

  return (
    <section
      id="featured-workshop-section"
      style={{
        paddingTop: '100px',
        paddingBottom: '120px',
        backgroundColor: '#D9A441',
        maxWidth: '100%',
        width: '100vw',
        marginLeft: 'calc(-50vw + 50%)',
        marginRight: 'calc(-50vw + 50%)',
        paddingLeft: 'max(40px, calc((100vw - 1200px)/2))',
        paddingRight: 'max(40px, calc((100vw - 1200px)/2))',
      }}
    >
      <div className="section-header" style={{ marginBottom: '48px' }}>
        <span className="section-subtitle" style={{ color: '#FFFDF8', fontWeight: 700 }}>Live Conversion Masterclass</span>
        <h2 className="section-title" style={{ color: '#2B2B2B', fontStyle: 'normal' }}>Featured Session</h2>
      </div>

      {/* Standout Visual Card */}
      <div
        style={{
          border: '1px solid rgba(211, 49, 91, 0.28)',
          background: "linear-gradient(135deg, rgba(58, 110, 112, 0.96), rgba(194, 98, 45, 0.92)), url('/assets/backgrounds/bg_warm_horizontal.jpg')",
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          borderRadius: '16px',
          overflow: 'hidden',
          boxShadow: 'var(--shadow-premium)',
          display: 'grid',
          gridTemplateColumns: '1.1fr 0.9fr',
          position: 'relative'
        }}
        className="standout-workshop-card"
      >
        {/* Large Left Side: Workshop Thumbnail Banner */}
        <div style={{ position: 'relative', width: '100%', height: '100%', minHeight: '320px', backgroundColor: 'var(--bg-beige)' }}>
          <img
            src={upcoming.image}
            alt={upcoming.title}
            onError={(e) => {
              e.target.style.display = 'none';
            }}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover'
            }}
          />

          {/* Dynamic Countdown Badge overlay */}
          <div
            style={{
              position: 'absolute',
              top: '24px',
              left: '24px',
              background: 'linear-gradient(135deg, var(--color-terracotta), var(--color-ochre))',
              color: 'var(--color-white)',
              padding: '6px 16px',
              fontSize: '0.72rem',
              fontWeight: 800,
              textTransform: 'uppercase',
              letterSpacing: '0.12em',
              borderRadius: '4px',
              boxShadow: '0 8px 24px rgba(12, 12, 12, 0.2)',
              zIndex: 2
            }}
          >
            Next Live Workshop
          </div>

          <div
            style={{
              position: 'absolute',
              bottom: '24px',
              left: '24px',
              backgroundColor: 'var(--color-black)',
              color: 'var(--color-white)',
              padding: '6px 16px',
              fontSize: '0.7rem',
              fontWeight: 700,
              borderRadius: '4px',
              textTransform: 'uppercase',
              letterSpacing: '0.08em',
              zIndex: 2
            }}
          >
            {upcoming.difficulty}
          </div>
        </div>

        {/* Right Side: details and booking panel */}
        <div
          style={{
            padding: '48px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            textAlign: 'left'
          }}
          className="standout-details-panel"
        >
          <span
            style={{
              fontSize: '0.72rem',
              fontWeight: 800,
              textTransform: 'uppercase',
              letterSpacing: '0.2em',
              color: 'var(--color-ochre)',
              marginBottom: '10px',
              display: 'block'
            }}
          >
            LIMITED SEATS AVAILABLE
          </span>

          <h3
            style={{
              fontFamily: 'var(--font-serif)',
              fontSize: '2.4rem',
              fontWeight: 400,
              color: 'var(--color-white)',
              lineHeight: 1.15,
              marginBottom: '24px'
            }}
          >
            {upcoming.title}
          </h3>

          {/* Info grid */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', marginBottom: '32px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', fontSize: '0.9rem', color: '#F7F1E3', fontWeight: 600 }}>
              <Calendar size={16} color="var(--color-ochre)" />
              <span>{upcoming.date}</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', fontSize: '0.9rem', color: '#D4CEBF' }}>
              <Clock size={16} color="var(--color-ochre)" />
              <span>{upcoming.time}</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', fontSize: '0.9rem', color: '#D4CEBF' }}>
              <MapPin size={16} color="var(--color-ochre)" />
              <span>{upcoming.venue}</span>
            </div>
          </div>

          {/* Seats Remaining Indicator */}
          {upcoming.seatsRemaining !== undefined && (
            <div style={{ marginBottom: '36px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px', fontSize: '0.8rem', fontWeight: 700 }}>
                <span style={{ color: '#F7F1E3', display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <Users size={14} /> Class Capacity
                </span>
                <span style={{ color: 'var(--color-ochre)' }}>
                  Only {upcoming.seatsRemaining} seats left!
                </span>
              </div>
              <div style={{ width: '100%', height: '8px', backgroundColor: 'rgba(255, 255, 255, 0.12)', borderRadius: '4px', overflow: 'hidden' }}>
                <div
                  style={{
                    width: `${(upcoming.seatsRemaining / 15) * 100}%`,
                    height: '100%',
                    background: 'linear-gradient(90deg, var(--color-terracotta), var(--color-ochre))',
                    borderRadius: '4px'
                  }}
                />
              </div>
            </div>
          )}

          {/* Price & Primary CTA */}
          <div
            style={{
              borderTop: '1px solid rgba(255, 255, 255, 0.15)',
              paddingTop: '24px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '24px'
            }}
          >
            <div>
              <span style={{ fontSize: '0.82rem', fontWeight: 700, color: 'var(--color-white)', letterSpacing: '0.04em' }}>
                Inquire & Book Seats
              </span>
            </div>

            <button
              onClick={handleRegisterClick}
              disabled={loading}
              className="btn-primary"
              style={{
                background: 'linear-gradient(135deg, var(--color-terracotta), var(--color-ochre))',
                borderColor: 'transparent',
                color: 'var(--color-white)',
                height: '58px',
                padding: '0 32px',
                flexGrow: 1,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '10px'
              }}
            >
              <span>{loading ? 'Booking...' : 'Join Workshop'}</span>
              <ArrowRight size={16} />
            </button>
          </div>
        </div>
      </div>

      {/* Previous Workshops Trigger Button */}
      <div style={{ textAlign: 'center', marginTop: '36px' }}>
        <button
          onClick={() => {
            if (onNavigate) onNavigate('previous-workshops');
            window.scrollTo({ top: 0, behavior: 'instant' });
          }}
          style={{
            backgroundColor: '#2B2B2B',
            color: '#FFFDF8',
            border: 'none',
            padding: '14px 32px',
            borderRadius: '30px',
            fontSize: '0.82rem',
            fontWeight: 800,
            letterSpacing: '0.12em',
            textTransform: 'uppercase',
            cursor: 'pointer',
            display: 'inline-flex',
            alignItems: 'center',
            gap: '8px',
            boxShadow: '0 8px 20px rgba(0,0,0,0.18)',
            transition: 'all 0.25s ease'
          }}
        >
          Previous Workshops →
        </button>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .standout-workshop-card {
            grid-template-columns: 1fr !important;
          }
          .standout-details-panel {
            padding: 32px 24px !important;
          }
        }
      `}</style>
    </section>
  );
}
