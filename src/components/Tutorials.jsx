import React from 'react';
import { Sparkles } from 'lucide-react';

export default function Tutorials({ settings, onNavigate }) {
  const handleContactClick = () => {
    if (onNavigate) {
      onNavigate('contact');
    } else {
      const element = document.getElementById('contact');
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <section
      id="tutorials"
      style={{
        minHeight: '70vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        paddingTop: '100px',
        paddingBottom: '120px',
        backgroundColor: '#3A6E70',
        color: '#FFFDF8',
        maxWidth: '100%',
        width: '100vw',
        marginLeft: 'calc(-50vw + 50%)',
        marginRight: 'calc(-50vw + 50%)',
        paddingLeft: 'max(24px, calc((100vw - 1200px)/2))',
        paddingRight: 'max(24px, calc((100vw - 1200px)/2))',
        textAlign: 'center',
        position: 'relative',
        boxSizing: 'border-box'
      }}
    >
      <div
        style={{
          maxWidth: '620px',
          width: '100%',
          margin: '0 auto',
          padding: '52px 28px',
          backgroundColor: 'rgba(255, 253, 248, 0.08)',
          backdropFilter: 'blur(12px)',
          borderRadius: '24px',
          border: '1px solid rgba(255, 253, 248, 0.18)',
          boxShadow: '0 20px 50px rgba(0,0,0,0.2)'
        }}
      >
        <span
          style={{
            fontSize: '0.75rem',
            fontWeight: 800,
            letterSpacing: '0.22em',
            textTransform: 'uppercase',
            color: '#D9A441',
            display: 'inline-flex',
            alignItems: 'center',
            gap: '6px',
            padding: '6px 16px',
            backgroundColor: 'rgba(217, 164, 65, 0.15)',
            borderRadius: '20px',
            border: '1px solid rgba(217, 164, 65, 0.3)',
            marginBottom: '20px'
          }}
        >
          <Sparkles size={14} /> STAY TUNED
        </span>

        <h1
          style={{
            fontFamily: 'var(--font-serif)',
            fontSize: 'clamp(2.2rem, 5vw, 3.4rem)',
            fontWeight: 400,
            color: '#FFFDF8',
            marginBottom: '18px',
            lineHeight: 1.15
          }}
        >
          Tutorials Coming Soon
        </h1>

        <p
          style={{
            fontSize: '1.05rem',
            color: '#F7F1E3',
            fontWeight: 300,
            lineHeight: 1.7,
            marginBottom: '36px'
          }}
        >
          Our step-by-step video technique guides and art masterclasses are currently in preparation. Reach out to us directly for any learning inquiries or workshop details!
        </p>

        <button
          onClick={handleContactClick}
          className="btn-primary"
          style={{
            backgroundColor: '#D9A441',
            borderColor: '#D9A441',
            color: '#2B2B2B',
            padding: '16px 40px',
            fontSize: '0.85rem',
            fontWeight: 700,
            letterSpacing: '0.14em',
            borderRadius: '30px',
            cursor: 'pointer',
            boxShadow: '0 8px 24px rgba(217, 164, 65, 0.35)',
            transition: 'transform 0.25s ease, box-shadow 0.25s ease'
          }}
        >
          Contact Us
        </button>
      </div>
    </section>
  );
}
