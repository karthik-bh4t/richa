import React, { useState } from 'react';
import { Calendar, MapPin, Clock, Users, ArrowRight } from 'lucide-react';
import { workshops } from '../data/workshops.js';

export default function FeaturedWorkshopSection({ settings }) {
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
    <section id="featured-workshop-section" style={{ paddingTop: '80px', paddingBottom: '100px' }}>
      <div className="section-header" style={{ marginBottom: '48px' }}>
        <span className="section-subtitle">Live Conversion Masterclass</span>
        <h2 className="section-title">Featured Session</h2>
      </div>

      {/* Standout Visual Card */}
      <div
        style={{
          border: '3px solid var(--color-crimson)',
          backgroundColor: '#FFFBF9',
          borderRadius: '12px',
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
              backgroundColor: 'var(--color-crimson)',
              color: 'var(--color-white)',
              padding: '6px 16px',
              fontSize: '0.72rem',
              fontWeight: 800,
              textTransform: 'uppercase',
              letterSpacing: '0.12em',
              borderRadius: '4px',
              boxShadow: '0 8px 24px rgba(140, 28, 32, 0.3)',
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
              color: 'var(--color-crimson)',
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
              color: 'var(--color-black)',
              lineHeight: 1.15,
              marginBottom: '24px'
            }}
          >
            {upcoming.title}
          </h3>

          {/* Info grid */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', marginBottom: '32px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', fontSize: '0.9rem', color: 'var(--color-black)', fontWeight: 600 }}>
              <Calendar size={16} color="var(--color-crimson)" />
              <span>{upcoming.date}</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', fontSize: '0.9rem', color: 'var(--text-muted)' }}>
              <Clock size={16} color="var(--color-crimson)" />
              <span>{upcoming.time}</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', fontSize: '0.9rem', color: 'var(--text-muted)' }}>
              <MapPin size={16} color="var(--color-crimson)" />
              <span>{upcoming.venue}</span>
            </div>
          </div>

          {/* Seats Remaining Indicator */}
          {upcoming.seatsRemaining !== undefined && (
            <div style={{ marginBottom: '36px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px', fontSize: '0.8rem', fontWeight: 700 }}>
                <span style={{ color: 'var(--color-black)', display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <Users size={14} /> Class Capacity
                </span>
                <span style={{ color: 'var(--color-crimson)' }}>
                  Only {upcoming.seatsRemaining} seats left!
                </span>
              </div>
              <div style={{ width: '100%', height: '8px', backgroundColor: 'rgba(12, 12, 12, 0.05)', borderRadius: '4px', overflow: 'hidden' }}>
                <div
                  style={{
                    width: `${(upcoming.seatsRemaining / 15) * 100}%`,
                    height: '100%',
                    backgroundColor: 'var(--color-crimson)',
                    borderRadius: '4px'
                  }}
                />
              </div>
            </div>
          )}

          {/* Price & Primary CTA */}
          <div
            style={{
              borderTop: '1px solid var(--border-color)',
              paddingTop: '24px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '24px'
            }}
          >
            <div>
              <span style={{ fontSize: '0.68rem', textTransform: 'uppercase', color: 'var(--text-muted)', display: 'block', letterSpacing: '0.08em', fontWeight: 700 }}>
                Total Fee
              </span>
              <span style={{ fontSize: '1.6rem', fontWeight: 800, color: 'var(--color-black)' }}>
                ₹{upcoming.price}
              </span>
            </div>

            <button
              onClick={handleRegisterClick}
              disabled={loading}
              className="btn-primary"
              style={{
                backgroundColor: 'var(--color-crimson)',
                borderColor: 'var(--color-crimson)',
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
