import React from 'react';
import { ArrowLeft, Calendar, MapPin, Sparkles, MessageCircle, CheckCircle2 } from 'lucide-react';

export default function PreviousWorkshops({ settings, onNavigate }) {
  const pastWorkshops = [
    {
      id: 'past-001',
      title: 'Watercolor Bleed & Gradient Masterclass',
      date: 'Completed • Dec 2025',
      venue: 'Gokulam Studio, Mysore',
      image: '/assets/workshops/watercolor_class.webp',
      badge: 'POPULAR',
      highlights: ['Wet-on-wet water flow dynamics', 'Color blending & gradient washes', 'Botanical watercolor techniques'],
      quote: '“Learning color flow from Richa opened a whole new creative world for me!”'
    },
    {
      id: 'past-002',
      title: 'Heavy Textured Canvas & Palette Knife Workshop',
      date: 'Completed • Nov 2025',
      venue: 'Gokulam Studio, Mysore',
      image: '/assets/workshops/acrylic_texture.webp',
      badge: 'SOLD OUT',
      highlights: ['Impasto Modeling Paste application', 'Sculptural palette knife sculpting', '3D gold leafing accents'],
      quote: '“Deeply therapeutic session. Loved taking home my textured canvas!”'
    },
    {
      id: 'past-003',
      title: 'Charcoal Sketching & Value Contrast Workshop',
      date: 'Completed • Oct 2025',
      venue: 'Online Global Session',
      image: '/assets/workshops/charcoal_sketching.webp',
      badge: 'ONLINE BATCH',
      highlights: ['Willow charcoal smudging techniques', 'Chiaroscuro light & shadow values', 'Portrait shading principles'],
      quote: '“The online interaction felt just like being in the room with Richa.”'
    },
    {
      id: 'past-004',
      title: 'Traditional Indian Art & Motif Masterclass',
      date: 'Completed • Sep 2025',
      venue: 'Gokulam Studio, Mysore',
      image: '/assets/tutorials/watercolor_bleed.webp',
      badge: 'HERITAGE',
      highlights: ['Intricate Indian folk motifs', 'Tanjore gold leafing intro', 'Classical border ornamentation'],
      quote: '“Richa respects traditional techniques while making them accessible.”'
    }
  ];

  const handleInquire = (title) => {
    const message = `Hi Richa! 👋 I saw your past workshop "${title}" on your website. Please notify me when you host the next batch!`;
    const encoded = encodeURIComponent(message);
    const whatsappNumber = settings?.whatsappNumber || '919535232320';
    window.open(`https://wa.me/${whatsappNumber}?text=${encoded}`, '_blank');
  };

  return (
    <section
      id="previous-workshops"
      style={{
        paddingTop: '90px',
        paddingBottom: '140px',
        backgroundColor: '#1C252E',
        color: '#FFFDF8',
        maxWidth: '100%',
        width: '100vw',
        marginLeft: 'calc(-50vw + 50%)',
        marginRight: 'calc(-50vw + 50%)',
        paddingLeft: 'max(20px, calc((100vw - 1200px)/2))',
        paddingRight: 'max(20px, calc((100vw - 1200px)/2))',
        position: 'relative',
        boxSizing: 'border-box',
        overflowX: 'hidden'
      }}
    >
      {/* Back Button */}
      <div style={{ marginBottom: '32px' }}>
        <button
          onClick={() => {
            if (onNavigate) onNavigate('workshops');
            window.scrollTo({ top: 0, behavior: 'instant' });
          }}
          style={{
            backgroundColor: 'rgba(255, 253, 248, 0.1)',
            color: '#FFFDF8',
            border: '1px solid rgba(255, 253, 248, 0.2)',
            padding: '10px 20px',
            borderRadius: '24px',
            fontSize: '0.82rem',
            fontWeight: 700,
            cursor: 'pointer',
            display: 'inline-flex',
            alignItems: 'center',
            gap: '8px',
            transition: 'all 0.25s ease'
          }}
        >
          <ArrowLeft size={16} /> Back to Workshops
        </button>
      </div>

      {/* Header */}
      <div style={{ textAlign: 'center', marginBottom: '56px', padding: '0 10px' }}>
        <span
          style={{
            fontSize: '0.75rem',
            fontWeight: 800,
            letterSpacing: '0.2em',
            textTransform: 'uppercase',
            color: '#D9A441',
            display: 'inline-block',
            padding: '5px 14px',
            backgroundColor: 'rgba(217, 164, 65, 0.12)',
            borderRadius: '20px',
            border: '1px solid rgba(217, 164, 65, 0.3)',
            marginBottom: '12px'
          }}
        >
          STUDIO ARCHIVE
        </span>
        <h1
          style={{
            fontFamily: 'var(--font-serif)',
            fontSize: 'clamp(2.2rem, 5vw, 3.4rem)',
            fontWeight: 400,
            color: '#FFFDF8',
            marginBottom: '14px',
            lineHeight: 1.15
          }}
        >
          Previous Workshops
        </h1>
        <p
          style={{
            maxWidth: '640px',
            margin: '0 auto',
            color: '#F7F1E3',
            fontSize: '1.05rem',
            fontWeight: 300,
            lineHeight: 1.6
          }}
        >
          Explore photos, participant creations, and technique highlights from our completed fine art masterclasses.
        </p>
      </div>

      {/* Past Workshops Grid */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
          gap: '28px'
        }}
      >
        {pastWorkshops.map((ws) => (
          <div
            key={ws.id}
            style={{
              backgroundColor: 'rgba(255, 253, 248, 0.96)',
              borderRadius: '16px',
              overflow: 'hidden',
              boxShadow: '0 12px 30px rgba(0,0,0,0.2)',
              border: '1px solid rgba(217, 164, 65, 0.25)',
              color: '#2B2B2B',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              transition: 'transform 0.3s ease, box-shadow 0.3s ease'
            }}
            className="past-ws-card"
          >
            <div>
              {/* Image Frame */}
              <div style={{ width: '100%', height: '220px', position: 'relative', overflow: 'hidden', backgroundColor: '#F7F1E3' }}>
                <img
                  src={ws.image}
                  alt={ws.title}
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
                <span
                  style={{
                    position: 'absolute',
                    top: '12px',
                    right: '12px',
                    backgroundColor: '#C2622D',
                    color: '#FFFDF8',
                    fontSize: '0.65rem',
                    fontWeight: 800,
                    padding: '4px 10px',
                    borderRadius: '10px',
                    letterSpacing: '0.08em'
                  }}
                >
                  {ws.badge}
                </span>
              </div>

              {/* Body Content */}
              <div style={{ padding: '24px' }}>
                <div style={{ display: 'flex', gap: '14px', fontSize: '0.78rem', color: '#62574E', marginBottom: '10px', flexWrap: 'wrap' }}>
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                    <Calendar size={14} color="#C2622D" /> {ws.date}
                  </span>
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                    <MapPin size={14} color="#3A6E70" /> {ws.venue}
                  </span>
                </div>

                <h3
                  style={{
                    fontFamily: 'var(--font-serif)',
                    fontSize: '1.45rem',
                    fontWeight: 700,
                    color: '#2B2B2B',
                    marginBottom: '14px',
                    lineHeight: 1.25
                  }}
                >
                  {ws.title}
                </h3>

                {/* Highlights List */}
                <div style={{ marginBottom: '16px' }}>
                  {ws.highlights.map((h, i) => (
                    <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.85rem', color: '#4A3E3D', marginBottom: '6px' }}>
                      <CheckCircle2 size={14} color="#3A6E70" />
                      <span>{h}</span>
                    </div>
                  ))}
                </div>

                {/* Quote */}
                <p
                  style={{
                    fontStyle: 'italic',
                    fontSize: '0.88rem',
                    color: '#62574E',
                    backgroundColor: 'rgba(43,43,43,0.04)',
                    padding: '10px 14px',
                    borderRadius: '8px',
                    borderLeft: '3px solid #D9A441',
                    margin: 0
                  }}
                >
                  {ws.quote}
                </p>
              </div>
            </div>

            {/* Inquire Next Batch Button */}
            <div style={{ padding: '0 24px 24px 24px' }}>
              <button
                onClick={() => handleInquire(ws.title)}
                style={{
                  width: '100%',
                  backgroundColor: '#D9A441',
                  color: '#2B2B2B',
                  border: 'none',
                  padding: '12px 18px',
                  borderRadius: '24px',
                  fontSize: '0.8rem',
                  fontWeight: 800,
                  letterSpacing: '0.06em',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '6px'
                }}
              >
                <MessageCircle size={15} />
                Notify Me for Next Batch
              </button>
            </div>
          </div>
        ))}
      </div>

      <style>{`
        .past-ws-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 18px 40px rgba(0,0,0,0.25) !important;
        }
      `}</style>
    </section>
  );
}
