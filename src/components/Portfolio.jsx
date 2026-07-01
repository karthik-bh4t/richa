import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Lightbox from './Lightbox';
import { artworks } from '../data/artworks.js';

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

  const categories = ['All', 'Acrylic', 'Watercolor', 'Sketches', 'Murals', 'Custom Works'];

  const filteredArtworks = activeFilter === 'All'
    ? artworksList
    : artworksList.filter(art => art.category === activeFilter);

  const displayArtworks = limit ? filteredArtworks.slice(0, limit) : filteredArtworks;

  // Creative quote overlays to intersperse in the editorial layout for MoMA/Tate vibe
  const quotes = [
    {
      index: 2,
      text: "“Color is a power which directly influences the soul.”",
      author: "Wassily Kandinsky"
    },
    {
      index: 5,
      text: "“Art washes away from the soul the dust of everyday life.”",
      author: "Pablo Picasso"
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
        paddingLeft: 'max(40px, calc((100vw - 1200px)/2))',
        paddingRight: 'max(40px, calc((100vw - 1200px)/2))',
      }}
    >
      {/* Editorial Header */}
      <div className="section-header">
        <span className="section-subtitle" style={{ color: '#D9A441', fontWeight: 700 }}>Exhibition Catalog</span>
        <h2 className="section-title" style={{ color: '#FFFDF8', fontStyle: 'normal' }}>My Work</h2>
        <p style={{ marginTop: '20px', color: '#D4CEBF', fontSize: '1.05rem', fontWeight: 300, maxWidth: '600px' }}>
          A curated collection of original acrylic canvases, atmospheric watercolors, expressive charcoal studies, and monumental wall murals.
        </p>
      </div>

      {/* Museum Filters List */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'flex-start',
          gap: '12px',
          flexWrap: 'wrap',
          marginBottom: '64px',
          borderBottom: '1px solid rgba(255, 255, 255, 0.15)',
          paddingBottom: '20px'
        }}
      >
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveFilter(cat)}
            style={{
              padding: '6px 20px',
              fontFamily: 'var(--font-sans)',
              fontSize: '0.75rem',
              fontWeight: 600,
              textTransform: 'uppercase',
              letterSpacing: '0.15em',
              background: activeFilter === cat ? '#D9A441' : 'rgba(255, 253, 248, 0.85)',
              color: activeFilter === cat ? 'var(--color-white)' : 'var(--color-black)',
              border: '1px solid transparent',
              borderRadius: '999px',
              transition: 'var(--transition-quick)'
            }}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Asymmetric Editorial Masonry-Like Layout */}
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          gap: '80px',
          width: '100%'
        }}
      >
        {displayArtworks.length > 0 ? (
          <div className="editorial-gallery-grid">
            {displayArtworks.map((artwork, idx) => {
              const isSold = artwork.availability?.toLowerCase() === 'sold';
              const hasQuote = quotes.find(q => q.index === idx);

              // Interspersed custom spacing block sizes to make it asymmetrical
              const isLargeHero = idx % 5 === 0;
              const isLandscapeOffset = idx % 5 === 1;
              const isPortraitTall = idx % 5 === 3;

              let gridSpanClass = 'grid-item-medium';
              if (isLargeHero) gridSpanClass = 'grid-item-hero';
              else if (isLandscapeOffset) gridSpanClass = 'grid-item-offset';
              else if (isPortraitTall) gridSpanClass = 'grid-item-tall';

              return (
                <React.Fragment key={artwork.id}>
                  {/* Render Interspersed Quote Card */}
                  {hasQuote && (
                    <div
                      style={{
                        display: 'flex',
                        flexDirection: 'column',
                        justifyContent: 'center',
                        alignItems: 'flex-start',
                        padding: '48px',
                        background: 'linear-gradient(145deg, rgba(255, 243, 221, 0.96), rgba(255, 240, 243, 0.82))',
                        border: '1px solid rgba(211, 49, 91, 0.22)',
                        borderRadius: '8px',
                        textAlign: 'left',
                        gridColumn: 'span 1'
                      }}
                      className="gallery-quote-card"
                    >
                      <p
                        style={{
                          fontFamily: 'var(--font-serif)',
                          fontSize: '1.8rem',
                          fontStyle: 'italic',
                          color: 'var(--color-black)',
                          lineHeight: 1.3,
                          marginBottom: '20px'
                        }}
                      >
                        {hasQuote.text}
                      </p>
                      <span
                        style={{
                          fontFamily: 'var(--font-sans)',
                          fontSize: '0.72rem',
                          fontWeight: 700,
                          textTransform: 'uppercase',
                          letterSpacing: '0.15em',
                          color: 'var(--color-gold-dark)'
                        }}
                      >
                        — {hasQuote.author}
                      </span>
                    </div>
                  )}

                  {/* Render Artwork Frame */}
                  <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-60px' }}
                    transition={{ duration: 0.8, ease: 'easeOut' }}
                    onClick={() => setSelectedArtwork(artwork)}
                    style={{
                      cursor: 'pointer',
                      position: 'relative'
                    }}
                    className={`gallery-artwork-card ${gridSpanClass}`}
                  >
                    {/* The Museum White Mat & Frame */}
                    <div
                      style={{
                        background: isMobile ? 'transparent' : 'linear-gradient(145deg, rgba(255, 253, 248, 0.98), rgba(255, 243, 221, 0.72))',
                        border: isMobile ? 'none' : '1px solid rgba(12, 12, 12, 0.09)',
                        padding: isMobile ? '0' : (isLargeHero ? '32px' : '20px'),
                        display: 'flex',
                        flexDirection: 'column',
                        transition: 'var(--transition-smooth)'
                      }}
                      className="museum-matte-frame"
                    >
                      {/* Image Canvas Container */}
                      <div
                        style={{
                          position: 'relative',
                          width: '100%',
                          backgroundColor: 'var(--bg-beige)',
                          overflow: 'hidden',
                          boxShadow: isMobile ? 'none' : 'var(--shadow-inset)'
                        }}
                      >
                        <img
                          src={artwork.image}
                          alt={artwork.alt || artwork.title}
                          style={{
                            width: '100%',
                            display: 'block',
                            transition: 'transform 1.2s cubic-bezier(0.16, 1, 0.3, 1)'
                          }}
                          className="gallery-image"
                        />

                        {/* Rough hand-torn paper deckled border overlay */}
                        {!isMobile && (
                          <svg
                            viewBox="0 0 100 100"
                            preserveAspectRatio="none"
                            style={{
                              position: 'absolute',
                              top: 0,
                              left: 0,
                              width: '100%',
                              height: '100%',
                              pointerEvents: 'none',
                              zIndex: 2,
                            }}
                          >
                            <path
                              d="M -5,-5 L 105,-5 L 105,105 L -5,105 Z M 3,3 C 25,2 50,4 75,2 C 90,3 96,1 97,3 C 98,25 96,50 98,75 C 96,90 98,96 97,97 C 75,98 50,96 25,98 C 10,96 3,98 3,97 C 1,75 4,50 2,25 C 3,10 1,3 3,3 Z"
                              fill="#FFFDF8"
                              fillRule="evenodd"
                            />
                          </svg>
                        )}

                        {/* Availability Tag */}
                        <div
                          style={{
                            position: 'absolute',
                            top: '16px',
                            right: '16px',
                            background: isSold ? 'var(--color-black)' : 'linear-gradient(135deg, var(--color-teal), var(--color-turquoise))',
                            color: 'var(--color-white)',
                            padding: '4px 12px',
                            fontSize: '0.62rem',
                            textTransform: 'uppercase',
                            fontWeight: 700,
                            letterSpacing: '0.15em',
                            zIndex: 2
                          }}
                        >
                          {isSold ? 'Sold' : 'Available'}
                        </div>
                      </div>

                      {/* Museum Tag Metadata Label */}
                      <div
                        style={{
                          marginTop: '20px',
                          textAlign: 'left',
                          display: 'flex',
                          justifyContent: 'space-between',
                          alignItems: 'flex-start',
                          borderTop: isMobile ? '1px solid var(--border-color)' : 'none',
                          paddingTop: isMobile ? '12px' : '0'
                        }}
                      >
                        <div>
                          <h4
                            style={{
                              fontFamily: 'var(--font-serif)',
                              fontSize: isMobile ? '1.25rem' : '1.45rem',
                              fontWeight: 400,
                              color: 'var(--color-black)',
                              lineHeight: 1.15
                            }}
                          >
                            {artwork.title}
                          </h4>
                          <span
                            style={{
                              fontFamily: 'var(--font-sans)',
                              fontSize: '0.68rem',
                              color: 'var(--text-muted)',
                              textTransform: 'uppercase',
                              letterSpacing: '0.08em',
                              marginTop: '4px',
                              display: 'block'
                            }}
                          >
                            {artwork.medium} | {artwork.size}
                          </span>
                        </div>

                        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end' }}>
                          {artwork.price && (
                            <span
                              style={{
                                fontFamily: 'var(--font-sans)',
                                fontSize: '1rem',
                                fontWeight: 700,
                                color: 'var(--color-black)'
                              }}
                            >
                              ₹{artwork.price}
                            </span>
                          )}
                          {!isSold && isMobile && (
                            <span
                              style={{
                                fontFamily: 'var(--font-sans)',
                                fontSize: '0.62rem',
                                fontWeight: 700,
                                color: 'var(--color-gold-dark)',
                                textTransform: 'uppercase',
                                letterSpacing: '0.05em',
                                marginTop: '4px'
                              }}
                            >
                              Buy Artwork →
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                  </motion.div>
                </React.Fragment>
              );
            })}
          </div>
        ) : (
          <div style={{ padding: '80px 0', textAlign: 'center', color: 'var(--text-muted)' }}>
            <p style={{ fontFamily: 'var(--font-serif)', fontSize: '1.35rem', fontStyle: 'italic' }}>
              No artworks match the selected category.
            </p>
          </div>
        )}
      </div>

      {/* Immersive Lightbox Overlay */}
      <AnimatePresence>
        {selectedArtwork && (
          <Lightbox
            artwork={selectedArtwork}
            onClose={() => setSelectedArtwork(null)}
            whatsappNumber={settings?.whatsappNumber || '919535232320'}
          />
        )}
      </AnimatePresence>

      <style>{`
        /* Editorial Asymmetrical Grid Configuration */
        .editorial-gallery-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 60px;
          width: 100%;
        }

        .grid-item-hero {
          grid-column: span 2;
          max-width: 90%;
          margin: 0 auto;
        }

        .grid-item-offset {
          transform: translateY(40px);
        }

        .grid-item-tall {
          transform: translateY(-20px);
        }

        @media (max-width: 900px) {
          .editorial-gallery-grid {
            grid-template-columns: 1fr !important;
            gap: 40px !important;
          }
          .grid-item-hero, .grid-item-offset, .grid-item-tall {
            grid-column: span 1 !important;
            transform: translateY(0) !important;
            max-width: 100% !important;
          }
          .gallery-quote-card {
            padding: 30px !important;
          }
          .gallery-quote-card p {
            font-size: 1.45rem !important;
          }
        }

        /* Hover elevation and lighting */
        .gallery-artwork-card:hover .museum-matte-frame {
          transform: translateY(-8px);
          box-shadow: var(--shadow-premium);
          border-color: var(--color-gold);
        }

        .gallery-artwork-card:hover .gallery-image {
          transform: scale(1.03);
        }
      `}</style>
    </section>
  );
}
