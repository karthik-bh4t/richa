import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { X, Send, Heart } from 'lucide-react';

export default function Lightbox({ artwork, onClose, whatsappNumber }) {
  const [loading, setLoading] = useState(false);
  const [favorite, setFavorite] = useState(false);

  if (!artwork) return null;

  const handleBuyClick = () => {
    setLoading(true);
    
    // Dynamic WhatsApp checkout message
    const text = `Hi Richa! \uD83D\uDC4B I'm interested in purchasing the original painting "${artwork.title}" (${artwork.medium}, ${artwork.size}) listed at ₹${artwork.price}. Is it still available?`;
    const encodedText = encodeURIComponent(text);
    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodedText}`;

    setTimeout(() => {
      window.open(whatsappUrl, '_blank');
      setLoading(false);
    }, 450);
  };

  const handleBackdropClick = (e) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  const isSold = artwork.availability?.toLowerCase() === 'sold';

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
      onClick={handleBackdropClick}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100vw',
        height: '100vh',
        backgroundColor: 'rgba(12, 12, 12, 0.93)', // Deep soot overlay
        backdropFilter: 'blur(10px)',
        WebkitBackdropFilter: 'blur(10px)',
        zIndex: 99999,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '24px',
      }}
    >
      {/* Lightbox Modal Box */}
      <motion.div
        drag="x"
        dragConstraints={{ left: 0, right: 0 }}
        dragElastic={0.5}
        onDragEnd={(e, info) => {
          if (Math.abs(info.offset.x) > 120) {
            onClose();
          }
        }}
        initial={{ scale: 0.97, y: 15, opacity: 0 }}
        animate={{ scale: 1, y: 0, opacity: 1 }}
        exit={{ scale: 0.97, y: 15, opacity: 0 }}
        transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
        style={{
          backgroundColor: 'var(--color-white)',
          width: '100%',
          maxWidth: '1000px',
          maxHeight: '92vh',
          display: 'grid',
          gridTemplateColumns: '1.25fr 0.75fr',
          overflow: 'hidden',
          boxShadow: 'var(--shadow-premium)',
          position: 'relative',
          touchAction: 'none',
        }}
        className="lightbox-modal"
      >
        {/* Absolute Top Toolbar Controls */}
        <div style={{ position: 'absolute', top: '20px', right: '20px', display: 'flex', gap: '8px', zIndex: 12 }}>
          {/* Favorite button */}
          <button
            onClick={() => setFavorite(!favorite)}
            style={{
              backgroundColor: 'var(--color-white)',
              border: '1px solid var(--border-color)',
              width: '42px',
              height: '42px',
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: favorite ? 'var(--color-crimson)' : 'var(--color-black)',
              transition: 'var(--transition-quick)'
            }}
          >
            <Heart size={16} fill={favorite ? 'var(--color-crimson)' : 'none'} />
          </button>

          {/* Close button */}
          <button
            onClick={onClose}
            style={{
              backgroundColor: 'var(--color-white)',
              border: '1px solid var(--border-color)',
              width: '42px',
              height: '42px',
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'var(--color-black)',
              transition: 'var(--transition-quick)',
            }}
            className="lightbox-close-btn"
            aria-label="Close exhibition modal"
          >
            <X size={18} />
          </button>
        </div>

        {/* Left Section: Immersive Artwork Matting */}
        <div
          style={{
            backgroundColor: 'var(--bg-beige)',
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 250 250' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='paperNoise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23paperNoise)'/%3E%3C/svg%3E")`,
            backgroundSize: '250px 250px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '40px',
            position: 'relative',
            maxHeight: '68vh',
            minHeight: '360px',
          }}
          className="lightbox-image-container"
        >
          <div
            style={{
              position: 'relative',
              width: '100%',
              height: '100%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            {/* White Museum Gesso Board Frame */}
            <div
              style={{
                width: '100%',
                maxHeight: '100%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                boxShadow: '0 12px 40px rgba(12, 12, 12, 0.25)',
                backgroundColor: 'var(--color-white)',
                border: '16px solid var(--color-white)',
                position: 'relative'
              }}
            >
              <img
                src={artwork.image}
                alt={artwork.alt || artwork.title}
                onError={(e) => {
                  e.target.style.display = 'none';
                }}
                style={{
                  maxWidth: '100%',
                  maxHeight: '52vh',
                  objectFit: 'contain',
                  display: 'block',
                }}
              />
            </div>
          </div>
        </div>

        {/* Right Section: Curator Details Sheet */}
        <div
          style={{
            padding: '48px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            textAlign: 'left',
            backgroundColor: 'var(--color-white)',
            borderLeft: '1px solid var(--border-color)',
            overflowY: 'auto'
          }}
          className="lightbox-details-container"
        >
          {/* Label Status Header */}
          <div style={{ marginBottom: '16px' }}>
            <span
              style={{
                display: 'inline-block',
                padding: '4px 10px',
                fontSize: '0.65rem',
                textTransform: 'uppercase',
                letterSpacing: '0.15em',
                fontWeight: 700,
                backgroundColor: isSold ? 'rgba(140, 28, 32, 0.08)' : 'rgba(13, 92, 58, 0.08)',
                color: isSold ? 'var(--color-crimson)' : 'var(--color-emerald)',
              }}
            >
              {isSold ? 'Sold / Private Collection' : 'Available for Acquisition'}
            </span>
          </div>

          {/* Title */}
          <h3
            style={{
              fontFamily: 'var(--font-serif)',
              fontSize: '2.4rem',
              fontWeight: 300,
              lineHeight: 1.1,
              color: 'var(--color-black)',
              marginBottom: '8px',
            }}
          >
            {artwork.title}
          </h3>

          <span
            style={{
              fontFamily: 'var(--font-sans)',
              fontSize: '0.8rem',
              color: 'var(--color-gold-dark)',
              fontWeight: 600,
              textTransform: 'uppercase',
              letterSpacing: '0.1em',
              display: 'block',
              marginBottom: '28px'
            }}
          >
            Richa's Fine Art Series
          </span>

          {/* Metadata Specs Table */}
          <div style={{ borderTop: '1px solid var(--border-color)', borderBottom: '1px solid var(--border-color)', padding: '20px 0', marginBottom: '32px' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
              <tbody>
                <tr style={{ borderBottom: '1px solid rgba(0,0,0,0.03)' }}>
                  <td style={{ padding: '10px 0', color: 'var(--text-muted)', fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.1em', fontWeight: 600 }}>Medium</td>
                  <td style={{ padding: '10px 0', textAlign: 'right', fontWeight: 500, color: 'var(--color-black)', fontSize: '0.9rem' }}>{artwork.medium}</td>
                </tr>
                <tr style={{ borderBottom: '1px solid rgba(0,0,0,0.03)' }}>
                  <td style={{ padding: '10px 0', color: 'var(--text-muted)', fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.1em', fontWeight: 600 }}>Dimensions</td>
                  <td style={{ padding: '10px 0', textAlign: 'right', fontWeight: 500, color: 'var(--color-black)', fontSize: '0.9rem' }}>{artwork.size}</td>
                </tr>
                {artwork.price && (
                  <tr>
                    <td style={{ padding: '10px 0', color: 'var(--text-muted)', fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.1em', fontWeight: 600 }}>Price</td>
                    <td style={{ padding: '10px 0', textAlign: 'right', fontWeight: 700, color: 'var(--color-black)', fontSize: '1.2rem' }}>₹{artwork.price}</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          {/* Action Trigger */}
          <div>
            {isSold ? (
              <button
                disabled
                style={{
                  width: '100%',
                  padding: '16px',
                  backgroundColor: 'var(--bg-beige)',
                  color: 'var(--text-muted)',
                  border: '1px solid var(--border-color)',
                  cursor: 'not-allowed',
                  fontWeight: 600,
                  fontSize: '0.75rem',
                  letterSpacing: '0.15em',
                  textTransform: 'uppercase',
                }}
              >
                Artwork Acquired
              </button>
            ) : (
              <button
                onClick={handleBuyClick}
                disabled={loading}
                className="btn-primary"
                style={{
                  width: '100%',
                  padding: '18px',
                  fontSize: '0.78rem',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '10px',
                }}
              >
                {loading ? (
                  'Contacting Artist...'
                ) : (
                  <>
                    <Send size={14} />
                    Inquire for Acquisition
                  </>
                )}
              </button>
            )}
          </div>
        </div>
      </motion.div>

      <style>{`
        @media (max-width: 850px) {
          .lightbox-modal {
            grid-template-columns: 1fr !important;
            max-height: 94vh !important;
            overflow-y: auto !important;
          }
          .lightbox-image-container {
            padding: 24px !important;
            max-height: 42vh !important;
            min-height: 260px !important;
          }
          .lightbox-details-container {
            padding: 32px 24px !important;
            border-left: none !important;
            border-top: 1px solid var(--border-color) !important;
          }
          .lightbox-close-btn {
            top: 12px !important;
            right: 12px !important;
          }
        }
      `}</style>
    </motion.div>
  );
}
