import React, { useState } from 'react';
import { Send, Palette, Layers, HelpCircle, CheckCircle } from 'lucide-react';

export default function Commission({ settings }) {
  const [formData, setFormData] = useState({
    name: '',
    idea: '',
    size: '24" x 36"',
    medium: 'Textured Acrylic & Gold Leaf',
    budget: ''
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  const handleQuoteClick = (e) => {
    e.preventDefault();

    let message = `Hi Richa! \uD83D\uDC4B I would like to commission a custom fine art piece.`;
    message += `\n\nHere are my details:`;
    if (formData.name) message += `\n- Client Name: ${formData.name}`;
    if (formData.idea) message += `\n- Theme / Idea: ${formData.idea}`;
    if (formData.size) message += `\n- Dimensions: ${formData.size}`;
    if (formData.medium) message += `\n- Preferred Medium: ${formData.medium}`;
    if (formData.budget) message += `\n- Target Budget: ${formData.budget}`;
    message += `\n\nPlease let me know the pricing breakdown and the next steps.`;

    const encodedText = encodeURIComponent(message);
    const whatsappNumber = settings?.whatsappNumber || '919535232320';
    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodedText}`;
    window.open(whatsappUrl, '_blank');
  };

  // Commission workflow milestones
  const steps = [
    {
      num: '01',
      title: 'Theme & Palette Alignment',
      description: 'We align on your interior space, color tone specifications, and emotional theme directions.'
    },
    {
      num: '02',
      title: 'Digital Composition Sketches',
      description: 'You receive 2-3 digital/pencil compositions to select the structural flow before paint hits canvas.'
    },
    {
      num: '03',
      title: 'Heavy Texturing & Paint Base',
      description: 'We apply gesso modelling paste for sculptural palette-knife reliefs followed by layered pigment washes.'
    },
    {
      num: '04',
      title: 'Gold Leafing & Varnish Seal',
      description: 'Delicate 24k gold leaf highlights are detailed. The painting is sealed with professional UV protective varnish.'
    }
  ];

  return (
    <section
      id="custom-painting"
      style={{
        paddingTop: '100px',
        paddingBottom: '160px',
        backgroundColor: '#1C252E',
        color: '#FFFDF8',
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
        <span className="section-subtitle" style={{ color: '#D9A441', fontWeight: 700 }}>Bespoke Works</span>
        <h2 className="section-title" style={{ color: '#FFFDF8', fontStyle: 'normal' }}>Custom Paintings</h2>
        <p style={{ marginTop: '20px', color: '#F7F1E3', fontSize: '1.05rem', fontWeight: 300, maxWidth: '600px' }}>
          Translate your visual visions into an original piece of fine art. Commission custom-sized canvases or site-specific residential and commercial wall murals.
        </p>
      </div>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: '1.15fr 0.85fr',
          gap: '64px',
          alignItems: 'start',
          width: '100%'
        }}
        className="commission-grid"
      >
        {/* Left Column: Form and Workflow details */}
        <div style={{ textAlign: 'left' }}>
          {/* Workflow Steps layout */}
          <div style={{ marginBottom: '64px' }}>
            <h3
              style={{
                fontFamily: 'var(--font-serif)',
                fontSize: '1.8rem',
                fontWeight: 400,
                color: '#FFFDF8',
                marginBottom: '32px'
              }}
            >
              Acquisition & Commission Workflow
            </h3>

            <div
              style={{
                display: 'grid',
                gridTemplateColumns: '1fr 1fr',
                gap: '24px'
              }}
              className="workflow-grid"
            >
              {steps.map((st) => (
                <div
                  key={st.num}
                  style={{
                    backgroundColor: 'var(--bg-beige)',
                    border: '1px solid var(--border-color)',
                    padding: '24px',
                    position: 'relative'
                  }}
                >
                  <span
                    style={{
                      fontFamily: 'var(--font-serif)',
                      fontSize: '1.8rem',
                      fontWeight: 300,
                      color: 'var(--color-gold-dark)',
                      display: 'block',
                      marginBottom: '8px'
                    }}
                  >
                    {st.num}
                  </span>
                  <h4
                    style={{
                      fontFamily: 'var(--font-sans)',
                      fontSize: '0.9rem',
                      fontWeight: 700,
                      color: 'var(--color-black)',
                      marginBottom: '8px',
                      textTransform: 'uppercase',
                      letterSpacing: '0.05em'
                    }}
                  >
                    {st.title}
                  </h4>
                  <p style={{ fontSize: '0.82rem', color: 'var(--text-muted)', lineHeight: 1.5, fontWeight: 300 }}>
                    {st.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Form wrapper */}
          <div
            style={{
              backgroundColor: 'var(--color-white)',
              border: '1px solid var(--color-black)',
              padding: '40px'
            }}
          >
            <h3
              style={{
                fontFamily: 'var(--font-serif)',
                fontSize: '2rem',
                fontWeight: 300,
                marginBottom: '12px'
              }}
            >
              Acquisition Inquiry Form
            </h3>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '32px', fontWeight: 300 }}>
              Fill in your preliminary preferences to directly receive an estimate outline via WhatsApp.
            </p>

            <form onSubmit={handleQuoteClick}>
              <div className="input-group">
                <label className="input-label" htmlFor="comm-name">Full Name</label>
                <input
                  type="text"
                  id="comm-name"
                  name="name"
                  required
                  value={formData.name}
                  onChange={handleInputChange}
                  placeholder="e.g. Devendra Sharma"
                  className="input-field"
                />
              </div>

              <div className="input-group">
                <label className="input-label" htmlFor="comm-idea">Creative Concept Theme</label>
                <input
                  type="text"
                  id="comm-idea"
                  name="idea"
                  required
                  value={formData.idea}
                  onChange={handleInputChange}
                  placeholder="e.g. Fluid abstract alcohol ink flow with turquoise and copper flakes"
                  className="input-field"
                />
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }} className="form-row-2">
                <div className="input-group">
                  <label className="input-label" htmlFor="comm-size">Preferred Sizing</label>
                  <select
                    id="comm-size"
                    name="size"
                    value={formData.size}
                    onChange={handleInputChange}
                    className="input-field"
                    style={{ height: '48px' }}
                  >
                    <option value='12" x 12"'>12" x 12" (Small Grid)</option>
                    <option value='18" x 24"'>18" x 24" (Medium Portrait)</option>
                    <option value='24" x 36"'>24" x 36" (Statement Canvas)</option>
                    <option value='36" x 48"'>36" x 48" (Large Salon)</option>
                    <option value="Custom Mural Size">Custom Wall Mural (Bespoke Area)</option>
                  </select>
                </div>

                <div className="input-group">
                  <label className="input-label" htmlFor="comm-medium">Style Medium</label>
                  <select
                    id="comm-medium"
                    name="medium"
                    value={formData.medium}
                    onChange={handleInputChange}
                    className="input-field"
                    style={{ height: '48px' }}
                  >
                    <option value="Textured Acrylic & Gold Leaf">Acrylic & Gold Leaf</option>
                    <option value="Watercolor Wash & Ink">Watercolor & Ink wash</option>
                    <option value="Charcoal Drawing & Pastel">Charcoal Sketching</option>
                    <option value="Custom Indoor Wall Painting">Wall Mural Painting</option>
                  </select>
                </div>
              </div>

              <div className="input-group">
                <label className="input-label" htmlFor="comm-budget">Approximate Budget (INR)</label>
                <input
                  type="text"
                  id="comm-budget"
                  name="budget"
                  value={formData.budget}
                  onChange={handleInputChange}
                  placeholder="e.g. ₹15,000 - ₹20,000"
                  className="input-field"
                />
              </div>

              <button
                type="submit"
                className="btn-primary"
                style={{
                  width: '100%',
                  padding: '16px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '8px',
                  marginTop: '12px'
                }}
              >
                <Send size={14} />
                Send Inquiry via WhatsApp
              </button>
            </form>
          </div>
        </div>

        {/* Right Column: Premium Studio Easel Backdrop Display */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            position: 'sticky',
            top: '120px'
          }}
          className="commission-easel-container"
        >
          {/* Framed Blank Canvas on Easel */}
          <div
            style={{
              position: 'relative',
              width: '320px',
              height: '380px',
              border: '2px solid rgba(197, 160, 89, 0.4)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              transform: 'rotate(-1deg)',
              backgroundColor: 'var(--color-white)',
              backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 250 250' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='canvasGrain'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23canvasGrain)'/%3E%3C/svg%3E")`,
              backgroundSize: '250px 250px',
              padding: '24px',
              boxShadow: 'var(--shadow-canvas)',
            }}
          >
            <div
              style={{
                width: '100%',
                height: '100%',
                border: '1px dashed var(--color-gold)',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                padding: '20px',
                textAlign: 'center'
              }}
            >
              <Palette size={48} style={{ color: 'var(--color-gold-dark)', opacity: 0.35, marginBottom: '16px' }} />
              <h4 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.25rem', color: 'var(--color-black)', marginBottom: '8px' }}>
                Your Custom Canvas
              </h4>
              <p style={{ fontSize: '0.72rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
                Handcrafted & varnished
              </p>
            </div>
            
            {/* Easel Stand Legs */}
            <div
              style={{
                position: 'absolute',
                bottom: '-60px',
                width: '8px',
                height: '100px',
                backgroundColor: 'rgba(197, 160, 89, 0.45)',
                transform: 'rotate(-12deg)',
                left: '60px',
                zIndex: -1,
              }}
            />
            <div
              style={{
                position: 'absolute',
                bottom: '-60px',
                width: '8px',
                height: '100px',
                backgroundColor: 'rgba(197, 160, 89, 0.45)',
                transform: 'rotate(12deg)',
                right: '60px',
                zIndex: -1,
              }}
            />
            <div
              style={{
                position: 'absolute',
                bottom: '-60px',
                width: '8px',
                height: '120px',
                backgroundColor: 'rgba(197, 160, 89, 0.3)',
                left: '156px',
                zIndex: -2,
              }}
            />
          </div>

          <div style={{ marginTop: '90px', padding: '0 20px', textAlign: 'center' }}>
            <span
              style={{
                fontFamily: 'var(--font-serif)',
                fontStyle: 'italic',
                fontSize: '1.15rem',
                color: 'var(--color-black)'
              }}
            >
              “Every room deserves a window to an imagined world.”
            </span>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .commission-grid {
            grid-template-columns: 1fr !important;
            gap: 48px !important;
          }
          .commission-easel-container {
            position: relative !important;
            top: 0 !important;
            margin-top: 40px;
          }
          .workflow-grid {
            grid-template-columns: 1fr !important;
          }
        }
        @media (max-width: 500px) {
          .form-row-2 {
            grid-template-columns: 1fr !important;
            gap: 0px !important;
          }
        }
      `}</style>
    </section>
  );
}
