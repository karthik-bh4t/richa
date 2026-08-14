import React, { useState } from 'react';
import { GraduationCap, Sparkles, Clock, Award, BookOpen, MessageCircle, CheckCircle2 } from 'lucide-react';

export default function Classes({ settings, onNavigate }) {
  const [enquiringClass, setEnquiringClass] = useState(null);

  const featuredCourses = [
    {
      title: '3 Months Online & Offline Course',
      badge: 'POPULAR DIPLOMA',
      desc: 'Comprehensive foundational and intermediate artistic training available both in-person at our Mysuru studio and globally online.',
      icon: Clock,
      color: '#D9A441',
      bg: 'linear-gradient(135deg, rgba(217, 164, 65, 0.15), rgba(255, 253, 248, 0.95))'
    },
    {
      title: '6 Months Certification Courses in Art',
      badge: 'ADVANCED CERTIFICATION',
      desc: 'In-depth professional masterclass track covering advanced fine art mediums, classical composition, technique mastery, and portfolio building.',
      icon: Award,
      color: '#3A6E70',
      bg: 'linear-gradient(135deg, rgba(58, 110, 112, 0.15), rgba(255, 253, 248, 0.95))'
    }
  ];

  const classCategories = [
    {
      emoji: '🎨',
      title: 'Art & Painting',
      details: 'Drawing, sketching, acrylics, watercolours and more',
      desc: 'Master fundamental brushwork, color theory, light values, and expressive washes across acrylics and watercolors.',
      tag: 'All Ages'
    },
    {
      emoji: '🖌️',
      title: 'Texture & Mixed Media Art',
      details: 'Sculptural palette knife & modeling paste techniques',
      desc: 'Learn heavy body impasto, 3D palette knife textures, collage, and multi-layered canvas compositions.',
      tag: 'Popular'
    },
    {
      emoji: '🪷',
      title: 'Traditional Indian Art',
      details: 'Tanjore, Mysore & folk art heritage',
      desc: 'Honoring rich cultural art forms with intricate gold leafing, classical Indian line work, and traditional motifs.',
      tag: 'Heritage'
    },
    {
      emoji: '🧵',
      title: 'Creative Crafts & DIY',
      details: 'Handcrafted items, decorative paper & custom crafts',
      desc: 'Hands-on creative play exploring paper crafting, decorative accents, upcycling, and DIY artistic projects.',
      tag: 'Hands-On'
    },
    {
      emoji: '🏺',
      title: 'Clay & Sculpture',
      details: '3D clay modeling, pottery textures & figurines',
      desc: 'Tactile 3D sculpting techniques using air-dry clay, terracotta modeling, and hand-built decorative art pieces.',
      tag: 'Tactile'
    },
    {
      emoji: '🖼️',
      title: 'Canvas & Decorative Art',
      details: 'Custom canvas compositions & home accent pieces',
      desc: 'Create beautiful statement canvas art and decorative accent pieces designed for living spaces.',
      tag: 'Decor'
    },
    {
      emoji: '💎',
      title: 'Resin Art',
      details: 'High-gloss resin pours, geode textures & coasters',
      desc: 'Master fluid resin mixing, pigments, metallic swirls, geode effects, and crystal-clear high-gloss finishes.',
      tag: 'Modern'
    },
    {
      emoji: '✏️',
      title: 'Sketching & Drawing',
      details: 'Graphite, charcoal, shading & perspective',
      desc: 'Develop core drawing fundamentals, line discipline, pencil shading gradients, and realistic proportions.',
      tag: 'Foundational'
    },
    {
      emoji: '🖍️',
      title: 'Kids’ Creative Art Classes',
      details: 'Specially crafted for children & young minds',
      desc: 'Nurturing imagination, color confidence, fine motor skills, and creative joy in a warm, patient environment.',
      tag: 'For Kids'
    }
  ];

  const handleEnrollClick = (className = 'Classes at Richa’s Art Club') => {
    const message = `Hi Richa! 👋 I would like to join/inquire about "${className}". Please share class schedule and enrollment details!`;
    const encoded = encodeURIComponent(message);
    const whatsappNumber = settings?.whatsappNumber || '919535232320';
    window.open(`https://wa.me/${whatsappNumber}?text=${encoded}`, '_blank');
  };

  return (
    <section
      id="classes"
      style={{
        paddingTop: '90px',
        paddingBottom: '140px',
        backgroundColor: '#2A4B4D',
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
      {/* Background Decorative Accents */}
      <div
        style={{
          position: 'absolute',
          top: '8%',
          right: '3%',
          width: '350px',
          height: '350px',
          background: 'radial-gradient(circle, rgba(217, 164, 65, 0.22) 0%, transparent 70%)',
          pointerEvents: 'none',
          borderRadius: '50%'
        }}
      />
      <div
        style={{
          position: 'absolute',
          bottom: '10%',
          left: '2%',
          width: '380px',
          height: '380px',
          background: 'radial-gradient(circle, rgba(58, 110, 112, 0.25) 0%, transparent 70%)',
          pointerEvents: 'none',
          borderRadius: '50%'
        }}
      />

      {/* Page Header */}
      <div className="section-header" style={{ marginBottom: '44px', textAlign: 'center', padding: '0 10px' }}>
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
          CREATIVE ACADEMY
        </span>
        <h1
          style={{
            color: '#FFFDF8',
            fontSize: 'clamp(2.2rem, 5.5vw, 3.5rem)',
            fontFamily: 'var(--font-serif)',
            fontWeight: 400,
            marginBottom: '14px',
            lineHeight: 1.15
          }}
        >
          Classes at Richa’s Art Club
        </h1>
        <p
          style={{
            maxWidth: '680px',
            margin: '0 auto 20px auto',
            color: '#F7F1E3',
            fontSize: '1.1rem',
            fontWeight: 300,
            lineHeight: 1.6
          }}
        >
          At Richa’s Art Club, we offer a creative learning space for <strong>children</strong>, <strong>teenagers</strong>, and <strong>adults</strong>.
        </p>

        {/* Age Badges */}
        <div style={{ display: 'flex', justifyContent: 'center', gap: '10px', flexWrap: 'wrap' }}>
          {['Children', 'Teenagers', 'Adults'].map((age) => (
            <span
              key={age}
              style={{
                fontSize: '0.78rem',
                fontWeight: 700,
                color: '#2B2B2B',
                backgroundColor: '#D9A441',
                padding: '4px 14px',
                borderRadius: '16px',
                letterSpacing: '0.04em'
              }}
            >
              ✓ For {age}
            </span>
          ))}
        </div>
      </div>

      {/* Featured Courses Banner (3 Months & 6 Months) */}
      <div style={{ marginBottom: '60px' }}>
        <h3
          style={{
            fontFamily: 'var(--font-serif)',
            fontSize: 'clamp(1.6rem, 3.5vw, 2.2rem)',
            fontWeight: 400,
            color: '#FFFDF8',
            marginBottom: '24px',
            textAlign: 'center'
          }}
        >
          Structured Certification & Diploma Programs
        </h3>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: '20px'
          }}
        >
          {featuredCourses.map((course, idx) => {
            const IconComp = course.icon;
            return (
              <div
                key={idx}
                style={{
                  background: course.bg,
                  borderRadius: '16px',
                  padding: '32px 24px',
                  border: `2px solid ${course.color}`,
                  color: '#2B2B2B',
                  boxShadow: '0 12px 30px rgba(0,0,0,0.15)',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between'
                }}
              >
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '16px' }}>
                    <span
                      style={{
                        fontSize: '0.7rem',
                        fontWeight: 800,
                        letterSpacing: '0.1em',
                        backgroundColor: course.color,
                        color: '#FFFDF8',
                        padding: '4px 12px',
                        borderRadius: '12px'
                      }}
                    >
                      {course.badge}
                    </span>
                    <IconComp size={24} color={course.color} />
                  </div>

                  <h4
                    style={{
                      fontFamily: 'var(--font-serif)',
                      fontSize: '1.5rem',
                      fontWeight: 700,
                      color: '#2B2B2B',
                      marginBottom: '12px',
                      lineHeight: 1.25
                    }}
                  >
                    {course.title}
                  </h4>

                  <p style={{ fontSize: '0.94rem', color: '#4A3E3D', lineHeight: 1.65, marginBottom: '24px' }}>
                    {course.desc}
                  </p>
                </div>

                <button
                  onClick={() => handleEnrollClick(course.title)}
                  style={{
                    backgroundColor: course.color,
                    color: '#FFFDF8',
                    border: 'none',
                    padding: '12px 24px',
                    borderRadius: '24px',
                    fontWeight: 700,
                    fontSize: '0.82rem',
                    letterSpacing: '0.08em',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '8px',
                    boxShadow: '0 6px 16px rgba(0,0,0,0.12)'
                  }}
                >
                  <MessageCircle size={16} />
                  Inquire & Enroll
                </button>
              </div>
            );
          })}
        </div>
      </div>

      {/* 9 Class Categories Grid */}
      <div style={{ marginBottom: '80px' }}>
        <div style={{ textAlign: 'center', marginBottom: '36px' }}>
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
            OUR CLASS MODULES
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
            Explore What You Can Learn
          </h3>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: '20px'
          }}
          className="classes-grid"
        >
          {classCategories.map((cls, idx) => (
            <div
              key={idx}
              style={{
                backgroundColor: 'rgba(255, 253, 248, 0.96)',
                borderRadius: '14px',
                padding: '28px 22px',
                border: '1px solid rgba(217, 164, 65, 0.25)',
                color: '#2B2B2B',
                boxShadow: '0 10px 24px rgba(0,0,0,0.12)',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                transition: 'transform 0.3s ease, box-shadow 0.3s ease'
              }}
              className="class-card"
            >
              <div>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '14px' }}>
                  <span style={{ fontSize: '1.8rem', lineHeight: 1 }}>{cls.emoji}</span>
                  <span
                    style={{
                      fontSize: '0.65rem',
                      fontWeight: 800,
                      letterSpacing: '0.08em',
                      textTransform: 'uppercase',
                      backgroundColor: 'rgba(194, 98, 45, 0.1)',
                      color: '#C2622D',
                      padding: '3px 9px',
                      borderRadius: '10px'
                    }}
                  >
                    {cls.tag}
                  </span>
                </div>

                <h4
                  style={{
                    fontFamily: 'var(--font-serif)',
                    fontSize: '1.3rem',
                    fontWeight: 700,
                    color: '#2B2B2B',
                    marginBottom: '6px',
                    lineHeight: 1.3
                  }}
                >
                  {cls.title}
                </h4>

                <div
                  style={{
                    fontSize: '0.82rem',
                    fontWeight: 700,
                    color: '#C2622D',
                    marginBottom: '10px',
                    lineHeight: 1.3
                  }}
                >
                  {cls.details}
                </div>

                <p
                  style={{
                    fontSize: '0.88rem',
                    color: '#62574E',
                    lineHeight: 1.55,
                    marginBottom: '20px'
                  }}
                >
                  {cls.desc}
                </p>
              </div>

              <button
                onClick={() => handleEnrollClick(cls.title)}
                style={{
                  width: '100%',
                  backgroundColor: '#3A6E70',
                  color: '#FFFDF8',
                  border: 'none',
                  padding: '10px 16px',
                  borderRadius: '20px',
                  fontSize: '0.78rem',
                  fontWeight: 700,
                  letterSpacing: '0.06em',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '6px',
                  transition: 'background 0.25s ease'
                }}
                className="class-enroll-btn"
              >
                <MessageCircle size={14} />
                Inquire & Join
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Global Call to Action */}
      <div
        style={{
          textAlign: 'center',
          backgroundColor: 'rgba(255, 253, 248, 0.1)',
          backdropFilter: 'blur(10px)',
          border: '1px solid rgba(255, 253, 248, 0.2)',
          borderRadius: '20px',
          padding: '40px 24px',
          maxWidth: '700px',
          margin: '0 auto'
        }}
      >
        <h3
          style={{
            fontFamily: 'var(--font-serif)',
            fontSize: '1.8rem',
            fontWeight: 400,
            color: '#FFFDF8',
            marginBottom: '12px'
          }}
        >
          Ready to Start Your Creative Journey?
        </h3>
        <p style={{ fontSize: '0.98rem', color: '#F7F1E3', fontWeight: 300, marginBottom: '24px' }}>
          Contact us today to inquire about class schedules, batch availability, and offline/online enrollment.
        </p>

        <button
          onClick={() => handleEnrollClick('General Classes Inquiry')}
          style={{
            backgroundColor: '#D9A441',
            color: '#2B2B2B',
            border: 'none',
            padding: '16px 36px',
            borderRadius: '30px',
            fontSize: '0.85rem',
            fontWeight: 800,
            letterSpacing: '0.12em',
            textTransform: 'uppercase',
            cursor: 'pointer',
            boxShadow: '0 8px 24px rgba(217, 164, 65, 0.4)'
          }}
        >
          Inquire via WhatsApp
        </button>
      </div>

      <style>{`
        .class-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 16px 36px rgba(0,0,0,0.18) !important;
          border-color: #D9A441 !important;
        }
        .class-enroll-btn:hover {
          background-color: #C2622D !important;
        }
      `}</style>
    </section>
  );
}
