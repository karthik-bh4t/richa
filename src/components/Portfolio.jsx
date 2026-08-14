import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Lightbox from './Lightbox';
import { artworks } from '../data/artworks.js';
import { Building2, UtensilsCrossed, Compass, GraduationCap, LandPlot, MapPin, Sparkles } from 'lucide-react';

export default function Portfolio({ settings, limit }) {
  const [activeFilter, setActiveFilter] = useState('All');
  const [selectedArtwork, setSelectedArtwork] = useState(null);
  const [artworksList, setArtworksList] = useState([]);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    setArtworksList(artworks);
    const checkMobile = () => setIsMobile(window.innerWidth < 800);
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  const categories = ['All', 'Murals', 'Acrylic', 'Traditional Indian Art', 'Custom Works'];

  const filteredArtworks = activeFilter === 'All'
    ? artworksList
    : artworksList.filter(art => art.category === activeFilter);

  const displayArtworks = limit ? filteredArtworks.slice(0, limit) : filteredArtworks;

  const collaborations = [
    {
      id: 'collab-1',
      title: '10x International School Mysore',
      subtitle: 'Monumental Courtyard Fresco & Wall Mural',
      description: 'Commissioned to design and paint the grand multi-story Mysuru Dasara elephant procession mural featuring traditional royal guards, golden archways, and vibrant heritage colors.',
      icon: Building2,
      location: 'Mysuru, Karnataka',
      tag: 'CAMPUS ART INSTALLATION'
    },
    {
      id: 'collab-2',
      title: 'Mumbai Chai Cafe',
      subtitle: 'Commercial Interior Murals & Aesthetic Theme',
      description: 'Hand-painted iconic retro Indian wall murals and vintage artistic decor themes across café branches in Mysuru, Hunsur, and Hyderabad.',
      icon: UtensilsCrossed,
      location: 'Mysuru • Hunsur • Hyderabad',
      tag: 'COMMERCIAL CAFE ART'
    },
    {
      id: 'collab-3',
      title: 'Interior Designers & Architects',
      subtitle: 'Custom Fine Art & Architectural Commissions',
      description: 'Created bespoke fine art canvases, 3D textured murals, and luxury accent pieces for renowned interior designers and architectural studios.',
      icon: Compass,
      location: 'Bengaluru & Mysuru',
      tag: 'ARCHITECTURAL ARTWORK'
    },
    {
      id: 'collab-4',
      title: 'DePaul International School',
      subtitle: 'Lead Art Educator & Curriculum Direction',
      description: 'Served as resident Art Educator, mentoring students in fine art principles, acrylic painting techniques, line work, and creative expression.',
      icon: GraduationCap,
      location: 'Mysuru',
      tag: 'ACADEMIC ART DIRECTION'
    },
    {
      id: 'collab-5',
      title: 'Jagannatha Center of Art & Culture',
      subtitle: 'Hosted Fine Art Camps & Creative Workshops',
      description: 'Organized and conducted intensive fine art camps, traditional folk art masterclasses, and community workshops for art lovers and aspiring artists.',
      icon: LandPlot,
      location: 'Mysuru, Karnataka',
      tag: 'CULTURAL ART CAMPS'
    }
  ];

  return (
    <section
      id="portfolio"
      style={{
        paddingTop: '100px',
        paddingBottom: '160px',
        backgroundColor: '#3A6E70',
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
      {/* Editorial Header */}
      <div className="section-header" style={{ marginBottom: '48px' }}>
        <span className="section-subtitle" style={{ color: '#D9A441', fontWeight: 700 }}>Exhibition & Works</span>
        <h2 className="section-title" style={{ color: '#FFFDF8', fontStyle: 'normal' }}>My Work</h2>
        <p style={{ marginTop: '16px', color: '#D4CEBF', fontSize: '1.05rem', fontWeight: 300, maxWidth: '640px' }}>
          Explore key commercial collaborations, institution projects, original paintings, wall murals, and fine art collections.
        </p>
      </div>

      {/* Dedicated My Collaborations Section (Positioned BEFORE artwork display) */}
      <div
        id="my-collaborations"
        style={{
          marginBottom: '80px',
          textAlign: 'left'
        }}
      >
        <div style={{ marginBottom: '32px' }}>
          <span
            style={{
              fontSize: '0.75rem',
              fontWeight: 800,
              letterSpacing: '0.2em',
              textTransform: 'uppercase',
              color: '#D9A441',
              display: 'inline-block',
              padding: '6px 16px',
              backgroundColor: 'rgba(217, 164, 65, 0.15)',
              borderRadius: '20px',
              border: '1px solid rgba(217, 164, 65, 0.3)',
              marginBottom: '14px'
            }}
          >
            INSTITUTIONS & COMMERCIAL PROJECTS
          </span>
          <h3
            style={{
              fontFamily: 'var(--font-serif)',
              fontSize: 'clamp(1.8rem, 4vw, 2.6rem)',
              fontWeight: 400,
              color: '#FFFDF8',
              marginBottom: '10px',
              lineHeight: 1.2
            }}
          >
            My Collaborations
          </h3>
          <p style={{ color: '#F7F1E3', fontSize: '1rem', fontWeight: 300, maxWidth: '720px', margin: 0, lineHeight: 1.6 }}>
            Prominent wall mural projects, cafe interior artworks, architectural commissions, academic teaching, and cultural art retreats.
          </p>
        </div>

        {/* Collaborations Attractive List (No individual card boxes) */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            width: '100%',
            borderTop: '1px solid rgba(255, 255, 255, 0.2)',
            borderBottom: '1px solid rgba(255, 255, 255, 0.2)',
          }}
        >
          {collaborations.map((collab, index) => {
            const IconComp = collab.icon;

            return (
              <div
                key={collab.id}
                className="collab-list-item"
                style={{
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: '24px',
                  padding: '26px 20px',
                  borderBottom: index !== collaborations.length - 1 ? '1px solid rgba(255, 255, 255, 0.12)' : 'none',
                  borderLeft: '4px solid transparent',
                  borderRadius: '6px',
                  transition: 'all 0.3s ease',
                  cursor: 'default'
                }}
              >
                {/* Icon Badge */}
                <div
                  style={{
                    width: '46px',
                    height: '46px',
                    borderRadius: '12px',
                    backgroundColor: 'rgba(217, 164, 65, 0.15)',
                    border: '1px solid rgba(217, 164, 65, 0.3)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: '#D9A441',
                    flexShrink: 0,
                    marginTop: '2px'
                  }}
                >
                  <IconComp size={22} />
                </div>

                {/* Main Content Details */}
                <div style={{ flex: 1 }}>
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      flexWrap: 'wrap',
                      gap: '12px',
                      marginBottom: '6px'
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '14px', flexWrap: 'wrap' }}>
                      <h4
                        style={{
                          fontFamily: 'var(--font-serif)',
                          fontSize: '1.35rem',
                          fontWeight: 600,
                          color: '#FFFDF8',
                          margin: 0,
                          lineHeight: 1.25
                        }}
                      >
                        {collab.title}
                      </h4>
                      <span
                        style={{
                          fontSize: '0.65rem',
                          fontWeight: 800,
                          letterSpacing: '0.12em',
                          color: '#D9A441',
                          backgroundColor: 'rgba(217, 164, 65, 0.15)',
                          border: '1px solid rgba(217, 164, 65, 0.25)',
                          padding: '3px 10px',
                          borderRadius: '12px',
                          textTransform: 'uppercase'
                        }}
                      >
                        {collab.tag}
                      </span>
                    </div>

                    <div
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '6px',
                        fontSize: '0.82rem',
                        fontWeight: 600,
                        color: '#D9A441'
                      }}
                    >
                      <MapPin size={15} color="#D9A441" />
                      <span>{collab.location}</span>
                    </div>
                  </div>

                  <p style={{ fontSize: '0.9rem', color: '#D9A441', fontWeight: 500, marginBottom: '8px', marginTop: '2px' }}>
                    {collab.subtitle}
                  </p>

                  <p style={{ fontSize: '0.92rem', color: '#EAE6DF', lineHeight: 1.6, fontWeight: 300, margin: 0 }}>
                    {collab.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Original Artworks Gallery Header & Filters */}
      <div style={{ marginTop: '80px', marginBottom: '24px' }}>
        <h3
          style={{
            fontFamily: 'var(--font-serif)',
            fontSize: 'clamp(1.8rem, 4vw, 2.4rem)',
            fontWeight: 400,
            color: '#FFFDF8',
            marginBottom: '16px'
          }}
        >
          Artwork Gallery
        </h3>
      </div>

      {/* Category Filters */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'flex-start',
          gap: '12px',
          flexWrap: 'wrap',
          marginBottom: '48px',
          borderBottom: '1px solid rgba(255, 255, 255, 0.15)',
          paddingBottom: '20px'
        }}
      >
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveFilter(cat)}
            style={{
              padding: '8px 22px',
              fontFamily: 'var(--font-sans)',
              fontSize: '0.75rem',
              fontWeight: 700,
              textTransform: 'uppercase',
              letterSpacing: '0.15em',
              background: activeFilter === cat ? '#D9A441' : 'rgba(255, 253, 248, 0.92)',
              color: activeFilter === cat ? '#2B2B2B' : '#1C252E',
              border: 'none',
              borderRadius: '999px',
              cursor: 'pointer',
              transition: 'var(--transition-quick)'
            }}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Authentic Artwork Gallery Grid */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
          gap: '32px',
          width: '100%',
          marginBottom: '100px'
        }}
      >
        {displayArtworks.map((artwork) => (
          <div
            key={artwork.id}
            onClick={() => setSelectedArtwork(artwork)}
            style={{
              backgroundColor: 'rgba(255, 253, 248, 0.96)',
              borderRadius: '16px',
              overflow: 'hidden',
              boxShadow: '0 12px 30px rgba(0,0,0,0.18)',
              border: '1px solid rgba(217, 164, 65, 0.25)',
              cursor: 'pointer',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              transition: 'transform 0.3s ease, box-shadow 0.3s ease'
            }}
            className="artwork-grid-card"
          >
            {/* Image Frame Plate with contain/fit protection so full image is visible */}
            <div
              style={{
                width: '100%',
                backgroundColor: '#12181F',
                position: 'relative',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                padding: '16px',
                minHeight: '340px'
              }}
            >
              <img
                src={artwork.image}
                alt={artwork.alt || artwork.title}
                style={{
                  maxWidth: '100%',
                  maxHeight: '480px',
                  objectFit: 'contain',
                  borderRadius: '6px',
                  boxShadow: '0 8px 24px rgba(0,0,0,0.4)',
                  transition: 'transform 0.5s ease'
                }}
                className="artwork-img-fit"
              />

              <span
                style={{
                  position: 'absolute',
                  top: '16px',
                  right: '16px',
                  backgroundColor: '#D9A441',
                  color: '#2B2B2B',
                  fontSize: '0.65rem',
                  fontWeight: 800,
                  padding: '4px 10px',
                  borderRadius: '10px',
                  letterSpacing: '0.08em'
                }}
              >
                {artwork.category}
              </span>
            </div>

            {/* Artwork Details */}
            <div style={{ padding: '24px', textAlign: 'left', color: '#2B2B2B' }}>
              <h3
                style={{
                  fontFamily: 'var(--font-serif)',
                  fontSize: '1.45rem',
                  fontWeight: 700,
                  color: '#2B2B2B',
                  marginBottom: '8px',
                  lineHeight: 1.25
                }}
              >
                {artwork.title}
              </h3>
              <p style={{ fontSize: '0.82rem', color: '#62574E', marginBottom: '12px', fontWeight: 600 }}>
                {artwork.medium} • {artwork.size}
              </p>
              <p style={{ fontSize: '0.88rem', color: '#4A3E3D', lineHeight: 1.5, fontWeight: 300, margin: 0 }}>
                {artwork.story}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Lightbox Modal */}
      {selectedArtwork && (
        <Lightbox
          artwork={selectedArtwork}
          onClose={() => setSelectedArtwork(null)}
          settings={settings}
        />
      )}

      <style>{`
        .artwork-grid-card:hover {
          transform: translateY(-6px);
          box-shadow: 0 20px 40px rgba(0,0,0,0.25) !important;
        }
        .artwork-grid-card:hover .artwork-img-fit {
          transform: scale(1.03);
        }
        .collab-list-item:hover {
          background-color: rgba(255, 255, 255, 0.07);
          border-left-color: #D9A441 !important;
          padding-left: 28px !important;
        }
        @media (max-width: 640px) {
          .collab-list-item {
            flex-direction: column !important;
            gap: 14px !important;
            padding-left: 14px !important;
          }
          .collab-list-item:hover {
            padding-left: 18px !important;
          }
        }
      `}</style>
    </section>
  );
}
