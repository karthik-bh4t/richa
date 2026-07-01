import React from 'react';
import { Palette, Award, BookOpen, Users } from 'lucide-react';
import { Instagram as InstaIcon } from './Icons';
import Testimonials from './Testimonials';

export default function About() {
  const achievements = [
    {
      icon: Award,
      title: 'Solo Exhibitions',
      desc: 'Showcased collections at the Karnataka Chitrakala Parishath.'
    },
    {
      icon: Palette,
      title: 'Monumental Murals',
      desc: 'Executed large-scale textured murals in IT hubs across Mysore.'
    },
    {
      icon: Users,
      title: 'Fine Art Academy',
      desc: 'Taught over 500+ physical and online students globally.'
    },
    {
      icon: BookOpen,
      title: 'Technique Guides',
      desc: 'Published free YouTube drawing technique tutorials.'
    }
  ];

  const instagramPosts = [
    { id: 1, img: '/assets/tutorials/watercolor_bleed.webp', likes: 142 },
    { id: 2, img: '/assets/tutorials/palette_knife.webp', likes: 218 },
    { id: 3, img: '/assets/tutorials/shading_intro.webp', likes: 95 },
    { id: 4, img: '/assets/workshops/watercolor_class.webp', likes: 184 },
    { id: 5, img: '/assets/workshops/acrylic_texture.webp', likes: 312 },
    { id: 6, img: '/assets/workshops/charcoal_sketching.webp', likes: 245 }
  ];

  return (
    <section
      id="about"
      style={{
        paddingTop: '100px',
        paddingBottom: '160px',
        overflow: 'hidden',
        backgroundColor: '#C2622D',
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
        <span className="section-subtitle" style={{ color: '#D9A441', fontWeight: 700 }}>The Biography</span>
        <h2 className="section-title" style={{ color: '#FFFDF8', fontStyle: 'normal' }}>The Artist's Journey</h2>
      </div>

      {/* Row 1: Portrait Collage & Story */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: '64px',
          alignItems: 'center',
          marginBottom: '80px'
        }}
        className="about-collage-row"
      >
        {/* Asymmetrical Collage Plate */}
        <div
          style={{
            position: 'relative',
            width: '100%',
            height: '420px'
          }}
          className="collage-wrapper"
        >
          {/* Main Studio Frame */}
          <div
            style={{
              position: 'absolute',
              top: '10px',
              left: '10px',
              width: '80%',
              height: '320px',
              backgroundColor: 'var(--color-white)',
              padding: '16px 16px 40px 16px',
              border: '1px solid var(--border-color)',
              boxShadow: 'var(--shadow-canvas)',
              transform: 'rotate(-2deg)',
              zIndex: 2
            }}
          >
            <div style={{ width: '100%', height: '100%', backgroundColor: 'var(--bg-beige)', overflow: 'hidden' }}>
              <img
                src="/assets/richa_studio.webp"
                alt="Richa in the Studio"
                onError={(e) => {
                  e.target.style.display = 'none';
                }}
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              />
            </div>
            <div style={{ marginTop: '12px', textAlign: 'center' }}>
              <span style={{ fontFamily: 'var(--font-serif)', fontSize: '0.85rem', fontStyle: 'italic', color: 'var(--color-black)' }}>
                Richa, Founder & Instructor
              </span>
            </div>
          </div>

          {/* Underlay abstract frame */}
          <div
            style={{
              position: 'absolute',
              bottom: '20px',
              right: '20px',
              width: '55%',
              height: '220px',
              backgroundColor: 'var(--bg-beige)',
              border: '1px solid var(--border-color)',
              transform: 'rotate(5deg)',
              zIndex: 0
            }}
          />
        </div>

        {/* Narrative Text */}
        <div style={{ textAlign: 'left' }}>
          <span
            style={{
              fontSize: '0.72rem',
              fontWeight: 700,
              textTransform: 'uppercase',
              letterSpacing: '0.15em',
              color: '#D9A441',
              display: 'block',
              marginBottom: '16px'
            }}
          >
            Curator Statement
          </span>

          <h3
            style={{
              fontFamily: 'var(--font-serif)',
              fontSize: '2.4rem',
              fontWeight: 300,
              lineHeight: 1.15,
              color: '#FFFDF8',
              marginBottom: '24px'
            }}
          >
            "Art is the emotional print of our souls."
          </h3>

          <p
            style={{
              fontSize: '1.05rem',
              color: '#F7F1E3',
              fontWeight: 300,
              lineHeight: 1.8,
              marginBottom: '20px'
            }}
          >
            I began my fine arts journey over a decade ago. Over the years, I have worked across the fluid blending nature of water washes, heavy textured canvas pallet knives, and large statement-scale interior and public murals.
          </p>

          <p
            style={{
              fontSize: '1.05rem',
              color: '#F7F1E3',
              fontWeight: 300,
              lineHeight: 1.8
            }}
          >
            Richa's Art Club was founded to provide a dedicated space for "guided play." We believe in teaching fundamental elements of light, values, and flow while enabling students to unlock their own unique creative footprint.
          </p>
        </div>
      </div>

      {/* Row 2: Achievements Checklist */}
      <div style={{ marginBottom: '80px', textAlign: 'left' }}>
        <h3
          style={{
            fontFamily: 'var(--font-serif)',
            fontSize: '2rem',
            fontWeight: 400,
            color: '#FFFDF8',
            marginBottom: '40px',
            textAlign: 'center'
          }}
        >
          Studio Milestones
        </h3>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
            gap: '32px'
          }}
        >
          {achievements.map((item, idx) => {
            const IconComponent = item.icon;
            return (
              <div
                key={idx}
                style={{
                  padding: '32px',
                  background: idx % 2 === 0
                    ? 'linear-gradient(145deg, rgba(255, 253, 248, 0.98), rgba(234, 251, 244, 0.78))'
                    : 'linear-gradient(145deg, rgba(255, 253, 248, 0.98), rgba(255, 240, 243, 0.78))',
                  border: '1px solid rgba(12, 12, 12, 0.08)',
                  borderRadius: '6px',
                  boxShadow: 'var(--shadow-flat)'
                }}
              >
                <div style={{ color: idx % 2 === 0 ? 'var(--color-teal)' : 'var(--color-crimson)', marginBottom: '16px' }}>
                  <IconComponent size={28} />
                </div>
                <h4 style={{ fontSize: '0.92rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '8px' }}>
                  {item.title}
                </h4>
                <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', lineHeight: 1.5 }}>
                  {item.desc}
                </p>
              </div>
            );
          })}
        </div>
      </div>

      {/* Row 3: Instagram Feed Grid */}
      <div style={{ marginBottom: '100px', textAlign: 'left' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', marginBottom: '40px' }}>
          <InstaIcon size={20} color="var(--color-gold-dark)" />
          <h3
            style={{
              fontFamily: 'var(--font-serif)',
              fontSize: '2rem',
              fontWeight: 400,
              color: 'var(--color-black)',
              margin: 0
            }}
          >
            Instagram Feed
          </h3>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(180px, 1fr))',
            gap: '16px'
          }}
          className="insta-grid"
        >
          {instagramPosts.map((post) => (
            <a
              key={post.id}
              href="https://www.instagram.com/richasartclub?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw=="
              target="_blank"
              rel="noopener noreferrer"
              style={{
                position: 'relative',
                aspectRatio: '1/1',
                backgroundColor: 'var(--bg-beige)',
                borderRadius: '6px',
                overflow: 'hidden',
                display: 'block'
              }}
              className="insta-post"
            >
              <img
                src={post.img}
                alt={`Instagram Post ${post.id}`}
                style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.4s ease' }}
              />
              <div
                style={{
                  position: 'absolute',
                  top: 0,
                  left: 0,
                  width: '100%',
                  height: '100%',
                  backgroundColor: 'rgba(12, 12, 12, 0.4)',
                  opacity: 0,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'var(--color-white)',
                  fontSize: '0.85rem',
                  fontWeight: 700,
                  transition: 'opacity 0.3s ease'
                }}
                className="insta-overlay"
              >
                ♥ {post.likes} Likes
              </div>
            </a>
          ))}
        </div>
      </div>

      {/* Client Testimonials slider */}
      <Testimonials />

      <style>{`
        @media (max-width: 900px) {
          .about-collage-row {
            grid-template-columns: 1fr !important;
            gap: 40px !important;
          }
          .collage-wrapper {
            height: 380px !important;
          }
          .insta-grid {
            grid-template-columns: repeat(3, 1fr) !important;
            gap: 12px !important;
          }
        }
        .insta-post:hover img {
          transform: scale(1.05);
        }
        .insta-post:hover .insta-overlay {
          opacity: 1 !important;
        }
      `}</style>
    </section>
  );
}
