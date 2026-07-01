import React, { useState } from 'react';
import { shopItems } from '../data/shop.js';
import { ShoppingBag } from 'lucide-react';

export default function Shop({ settings, limit }) {
  const [activeFilter, setActiveFilter] = useState('All');
  const [buyingId, setBuyingId] = useState(null);

  const categories = ['All', 'Prints', 'Originals', 'Supplies'];

  const filteredItems = activeFilter === 'All'
    ? shopItems
    : shopItems.filter(item => item.category === activeFilter);

  const displayItems = limit ? filteredItems.slice(0, limit) : filteredItems;

  const handleBuyClick = (item) => {
    setBuyingId(item.id);
    const message = `Hi Richa! \uD83D\uDC4B I'm interested in purchasing the shop item "${item.title}" (${item.details}) priced at ₹${item.price}. Is it available?`;
    const encodedText = encodeURIComponent(message);
    const whatsappNumber = settings?.whatsappNumber || '919535232320';
    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodedText}`;

    setTimeout(() => {
      window.open(whatsappUrl, '_blank');
      setBuyingId(null);
    }, 450);
  };

  return (
    <section
      id="shop"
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
      {/* Page Header */}
      <div className="section-header">
        <span className="section-subtitle" style={{ color: '#FFFDF8', fontWeight: 700 }}>Boutique</span>
        <h2 className="section-title" style={{ color: '#2B2B2B', fontStyle: 'normal' }}>The Art Shop</h2>
        <p style={{ marginTop: '20px', color: '#2B2B2B', fontSize: '1.05rem', fontWeight: 300, maxWidth: '600px' }}>
          Acquire hand-signed fine art prints, original canvas paintings, and studio-grade supplies to start your own artistic journey.
        </p>
      </div>

      {/* Categories Filter */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'flex-start',
          gap: '12px',
          flexWrap: 'wrap',
          marginBottom: '56px',
          borderBottom: '1px solid rgba(43, 43, 43, 0.15)',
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
              background: activeFilter === cat ? 'var(--color-black)' : 'rgba(255, 253, 248, 0.85)',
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

      {/* Editorial Grid Layout */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))',
          gap: '48px',
          width: '100%'
        }}
        className="shop-grid"
      >
        {displayItems.map((item) => {
          const isSoldOut = item.availability?.toLowerCase() === 'sold out';

          return (
            <div
              key={item.id}
              style={{
                background: 'linear-gradient(145deg, rgba(255, 253, 248, 0.98), rgba(234, 248, 255, 0.78))',
                border: '1px solid rgba(0, 167, 157, 0.18)',
                borderRadius: '16px',
                overflow: 'hidden',
                display: 'flex',
                flexDirection: 'column',
                position: 'relative',
                transition: 'var(--transition-smooth)'
              }}
              className="shop-card"
            >
              {/* Product Image Frame */}
              <div
                style={{
                  width: '100%',
                  aspectRatio: '1/1',
                  backgroundColor: 'var(--bg-beige)',
                  overflow: 'hidden',
                  position: 'relative'
                }}
              >
                <img
                  src={item.image}
                  alt={item.title}
                  onError={(e) => {
                    e.target.style.display = 'none';
                  }}
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    transition: 'transform 0.8s ease'
                  }}
                  className="shop-img"
                />

                {/* Sold out overlay */}
                {isSoldOut && (
                  <div
                    style={{
                      position: 'absolute',
                      top: 0,
                      left: 0,
                      width: '100%',
                      height: '100%',
                      backgroundColor: 'rgba(252, 250, 246, 0.8)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      zIndex: 2
                    }}
                  >
                    <span
                      style={{
                        padding: '8px 20px',
                        border: '1px solid var(--color-black)',
                        fontFamily: 'var(--font-sans)',
                        fontWeight: 600,
                        textTransform: 'uppercase',
                        letterSpacing: '0.15em',
                        fontSize: '0.8rem',
                        color: 'var(--color-black)'
                      }}
                    >
                      Sold Out
                    </span>
                  </div>
                )}

                {/* Category tag */}
                <div
                  style={{
                    position: 'absolute',
                    top: '16px',
                    left: '16px',
                    background: 'linear-gradient(135deg, var(--color-lemon), var(--color-gold))',
                    color: 'var(--color-black)',
                    padding: '4px 10px',
                    fontSize: '0.65rem',
                    fontWeight: 700,
                    textTransform: 'uppercase',
                    letterSpacing: '0.1em',
                    boxShadow: 'var(--shadow-flat)',
                    zIndex: 1
                  }}
                >
                  {item.category}
                </div>
              </div>

              {/* Product Info Block */}
              <div
                style={{
                  padding: '28px',
                  display: 'flex',
                  flexDirection: 'column',
                  flexGrow: 1,
                  textAlign: 'left'
                }}
              >
                <h3
                  style={{
                    fontFamily: 'var(--font-serif)',
                    fontSize: '1.45rem',
                    fontWeight: 400,
                    marginBottom: '10px',
                    lineHeight: 1.25
                  }}
                >
                  {item.title}
                </h3>
                <p
                  style={{
                    fontSize: '0.85rem',
                    color: 'var(--text-muted)',
                    marginBottom: '20px',
                    lineHeight: 1.6,
                    fontWeight: 300,
                    flexGrow: 1
                  }}
                >
                  {item.description}
                </p>

                {/* Pricing and Info Table */}
                <div
                  style={{
                    borderTop: '1px solid var(--border-color)',
                    paddingTop: '16px',
                    marginBottom: '24px',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center'
                  }}
                >
                  <span style={{ fontSize: '0.75rem', textTransform: 'uppercase', color: 'var(--text-muted)', letterSpacing: '0.05em' }}>
                    {item.details}
                  </span>
                  <span style={{ fontSize: '1.2rem', fontWeight: 600, color: 'var(--color-black)' }}>
                    ₹{item.price}
                  </span>
                </div>

                {/* Buy Button */}
                <button
                  disabled={isSoldOut || buyingId === item.id}
                  onClick={() => handleBuyClick(item)}
                  className="btn-primary"
                  style={{
                    width: '100%',
                    padding: '14px',
                    fontSize: '0.75rem',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '8px',
                    background: isSoldOut ? 'var(--bg-beige)' : 'linear-gradient(135deg, var(--color-teal), var(--color-ultramarine))',
                    borderColor: isSoldOut ? 'var(--border-color)' : 'transparent',
                    color: isSoldOut ? 'var(--text-muted)' : 'var(--color-white)',
                    cursor: isSoldOut ? 'not-allowed' : 'pointer'
                  }}
                >
                  <ShoppingBag size={14} />
                  {buyingId === item.id ? 'Opening WhatsApp...' : isSoldOut ? 'Temporarily Unavailable' : 'Order via WhatsApp'}
                </button>
              </div>
            </div>
          );
        })}
      </div>

      <style>{`
        .shop-card:hover {
          border-color: var(--color-gold) !important;
          box-shadow: var(--shadow-canvas) !important;
        }
        .shop-card:hover .shop-img {
          transform: scale(1.04);
        }
      `}</style>
    </section>
  );
}
