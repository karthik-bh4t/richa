import React, { useState, useEffect } from 'react';
import { Calendar, MapPin, Clock, Users } from 'lucide-react';
import { workshops } from '../data/workshops.js';

function WorkshopCard({ workshop, whatsappNumber }) {
  const [loading, setLoading] = useState(false);

  const status = workshop.status?.toLowerCase() || 'upcoming';
  const isUpcoming = status === 'upcoming';
  const isSoldOut = status === 'sold out';
  const accent = workshop.colorAccent || 'var(--color-black)';

  const handleRegisterClick = () => {
    setLoading(true);
    const message = `Hi Richa! \uD83D\uDC4B I would like to join your workshop "${workshop.title}" scheduled for ${workshop.date}. Please share booking details.`;
    const encodedText = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodedText}`;

    setTimeout(() => {
      window.open(whatsappUrl, '_blank');
      setLoading(false);
    }, 450);
  };

  return (
    <div
      style={{
        background: 'linear-gradient(145deg, rgba(255, 253, 248, 0.98), rgba(255, 240, 243, 0.55))',
        border: `2px solid ${accent}`,
        display: 'flex',
        flexDirection: 'column',
        height: '100%',
        position: 'relative',
        borderRadius: '16px',
        overflow: 'hidden',
        boxShadow: 'var(--shadow-flat)',
        transition: 'var(--transition-smooth)'
      }}
      className="refined-workshop-card"
    >
      {/* Visual Image Header */}
      <div
        style={{
          width: '100%',
          aspectRatio: '16/10',
          backgroundColor: 'var(--bg-beige)',
          overflow: 'hidden',
          position: 'relative'
        }}
      >
        <img
          src={workshop.image}
          alt={workshop.title}
          onError={(e) => {
            e.target.style.display = 'none';
          }}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            transition: 'transform 0.8s ease'
          }}
          className="workshop-img"
        />

        {/* Difficulty Badge Overlay (Top Left) */}
        <div
          style={{
            position: 'absolute',
            top: '16px',
            left: '16px',
            background: `linear-gradient(135deg, ${accent}, var(--color-orange))`,
            color: 'var(--color-white)',
            padding: '4px 10px',
            fontSize: '0.65rem',
            fontWeight: 700,
            textTransform: 'uppercase',
            letterSpacing: '0.08em',
            borderRadius: '4px',
            zIndex: 2
          }}
        >
          {workshop.difficulty}
        </div>

        {/* Status Label overlay (Top Right) */}
        <div style={{ position: 'absolute', top: '16px', right: '16px', zIndex: 2 }}>
          <span
            style={{
              padding: '4px 10px',
              fontSize: '0.62rem',
              textTransform: 'uppercase',
              letterSpacing: '0.12em',
              fontWeight: 800,
              backgroundColor: isUpcoming
                ? 'var(--color-emerald)'
                : isSoldOut
                ? 'var(--color-crimson)'
                : 'var(--color-black)',
              color: 'var(--color-white)',
              borderRadius: '4px'
            }}
          >
            {workshop.status}
          </span>
        </div>
      </div>

      {/* Details Area */}
      <div style={{ padding: '24px', display: 'flex', flexDirection: 'column', flexGrow: 1, textAlign: 'left' }}>
        <h3
          style={{
            fontFamily: 'var(--font-serif)',
            fontSize: '1.7rem',
            fontWeight: 400,
            color: 'var(--color-black)',
            marginBottom: '18px',
            lineHeight: 1.2
          }}
        >
          {workshop.title}
        </h3>

        {/* Metadata Details */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginBottom: '20px', flexGrow: 1 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '0.85rem', color: 'var(--text-muted)' }}>
            <Calendar size={14} style={{ color: accent }} />
            <span style={{ fontWeight: 600, color: 'var(--color-black)' }}>{workshop.date}</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '0.85rem', color: 'var(--text-muted)' }}>
            <Clock size={14} style={{ color: accent }} />
            <span>{workshop.time}</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '0.85rem', color: 'var(--text-muted)' }}>
            <MapPin size={14} style={{ color: accent }} />
            <span>{workshop.venue}</span>
          </div>
        </div>

        {/* Seats Remaining Progress Indicator */}
        {isUpcoming && workshop.seatsRemaining !== undefined && (
          <div style={{ marginBottom: '24px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '6px', fontSize: '0.78rem', fontWeight: 700 }}>
              <span style={{ color: 'var(--color-black)', display: 'flex', alignItems: 'center', gap: '4px' }}>
                <Users size={12} /> Seats Status
              </span>
              <span style={{ color: workshop.seatsRemaining <= 3 ? 'var(--color-crimson)' : 'var(--color-emerald)' }}>
                {workshop.seatsRemaining === 0 ? 'Fully Booked' : `Only ${workshop.seatsRemaining} left!`}
              </span>
            </div>
            {/* Visual Progress Bar */}
            <div style={{ width: '100%', height: '6px', backgroundColor: 'rgba(12,12,12,0.06)', borderRadius: '3px', overflow: 'hidden' }}>
              <div
                style={{
                  width: `${(workshop.seatsRemaining / 15) * 100}%`,
                  height: '100%',
                  background: workshop.seatsRemaining <= 3
                    ? 'linear-gradient(90deg, var(--color-crimson), var(--color-orange))'
                    : 'linear-gradient(90deg, var(--color-emerald), var(--color-turquoise))',
                  borderRadius: '3px'
                }}
              />
            </div>
          </div>
        )}

        {/* Price & Action row */}
        <div
          style={{
            borderTop: '1px solid var(--border-color)',
            paddingTop: '18px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '12px'
          }}
        >
          <div>
            <span style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--color-black)' }}>Schedule & Details</span>
          </div>

          <div style={{ minWidth: '140px' }}>
            {!isUpcoming ? (
              <button
                disabled
                style={{
                  width: '100%',
                  padding: '12px 14px',
                  backgroundColor: 'var(--bg-beige)',
                  color: 'var(--text-muted)',
                  border: '1px solid var(--border-color)',
                  cursor: 'not-allowed',
                  fontSize: '0.72rem',
                  fontWeight: 700,
                  textTransform: 'uppercase',
                  letterSpacing: '0.08em',
                  textAlign: 'center',
                  borderRadius: '4px'
                }}
              >
                Closed
              </button>
            ) : (
              <button
                onClick={handleRegisterClick}
                disabled={loading}
                className="btn-primary"
                style={{
                  width: '100%',
                  padding: '12px 14px',
                  fontSize: '0.72rem',
                  fontWeight: 700,
                  textTransform: 'uppercase',
                  letterSpacing: '0.08em',
                  background: `linear-gradient(135deg, ${accent}, var(--color-orange))`,
                  borderColor: 'transparent',
                  color: 'var(--color-white)',
                  height: '46px',
                  borderRadius: '4px'
                }}
              >
                {loading ? 'Booking...' : 'Join Class'}
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Workshops({ settings, limit, onNavigate }) {
  const [workshopsList, setWorkshopsList] = useState([]);
  const [isMobile, setIsMobile] = useState(false);
  const [showPast, setShowPast] = useState(false);
  const whatsappNumber = settings?.whatsappNumber || '919535232320';

  useEffect(() => {
    setWorkshopsList(workshops);

    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  const displayWorkshops = limit ? workshopsList.slice(0, limit) : workshopsList;
  const upcoming = displayWorkshops.find(ws => ws.status?.toLowerCase() === 'upcoming');
  const past = displayWorkshops.filter(ws => ws.id !== upcoming?.id);

  const handleNotifyMe = () => {
    const message = `Hi Richa! 👋 Please notify me when new workshops are available.`;
    const encodedText = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodedText}`;
    window.open(whatsappUrl, '_blank');
  };

  return (
    <section
      id="workshops"
      style={{
        paddingTop: '100px',
        paddingBottom: '160px',
        backgroundColor: '#D9A441',
        maxWidth: '100%',
        width: '100vw',
        marginLeft: 'calc(-50vw + 50%)',
        marginRight: 'calc(-50vw + 50%)',
        paddingLeft: 'max(40px, calc((100vw - 1200px)/2))',
        paddingRight: 'max(40px, calc((100vw - 1200px)/2))',
      }}
    >
      {/* Header */}
      <div className="section-header">
        <span className="section-subtitle" style={{ color: '#FFFDF8', fontWeight: 700 }}>Fine Art Academy</span>
        <h2 className="section-title" style={{ color: '#2B2B2B', fontStyle: 'normal' }}>Studio Masterclasses</h2>
        <p style={{ marginTop: '20px', color: '#2B2B2B', fontSize: '1.05rem', fontWeight: 300, maxWidth: '600px' }}>
          Immerse yourself in fine art masterclasses. Participate in hands-on workshops exploring color flow dynamics, palette knives, and charcoal sketching.
        </p>

        {/* Previous Workshops Trigger Button */}
        <div style={{ marginTop: '28px' }}>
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
      </div>

      {displayWorkshops.length > 0 ? (
        isMobile ? (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '36px', width: '100%' }}>
            {upcoming && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                <span style={{ fontSize: '0.72rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.15em', color: 'var(--color-crimson)', display: 'block', textAlign: 'left' }}>
                  Next Live Masterclass
                </span>
                <WorkshopCard workshop={upcoming} whatsappNumber={whatsappNumber} />
              </div>
            )}
            
            {past.length > 0 && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', marginTop: '12px' }}>
                <button
                  onClick={() => setShowPast(!showPast)}
                  className="btn-secondary"
                  style={{
                    width: '100%',
                    justifyContent: 'center',
                    height: '52px',
                    borderColor: 'var(--border-color-dark)',
                    fontSize: '0.76rem'
                  }}
                >
                  {showPast ? 'Hide Completed Workshops (—)' : 'Show Completed Workshops (+)'}
                </button>

                {showPast && (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
                    {past.map(ws => (
                      <WorkshopCard key={ws.id} workshop={ws} whatsappNumber={whatsappNumber} />
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '48px', width: '100%' }}>
            {/* Grid of display workshops (filters upcoming first) */}
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))',
                gap: '40px',
                width: '100%'
              }}
              className="workshops-grid"
            >
              {upcoming && (
                <WorkshopCard workshop={upcoming} whatsappNumber={whatsappNumber} />
              )}
            </div>

            {past.length > 0 && (
              <div style={{ textAlign: 'center', marginTop: '20px' }}>
                <button
                  onClick={() => setShowPast(!showPast)}
                  className="btn-secondary"
                  style={{
                    padding: '0 40px',
                    height: '54px',
                    fontSize: '0.78rem'
                  }}
                >
                  {showPast ? 'Hide Completed Masterclasses (—)' : 'Show Completed Masterclasses (+)'}
                </button>

                {showPast && (
                  <div
                    style={{
                      display: 'grid',
                      gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))',
                      gap: '40px',
                      width: '100%',
                      marginTop: '40px'
                    }}
                  >
                    {past.map((ws) => (
                      <div key={ws.id}>
                        <WorkshopCard
                          workshop={ws}
                          whatsappNumber={whatsappNumber}
                        />
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>
        )
      ) : (
        <div style={{ padding: '60px 0', textAlign: 'center' }}>
          <p style={{ fontFamily: 'var(--font-serif)', fontSize: '1.3rem', fontStyle: 'italic', color: 'var(--text-muted)', marginBottom: '24px' }}>
            No upcoming masterclasses are listed at this time.
          </p>
          <button onClick={handleNotifyMe} className="btn-primary" style={{ padding: '12px 30px' }}>
            Get Notified
          </button>
        </div>
      )}

      <style>{`
        .refined-workshop-card:hover {
          transform: translateY(-6px);
          box-shadow: var(--shadow-canvas);
        }
        .refined-workshop-card:hover .workshop-img {
          transform: scale(1.05);
        }
      `}</style>
    </section>
  );
}
