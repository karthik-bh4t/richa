import React, { useState, useEffect } from 'react';
import { Quote } from 'lucide-react';
import { testimonials as testimonialsData } from '../data/testimonials.js';

export default function Testimonials() {
  const [testimonials, setTestimonials] = useState([]);

  useEffect(() => {
    setTestimonials(testimonialsData);
  }, []);

  return (
    <section id="testimonials" style={{ borderTop: '1px solid var(--border-color)', borderBottom: '1px solid var(--border-color)' }}>
      {/* Section Header */}
      <div className="section-header">
        <span className="section-subtitle">Reviews</span>
        <h2 className="section-title">Collector & Student Stories</h2>
      </div>

      {/* Grid Layout */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: '40px',
          width: '100%',
        }}
      >
        {testimonials.map((test) => (
          <div
            key={test.id}
            style={{
              backgroundColor: 'var(--color-white)',
              padding: '40px 32px',
              borderRadius: '6px',
              border: '1px solid var(--border-color)',
              boxShadow: 'var(--shadow-soft)',
              display: 'flex',
              flexDirection: 'column',
              textAlign: 'left',
              position: 'relative',
            }}
            className="testimonial-card"
          >
            {/* Top quote icon decoration */}
            <Quote
              size={32}
              style={{
                color: 'var(--color-gold)',
                opacity: 0.15,
                position: 'absolute',
                top: '24px',
                right: '24px',
              }}
            />

            {/* Testimonial Quote */}
            <p
              style={{
                fontFamily: 'var(--font-serif)',
                fontStyle: 'italic',
                fontSize: '1.25rem',
                lineHeight: 1.6,
                color: 'var(--color-charcoal-light)',
                marginBottom: '24px',
                position: 'relative',
                zIndex: 1,
              }}
            >
              “{test.quote}”
            </p>

            {/* Author */}
            <div style={{ marginTop: 'auto' }}>
              <h4
                style={{
                  fontFamily: 'var(--font-sans)',
                  fontSize: '0.95rem',
                  fontWeight: 600,
                  color: 'var(--color-charcoal)',
                }}
              >
                {test.author}
              </h4>
              <span
                style={{
                  fontFamily: 'var(--font-sans)',
                  fontSize: '0.75rem',
                  color: 'var(--text-muted)',
                  textTransform: 'uppercase',
                  letterSpacing: '0.05em',
                  marginTop: '2px',
                  display: 'block',
                }}
              >
                {test.role}
              </span>
            </div>
          </div>
        ))}
      </div>

      <style>{`
        .testimonial-card {
          transition: var(--transition-quick);
        }
        .testimonial-card:hover {
          transform: translateY(-3px);
          box-shadow: var(--shadow-medium) !important;
          border-color: var(--color-gold) !important;
        }
      `}</style>
    </section>
  );
}
