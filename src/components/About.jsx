import React from 'react';
import { Palette, Award, BookOpen, Users, Heart, Sparkles, Clock, GraduationCap, Brush, Image as ImageIcon } from 'lucide-react';
import { Instagram as InstaIcon } from './Icons';
import Testimonials from './Testimonials';

export default function About() {
  const stats = [
    {
      value: '14+',
      label: 'Years Experience',
      sub: 'Educating & Creating Art',
      icon: Clock,
      color: '#D9A441'
    },
    {
      value: '1,000+',
      label: 'Students Taught',
      sub: 'Across Classes & Workshops',
      icon: GraduationCap,
      color: '#3A6E70'
    },
    {
      value: 'Age 15',
      label: 'Teaching Journey Began',
      sub: 'Turning Responsibility to Passion',
      icon: Heart,
      color: '#D3315B'
    },
    {
      value: '6+',
      label: 'Artistic Mediums',
      sub: 'From Traditional to Murals',
      icon: Palette,
      color: '#7C3AED'
    }
  ];

  const artisticOfferings = [
    {
      title: 'Art Classes & Creative Workshops',
      desc: 'Guided group and individual sessions designed for people of all ages to discover and express their innate creativity.',
      tag: 'Education',
      gradient: 'linear-gradient(135deg, rgba(255, 253, 248, 0.96), rgba(255, 243, 221, 0.92))',
      borderColor: 'rgba(217, 164, 65, 0.35)'
    },
    {
      title: 'Wall Murals',
      desc: 'Large-scale custom interior and public textured murals that transform spaces into captivating visual stories.',
      tag: 'Large Scale',
      gradient: 'linear-gradient(135deg, rgba(255, 253, 248, 0.96), rgba(234, 251, 244, 0.92))',
      borderColor: 'rgba(58, 110, 112, 0.35)'
    },
    {
      title: 'Original & Commissioned Artwork',
      desc: 'Bespoke canvas pieces crafted to bring soul, texture, and personalized aesthetic harmony to your home or gallery.',
      tag: 'Fine Art',
      gradient: 'linear-gradient(135deg, rgba(255, 253, 248, 0.96), rgba(255, 240, 243, 0.92))',
      borderColor: 'rgba(211, 49, 91, 0.35)'
    },
    {
      title: 'Painting & Texture Art',
      desc: 'Sculptural palette knife work, heavy impasto, and rich multi-layered acrylic canvases celebrating depth and tactile feel.',
      tag: 'Medium',
      gradient: 'linear-gradient(135deg, rgba(255, 253, 248, 0.96), rgba(244, 238, 255, 0.92))',
      borderColor: 'rgba(124, 60, 237, 0.35)'
    },
    {
      title: 'Traditional Indian Art',
      desc: 'Honoring rich cultural heritage through intricate line work, classical Indian motifs, and traditional storytelling techniques.',
      tag: 'Heritage',
      gradient: 'linear-gradient(135deg, rgba(255, 253, 248, 0.96), rgba(255, 248, 225, 0.92))',
      borderColor: 'rgba(249, 217, 73, 0.35)'
    },
    {
      title: 'Mixed Media & Creative Crafts',
      desc: 'Exploration beyond conventional boundaries—combining paper wash, metallic leafing, collage, and hand-crafted designs.',
      tag: 'Exploration',
      gradient: 'linear-gradient(135deg, rgba(255, 253, 248, 0.96), rgba(234, 248, 255, 0.92))',
      borderColor: 'rgba(25, 200, 210, 0.35)'
    }
  ];

  const achievements = [
    {
      icon: Award,
      title: 'Solo Exhibitions',
      desc: 'Showcased fine art collections at prestigious galleries like Karnataka Chitrakala Parishath.'
    },
    {
      icon: Palette,
      title: 'Monumental Murals',
      desc: 'Executed large-scale textured murals for residences, cafes, and IT corporate spaces.'
    },
    {
      icon: Users,
      title: '1,000+ Learners Guided',
      desc: 'Mentored over 1,000+ individuals through studio classes & global workshops.'
    },
    {
      icon: BookOpen,
      title: 'Free Community Tutorials',
      desc: 'Creating accessible YouTube technique guides to empower emerging creators.'
    }
  ];

  const instagramPosts = [
    {
      id: 1,
      img: '/assets/instagram/insta_1.jpg',
      likes: 284,
      url: 'https://www.instagram.com/p/DbJM1dakh9N/?igsh=MXFqNHBnaTExMG8wdw==',
      type: 'POST'
    },
    {
      id: 2,
      img: '/assets/instagram/insta_2.jpg',
      likes: 412,
      url: 'https://www.instagram.com/p/DXrlkhLCbFP/?igsh=NWM3enhmZm9jZ2hk',
      type: 'POST'
    },
    {
      id: 3,
      img: '/assets/instagram/insta_3.jpg',
      likes: 356,
      url: 'https://www.instagram.com/p/DX7CMeNEscp/?igsh=MTQ4eXk1MTF1dTEzeQ==',
      type: 'POST'
    },
    {
      id: 4,
      img: '/assets/instagram/insta_4.jpg',
      likes: 520,
      url: 'https://www.instagram.com/reel/Db5EvGCSMxy/?igsh=bnlrdGEza2I1aXYx',
      type: 'REEL'
    }
  ];

  return (
    <section
      id="about"
      className="about-section-container"
      style={{
        paddingTop: '80px',
        paddingBottom: '120px',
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
      {/* Background Glow Accents */}
      <div
        style={{
          position: 'absolute',
          top: '5%',
          right: '2%',
          width: '300px',
          height: '300px',
          background: 'radial-gradient(circle, rgba(217, 164, 65, 0.22) 0%, transparent 70%)',
          pointerEvents: 'none',
          borderRadius: '50%'
        }}
      />
      <div
        style={{
          position: 'absolute',
          bottom: '15%',
          left: '0%',
          width: '320px',
          height: '320px',
          background: 'radial-gradient(circle, rgba(58, 110, 112, 0.25) 0%, transparent 70%)',
          pointerEvents: 'none',
          borderRadius: '50%'
        }}
      />

      {/* Page Header */}
      <div className="about-header" style={{ marginBottom: '44px', textAlign: 'center', padding: '0 10px' }}>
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
          FOUNDER & ARTIST
        </span>
        <h2
          style={{
            color: '#FFFDF8',
            fontSize: 'clamp(2.2rem, 5.5vw, 3.5rem)',
            fontFamily: 'var(--font-serif)',
            fontWeight: 400,
            marginBottom: '14px',
            lineHeight: 1.15
          }}
        >
          About Richa
        </h2>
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
          Artist, educator, and visionary behind Richa’s Art Club—empowering individuals of all ages through the joy of creative expression.
        </p>
      </div>

      {/* 4 Systematic Highlight Metric Cards (Mobile Grid Optimized) */}
      <div className="about-stats-grid" style={{ marginBottom: '64px' }}>
        {stats.map((item, idx) => {
          const IconComp = item.icon;
          return (
            <div
              key={idx}
              style={{
                backgroundColor: 'rgba(255, 253, 248, 0.08)',
                backdropFilter: 'blur(8px)',
                border: '1px solid rgba(255, 253, 248, 0.16)',
                borderRadius: '12px',
                padding: '20px 14px',
                textAlign: 'center',
                boxShadow: '0 6px 20px rgba(0,0,0,0.12)',
                transition: 'transform 0.3s ease, border-color 0.3s ease'
              }}
              className="stat-card"
            >
              <div
                style={{
                  width: '40px',
                  height: '40px',
                  borderRadius: '50%',
                  backgroundColor: 'rgba(255, 253, 248, 0.15)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  margin: '0 auto 10px auto',
                  color: item.color
                }}
              >
                <IconComp size={20} />
              </div>
              <div
                style={{
                  fontFamily: 'var(--font-serif)',
                  fontSize: 'clamp(1.75rem, 4vw, 2.2rem)',
                  fontWeight: 700,
                  color: '#FFFDF8',
                  lineHeight: 1
                }}
              >
                {item.value}
              </div>
              <div
                style={{
                  fontSize: '0.85rem',
                  fontWeight: 700,
                  color: '#D9A441',
                  marginTop: '6px',
                  lineHeight: 1.2
                }}
              >
                {item.label}
              </div>
              <div
                style={{
                  fontSize: '0.74rem',
                  color: '#E5D6C5',
                  marginTop: '4px',
                  lineHeight: 1.2
                }}
              >
                {item.sub}
              </div>
            </div>
          );
        })}
      </div>

      {/* Main Biography & Personal Story Row */}
      <div className="about-story-row" style={{ marginBottom: '80px' }}>
        {/* Mobile-Responsive Frame & Portrait Plate */}
        <div className="about-portrait-col">
          {/* Decorative Background Plate */}
          <div className="portrait-backdrop" />

          {/* Main Studio Frame */}
          <div className="portrait-main-frame">
            <div className="portrait-img-box">
              <img
                src="/assets/richa_photo.jpg"
                alt="Richa - Founder & Artist"
                onError={(e) => {
                  e.target.src = '/assets/richa_studio.webp';
                }}
                style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center 80%' }}
              />
            </div>
            <div className="portrait-caption">
              <div>
                <span className="portrait-name">Richa</span>
                <span className="portrait-title">Founder, Artist & Educator</span>
              </div>
              <span className="portrait-badge">14+ Yrs Experience</span>
            </div>
          </div>
        </div>

        {/* Structured Story Narrative */}
        <div style={{ textAlign: 'left' }} className="about-text-col">
          <span
            style={{
              fontSize: '0.75rem',
              fontWeight: 800,
              textTransform: 'uppercase',
              letterSpacing: '0.16em',
              color: '#D9A441',
              display: 'block',
              marginBottom: '10px'
            }}
          >
            HER STORY & PASSION
          </span>

          <h3
            style={{
              fontFamily: 'var(--font-serif)',
              fontSize: 'clamp(1.75rem, 3.8vw, 2.5rem)',
              fontWeight: 400,
              lineHeight: 1.2,
              color: '#FFFDF8',
              marginBottom: '18px'
            }}
          >
            "Art is a way to inspire, connect, empower, and bring joy to others."
          </h3>

          <p
            style={{
              fontSize: '1rem',
              color: '#F7F1E3',
              fontWeight: 300,
              lineHeight: 1.75,
              marginBottom: '16px'
            }}
          >
            I’m <strong>Richa</strong>, the founder of <strong>Richa’s Art Club</strong>, and an artist and educator with <strong>over 14 years of experience</strong>. I started teaching art when I was just <strong>15 years old</strong> to support my family. What began as a responsibility soon became my passion and eventually grew into my dream of creating a space where people of all ages can discover and express their creativity.
          </p>

          <p
            style={{
              fontSize: '1rem',
              color: '#F7F1E3',
              fontWeight: 300,
              lineHeight: 1.75,
              marginBottom: '22px'
            }}
          >
            Today, I conduct <strong>art classes and creative workshops</strong>, create <strong>wall murals</strong>, and also sell my <strong>original artwork and commissioned pieces</strong>. From painting and texture art to mixed media, traditional Indian art, and creative crafts, I love exploring different forms of artistic expression.
          </p>

          {/* Featured Highlight Quote Box */}
          <div
            style={{
              backgroundColor: 'rgba(255, 253, 248, 0.12)',
              borderLeft: '4px solid #D9A441',
              padding: '16px 20px',
              borderRadius: '0 12px 12px 0',
              backdropFilter: 'blur(6px)'
            }}
          >
            <p
              style={{
                fontFamily: 'var(--font-serif)',
                fontSize: '1.08rem',
                fontStyle: 'italic',
                color: '#FFFDF8',
                lineHeight: 1.55,
                margin: 0
              }}
            >
              "My journey has taught me that art is more than something we create—it is a way to inspire, connect, empower, and bring joy to others."
            </p>
            <span
              style={{
                display: 'block',
                marginTop: '8px',
                fontSize: '0.78rem',
                fontWeight: 700,
                color: '#D9A441',
                textTransform: 'uppercase',
                letterSpacing: '0.06em'
              }}
            >
              — Richa • Founder of Richa's Art Club
            </span>
          </div>
        </div>
      </div>

      {/* Systematic Section 2: Creative Offerings & Mediums */}
      <div style={{ marginBottom: '80px' }}>
        <div style={{ textAlign: 'center', marginBottom: '36px', padding: '0 10px' }}>
          <span
            style={{
              fontSize: '0.75rem',
              fontWeight: 800,
              letterSpacing: '0.16em',
              textTransform: 'uppercase',
              color: '#D9A441',
              display: 'block',
              marginBottom: '8px'
            }}
          >
            WHAT RICHA CREATES & TEACHES
          </span>
          <h3
            style={{
              fontFamily: 'var(--font-serif)',
              fontSize: 'clamp(1.75rem, 3.5vw, 2.5rem)',
              fontWeight: 400,
              color: '#FFFDF8',
              margin: 0
            }}
          >
            Diverse Artistic Expression
          </h3>
        </div>

        <div className="offerings-grid">
          {artisticOfferings.map((item, idx) => (
            <div
              key={idx}
              style={{
                background: item.gradient,
                border: `1px solid ${item.borderColor}`,
                borderRadius: '14px',
                padding: '24px 20px',
                boxShadow: '0 8px 24px rgba(0,0,0,0.12)',
                color: '#2B2B2B',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                transition: 'transform 0.3s ease, box-shadow 0.3s ease'
              }}
              className="offering-card"
            >
              <div>
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    marginBottom: '12px'
                  }}
                >
                  <span
                    style={{
                      fontSize: '0.68rem',
                      fontWeight: 800,
                      letterSpacing: '0.08em',
                      textTransform: 'uppercase',
                      backgroundColor: 'rgba(43, 43, 43, 0.08)',
                      padding: '3px 9px',
                      borderRadius: '8px',
                      color: '#4A3E3D'
                    }}
                  >
                    {item.tag}
                  </span>
                  <Sparkles size={16} color="#C2622D" />
                </div>
                <h4
                  style={{
                    fontFamily: 'var(--font-serif)',
                    fontSize: '1.25rem',
                    fontWeight: 700,
                    color: '#2B2B2B',
                    marginBottom: '10px',
                    lineHeight: 1.3
                  }}
                >
                  {item.title}
                </h4>
                <p
                  style={{
                    fontSize: '0.9rem',
                    color: '#62574E',
                    lineHeight: 1.6,
                    marginBottom: 0
                  }}
                >
                  {item.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Systematic Section 3: Studio Milestones */}
      <div style={{ marginBottom: '80px' }}>
        <h3
          style={{
            fontFamily: 'var(--font-serif)',
            fontSize: 'clamp(1.75rem, 3vw, 2.4rem)',
            fontWeight: 400,
            color: '#FFFDF8',
            marginBottom: '32px',
            textAlign: 'center'
          }}
        >
          Studio Milestones & Reach
        </h3>

        <div className="milestones-grid">
          {achievements.map((item, idx) => {
            const IconComponent = item.icon;
            return (
              <div
                key={idx}
                style={{
                  padding: '24px 20px',
                  background: 'linear-gradient(145deg, rgba(255, 253, 248, 0.98), rgba(247, 241, 227, 0.95))',
                  border: '1px solid rgba(43, 43, 43, 0.08)',
                  borderRadius: '12px',
                  boxShadow: '0 6px 20px rgba(0,0,0,0.1)',
                  color: '#2B2B2B'
                }}
              >
                <div style={{ color: idx % 2 === 0 ? '#3A6E70' : '#C2622D', marginBottom: '12px' }}>
                  <IconComponent size={26} />
                </div>
                <h4
                  style={{
                    fontSize: '1rem',
                    fontWeight: 700,
                    marginBottom: '6px',
                    color: '#2B2B2B',
                    lineHeight: 1.3
                  }}
                >
                  {item.title}
                </h4>
                <p style={{ fontSize: '0.85rem', color: '#62574E', lineHeight: 1.55, margin: 0 }}>
                  {item.desc}
                </p>
              </div>
            );
          })}
        </div>
      </div>

      {/* Section 4: Instagram Feed Preview */}
      <div style={{ marginBottom: '80px' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', marginBottom: '28px' }}>
          <InstaIcon size={20} color="#D9A441" />
          <h3
            style={{
              fontFamily: 'var(--font-serif)',
              fontSize: 'clamp(1.5rem, 3vw, 2rem)',
              fontWeight: 400,
              color: '#FFFDF8',
              margin: 0
            }}
          >
            Studio Moments on Instagram
          </h3>
        </div>

        <div className="insta-grid">
          {instagramPosts.map((post) => (
            <a
              key={post.id}
              href={post.url}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                position: 'relative',
                aspectRatio: '1/1',
                backgroundColor: 'rgba(255, 253, 248, 0.1)',
                borderRadius: '10px',
                overflow: 'hidden',
                display: 'block',
                border: '1px solid rgba(255, 253, 248, 0.15)'
              }}
              className="insta-post"
            >
              <img
                src={post.img}
                alt={`Instagram Post ${post.id}`}
                style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.4s ease' }}
              />
              {post.type === 'REEL' && (
                <span
                  style={{
                    position: 'absolute',
                    top: '8px',
                    left: '8px',
                    backgroundColor: 'rgba(194, 98, 45, 0.9)',
                    color: '#FFFDF8',
                    fontSize: '0.62rem',
                    fontWeight: 800,
                    padding: '2px 7px',
                    borderRadius: '6px',
                    letterSpacing: '0.06em',
                    zIndex: 2
                  }}
                >
                  ▶ REEL
                </span>
              )}
              <div
                style={{
                  position: 'absolute',
                  top: 0,
                  left: 0,
                  width: '100%',
                  height: '100%',
                  backgroundColor: 'rgba(12, 12, 12, 0.5)',
                  opacity: 0,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#FFFDF8',
                  fontSize: '0.8rem',
                  fontWeight: 700,
                  transition: 'opacity 0.3s ease',
                  zIndex: 3
                }}
                className="insta-overlay"
              >
                ♥ {post.likes} Likes
              </div>
            </a>
          ))}
        </div>
      </div>

      {/* Collector & Student Stories Testimonials */}
      <Testimonials />

      {/* Scoped CSS Styles for Mobile First Perfection */}
      <style>{`
        /* Desktop Default Grid Layouts */
        .about-stats-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 20px;
        }

        .about-story-row {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 50px;
          align-items: center;
        }

        .portrait-col {
          position: relative;
          width: 100%;
        }

        .about-portrait-col {
          position: relative;
          width: 100%;
          min-height: 400px;
          display: flex;
          align-items: center;
          justify.content: center;
        }

        .portrait-backdrop {
          position: absolute;
          width: 85%;
          height: 96%;
          background-color: #D9A441;
          border-radius: 16px;
          transform: rotate(3deg);
          opacity: 0.85;
          z-index: 0;
        }

        .portrait-main-frame {
          position: relative;
          width: 88%;
          background-color: #FFFDF8;
          padding: 12px 12px 24px 12px;
          border-radius: 12px;
          box-shadow: 0 16px 40px rgba(0,0,0,0.25);
          transform: rotate(-2deg);
          z-index: 2;
          border: 1px solid rgba(43,43,43,0.1);
        }

        .portrait-img-box {
          width: 100%;
          aspect-ratio: 3 / 4;
          max-height: 440px;
          border-radius: 8px;
          overflow: hidden;
          background-color: #F7F1E3;
        }

        .portrait-caption {
          margin-top: 10px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 0 4px;
        }

        .portrait-name {
          font-family: var(--font-serif);
          font-size: 1.05rem;
          font-weight: 700;
          color: #2B2B2B;
          display: block;
        }

        .portrait-title {
          font-size: 0.76rem;
          color: #62574E;
        }

        .portrait-badge {
          font-size: 0.7rem;
          font-weight: 700;
          background-color: #C2622D;
          color: #FFFDF8;
          padding: 3px 9px;
          border-radius: 12px;
        }

        .offerings-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 20px;
        }

        .milestones-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 20px;
        }

        .insta-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 16px;
        }

        .stat-card:hover {
          transform: translateY(-4px);
          border-color: rgba(217, 164, 65, 0.5) !important;
        }

        .offering-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 14px 32px rgba(0,0,0,0.18) !important;
        }

        /* Tablet Responsive (max-width: 992px) */
        @media (max-width: 992px) {
          .about-stats-grid {
            grid-template-columns: repeat(2, 1fr);
            gap: 14px;
          }
          .about-story-row {
            grid-template-columns: 1fr;
            gap: 36px;
          }
          .offerings-grid {
            grid-template-columns: repeat(2, 1fr);
            gap: 16px;
          }
          .milestones-grid {
            grid-template-columns: repeat(2, 1fr);
            gap: 16px;
          }
          .insta-grid {
            grid-template-columns: repeat(3, 1fr);
            gap: 10px;
          }
        }

        /* Mobile Priority Responsive (max-width: 600px) */
        @media (max-width: 600px) {
          .about-section-container {
            padding-top: 50px !important;
            padding-bottom: 80px !important;
          }
          .about-header {
            margin-bottom: 32px !important;
          }
          .about-stats-grid {
            grid-template-columns: repeat(2, 1fr) !important;
            gap: 10px !important;
            margin-bottom: 48px !important;
          }
          .stat-card {
            padding: 14px 10px !important;
          }
          .about-portrait-col {
            min-height: auto !important;
            padding: 10px 0 !important;
          }
          .portrait-backdrop {
            height: 96% !important;
            width: 90% !important;
            transform: rotate(2deg) !important;
          }
          .portrait-main-frame {
            width: 94% !important;
            padding: 10px 10px 18px 10px !important;
            transform: rotate(-1deg) !important;
          }
          .portrait-img-box {
            height: auto !important;
            aspect-ratio: 4 / 5 !important;
            max-height: 440px !important;
          }
          .offerings-grid {
            grid-template-columns: 1fr !important;
            gap: 14px !important;
          }
          .milestones-grid {
            grid-template-columns: 1fr !important;
            gap: 14px !important;
          }
          .insta-grid {
            grid-template-columns: repeat(2, 1fr) !important;
            gap: 12px !important;
          }
        }

        .insta-post:hover img {
          transform: scale(1.06);
        }
        .insta-post:hover .insta-overlay {
          opacity: 1 !important;
        }
      `}</style>
    </section>
  );
}
