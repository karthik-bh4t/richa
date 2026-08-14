import React, { useState } from 'react';
import { Quote, Star, User, Sparkles, ChevronLeft, ChevronRight } from 'lucide-react';
import { testimonials as testimonialsData } from '../data/testimonials.js';

export default function Testimonials() {
  const [activeTab, setActiveTab] = useState('All');

  const categories = ['All', 'Collector Journey', 'Student Journey', 'Workshop Journey'];

  const filteredTestimonials = activeTab === 'All'
    ? testimonialsData
    : testimonialsData.filter((t) => t.tag === activeTab);

  return (
    <section
      id="testimonials"
      style={{
        paddingTop: '60px',
        paddingBottom: '40px',
        width: '100%',
        position: 'relative'
      }}
    >
      {/* Section Header */}
      <div className="section-header" style={{ marginBottom: '32px', textAlign: 'center' }}>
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
          TESTIMONIALS & IMPACT
        </span>
        <h2
          style={{
            fontFamily: 'var(--font-serif)',
            fontSize: 'clamp(1.8rem, 4vw, 2.8rem)',
            fontWeight: 400,
            color: '#FFFDF8',
            marginBottom: '12px',
            lineHeight: 1.2
          }}
        >
          Collector & Students Journey
        </h2>
        <p
          style={{
            fontSize: '0.98rem',
            color: '#F7F1E3',
            maxWidth: '600px',
            margin: '0 auto',
            fontWeight: 300,
            lineHeight: 1.6,
            padding: '0 16px'
          }}
        >
          Real stories from art collectors, workshop attendees, and students who have discovered their creative spark at Richa’s Art Club.
        </p>
      </div>

      {/* Category Tabs Filter */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'center',
          gap: '8px',
          flexWrap: 'wrap',
          marginBottom: '32px',
          padding: '0 12px'
        }}
      >
        {categories.map((cat) => {
          const isActive = activeTab === cat;
          return (
            <button
              key={cat}
              onClick={() => setActiveTab(cat)}
              style={{
                backgroundColor: isActive ? '#D9A441' : 'rgba(255, 253, 248, 0.1)',
                color: isActive ? '#2B2B2B' : '#FFFDF8',
                border: isActive ? '1px solid #D9A441' : '1px solid rgba(255, 253, 248, 0.2)',
                padding: '8px 16px',
                borderRadius: '20px',
                fontSize: '0.8rem',
                fontWeight: isActive ? 700 : 500,
                cursor: 'pointer',
                transition: 'all 0.25s ease',
                whiteSpace: 'nowrap'
              }}
            >
              {cat}
            </button>
          );
        })}
      </div>

      {/* Testimonials Grid / Mobile Scroll */}
      <div
        className="testimonials-grid"
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: '20px',
          width: '100%'
        }}
      >
        {filteredTestimonials.map((test) => (
          <div
            key={test.id}
            style={{
              backgroundColor: 'rgba(255, 253, 248, 0.96)',
              borderRadius: '16px',
              padding: '28px 24px',
              boxShadow: '0 12px 30px rgba(0,0,0,0.15)',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              position: 'relative',
              border: '1px solid rgba(217, 164, 65, 0.25)',
              color: '#2B2B2B',
              transition: 'transform 0.3s ease, box-shadow 0.3s ease'
            }}
            className="testimonial-card"
          >
            {/* Top Row: Stars & Tag */}
            <div>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  marginBottom: '16px'
                }}
              >
                <div style={{ display: 'flex', gap: '3px', color: '#D9A441' }}>
                  {[...Array(test.rating || 5)].map((_, i) => (
                    <Star key={i} size={15} fill="#D9A441" color="#D9A441" />
                  ))}
                </div>

                <span
                  style={{
                    fontSize: '0.68rem',
                    fontWeight: 700,
                    letterSpacing: '0.05em',
                    textTransform: 'uppercase',
                    backgroundColor: 'rgba(194, 98, 45, 0.1)',
                    color: '#C2622D',
                    padding: '3px 10px',
                    borderRadius: '12px'
                  }}
                >
                  {test.tag}
                </span>
              </div>

              {/* Quote Icon */}
              <Quote
                size={28}
                style={{
                  color: '#C2622D',
                  opacity: 0.2,
                  marginBottom: '8px'
                }}
              />

              {/* Quote Body */}
              <p
                style={{
                  fontFamily: 'var(--font-serif)',
                  fontStyle: 'italic',
                  fontSize: '1.08rem',
                  lineHeight: 1.6,
                  color: '#38302B',
                  marginBottom: '24px',
                  fontWeight: 400
                }}
              >
                “{test.quote}”
              </p>
            </div>

            {/* Author Footer */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                paddingTop: '16px',
                borderTop: '1px solid rgba(43, 43, 43, 0.08)'
              }}
            >
              {/* Author Avatar Badge */}
              <div
                style={{
                  width: '42px',
                  height: '42px',
                  borderRadius: '50%',
                  backgroundColor: test.avatarBg || '#C2622D',
                  color: '#FFFDF8',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontWeight: 700,
                  fontSize: '1rem',
                  boxShadow: '0 4px 10px rgba(0,0,0,0.1)'
                }}
              >
                {test.author.charAt(0)}
              </div>

              <div>
                <h4
                  style={{
                    fontSize: '0.95rem',
                    fontWeight: 700,
                    color: '#2B2B2B',
                    margin: 0,
                    lineHeight: 1.3
                  }}
                >
                  {test.author}
                </h4>
                <span
                  style={{
                    fontSize: '0.78rem',
                    color: '#62574E',
                    display: 'block',
                    lineHeight: 1.3
                  }}
                >
                  {test.role} • <span style={{ color: '#C2622D', fontWeight: 600 }}>{test.location}</span>
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>

      <style>{`
        .testimonial-card:hover {
          transform: translateY(-4px);
          box-shadow: 0 16px 36px rgba(0,0,0,0.2) !important;
          border-color: #D9A441 !important;
        }
        @media (max-width: 600px) {
          .testimonials-grid {
            grid-template-columns: 1fr !important;
            gap: 16px !important;
          }
          .testimonial-card {
            padding: 20px 18px !important;
            border-radius: 12px !important;
          }
        }
      `}</style>
    </section>
  );
}
