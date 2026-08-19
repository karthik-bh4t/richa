import React, { useState } from 'react';
import { ArrowLeft, Calendar, MapPin, Sparkles, MessageCircle, CheckCircle2, X, Maximize2, Tag, Layers } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function PreviousWorkshops({ settings, onNavigate }) {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedWorkshop, setSelectedWorkshop] = useState(null);

  const pastWorkshops = [
    {
      id: 'past-sculpture-01',
      title: 'Sculpture Art & 3D Clay Floral Masterclass',
      category: 'Sculpture Art',
      date: 'Completed • Recent Batch',
      venue: 'Richa\'s Art Studio, Mysore',
      image: '/assets/workshops/sculpture_art_workshop.jpg',
      badge: 'SCULPTURE ART',
      badgeColor: '#D3315B',
      medium: 'Modeling Clay Paste, Oval Frame Canvas, Acrylic Finishes',
      highlights: [
        '3D relief flower sculpting on canvas & embroidery frame',
        'Modeling paste manipulation & dimensional rose layering',
        'Protective sealing, gradient painting & stem detailing'
      ],
      quote: '“Sculpting 3D roses on fabric was an exceptionally creative and peaceful experience! Richa guided every step with such warmth.”',
      details: 'Hands-on masterclass focusing on relief sculpture technique. Participants learned how to sculpt multi-petaled roses using lightweight sculpture paste, frame the work in canvas hoops, and paint delicate foliage with acrylic washes.'
    },
    {
      id: 'past-texture-01',
      title: 'Heavy Texture & Peacock Impasto Masterclass',
      category: 'Texture Art',
      date: 'Completed • Recent Batch',
      venue: 'Richa\'s Art Studio, Mysore',
      image: '/assets/workshops/texture_art_workshop.jpg',
      badge: 'TEXTURE ART',
      badgeColor: '#C2622D',
      medium: 'Heavy Impasto Gel, Palette Knives & Premium Acrylics on Canvas',
      highlights: [
        'Palette knife impasto stroke techniques & texture building',
        'Royal peacock feather texturing & gradient blending',
        'Botanical floral foreground & shimmering gold accents'
      ],
      quote: '“Creating this large textured peacock painting was pure therapy. The depth and rich colors turned out breathtaking!”',
      details: 'An immersive workshop on heavy-body texture canvas art. Participants mastered palette knife impasto techniques to construct majestic peacocks set against vibrant floral gardens and rich gold highlights.'
    },
    {
      id: 'past-acrylic-portrait-01',
      title: 'Devotional & Classical Acrylic Portrait Masterclass',
      category: 'Acrylic Portrait',
      date: 'Completed • Recent Batch',
      venue: 'Richa\'s Art Studio, Mysore',
      image: '/assets/workshops/acrylic_portrait_workshop.jpg',
      badge: 'ACRYLIC PORTRAIT',
      badgeColor: '#D9A441',
      medium: 'Acrylic Paints on Framed Canvas, Fine Detail Liners & Gold Leafing',
      highlights: [
        'Facial proportions, skin tone layering & feature drawing',
        'Traditional drapery shading & spiritual icon ornamentations',
        'Framing guidelines & long-lasting acrylic varnish coating'
      ],
      quote: '“Painting this traditional Guru portrait was a spiritual and deeply enriching journey. Richa’s guidance on facial symmetry was remarkable.”',
      details: 'Participants learned step-by-step acrylic portraiture techniques, focusing on expressive facial realism, traditional drapery, skin tone blending, and adding golden accents to framed devotional portraits.'
    },
    {
      id: 'past-charcoal-lion-01',
      title: 'Wildlife Realism & Charcoal Lion Masterclass',
      category: 'Charcoal Art',
      date: 'Completed • Recent Batch',
      venue: 'Richa\'s Art Studio, Mysore',
      image: '/assets/workshops/charcoal_lion_art_workshop.jpg',
      badge: 'CHARCOAL ART',
      badgeColor: '#2B2B2B',
      medium: 'White Charcoal Pencil & Compressed Charcoal on Black Toned Paper',
      highlights: [
        'Negative space rendering & white-on-black charcoal contrast',
        'Realistic wildlife fur texturing & mane stroke control',
        'Intense eye highlights & chiaroscuro value depth'
      ],
      quote: '“Capturing the lion’s gaze on black paper using white charcoal was an incredible experience. Learned how to bring fur textures to life!”',
      details: 'Masterclass on white-on-black charcoal drawing. Students explored reverse value shading, negative space composition, and intricate fur rendering to paint realistic wildlife portraits.'
    },
    {
      id: 'past-gold-foil-01',
      title: 'Gilded Gold Leaf & Botanical Canvas Masterclass',
      category: 'Gold Foil Art',
      date: 'Completed • Recent Batch',
      venue: 'Richa\'s Art Studio, Mysore',
      image: '/assets/workshops/gold_foil_art_workshop.jpg',
      badge: 'GOLD FOIL ART',
      badgeColor: '#D9A441',
      medium: '24K Gold Leaf Sheets, Gilding Adhesive, Oil/Acrylic on Circular Canvas',
      highlights: [
        'Circular tondo canvas layout & golden halo gilding',
        'Gilding size adhesive application & burnishing methods',
        'Botanical floral center rendering with rich oil/acrylic glazes'
      ],
      quote: '“Gilding real gold leaf onto a circular canvas was breathtaking. The golden halo effect under studio light is stunning!”',
      details: 'A luxury fine art workshop in gilding and gold leafing. Participants mastered applying delicate gold foil sheets to circular tondo canvases, creating radiant metallic backgrounds behind hand-painted botanical blossoms.'
    },
    {
      id: 'past-doodle-books-01',
      title: 'Creative Doodle Art & Custom Book Lettering Workshop',
      category: 'Doodle Art',
      date: 'Completed • Recent Batch',
      venue: 'Richa\'s Art Studio, Mysore',
      image: '/assets/workshops/doodle_art_books_workshop.jpg',
      badge: 'DOODLE & LETTERING',
      badgeColor: '#D3315B',
      medium: 'Fine Tip Graphic Liners, Acrylic Markers & Custom Wooden Book Boards',
      highlights: [
        'Personalized block typography & custom name lettering',
        'Intricate botanical, pattern & kawaii character doodling',
        'Vibrant color fill shading & protective book coat sealing'
      ],
      quote: '“Our kids loved creating their personalized name doodle book covers! It sparked so much imagination and joy.”',
      details: 'Fun and engaging workshop for kids and beginners on custom doodle art. Participants designed personalized name boards and book covers filled with intricate doodles, whimsical patterns, and vibrant marker gradients.'
    },
    {
      id: 'past-air-dry-clay-01',
      title: 'Air Dry Clay Floral Frame & Mirror Sculpting Workshop',
      category: 'Air Dry Clay',
      date: 'Completed • Recent Batch',
      venue: 'Richa\'s Art Studio, Mysore',
      image: '/assets/workshops/air_dry_clay_workshop.jpg',
      badge: 'AIR DRY CLAY',
      badgeColor: '#3A6E70',
      medium: 'Lightweight Air Dry Clay, Sculpting Tools, Floral Molds & Pastels',
      highlights: [
        'Air-dry clay conditioning, molding & flower petal shaping',
        'Decorative frame & mirror border clay ornamentation',
        'Pastel blush shading, gloss varnishing & gift packaging'
      ],
      quote: '“Sculpting floral frames out of air-dry clay was so tactile and fun! Everyone brought home their custom clay mirror boxed artwork.”',
      details: 'Hands-on clay modeling session. Participants sculpted colorful flowers, succulents, and decorative borders out of air-dry clay to embellish vanity mirrors and photo frames, complete with custom presentation boxes.'
    },
    {
      id: 'past-tote-minions-01',
      title: 'Custom Minions Tote Bag Fabric Painting Workshop',
      category: 'Fabric & Tote Art',
      date: 'Completed • Recent Batch',
      venue: 'Richa\'s Art Studio, Outdoor Garden Mysore',
      image: '/assets/workshops/tote_bag_minions_workshop.jpg',
      badge: 'FABRIC & TOTE ART',
      badgeColor: '#D9A441',
      medium: 'Eco-Friendly Jute & Cotton Canvas Tote Bags, Fabric Acrylic Paints & Heat Setting',
      highlights: [
        'Fabric priming & stencil block outline transferring',
        'Vibrant Minion character painting & color blending',
        'Durable heat-setting for washable, long-lasting tote bags'
      ],
      quote: '“Our outdoor Minions tote bag session under the jackfruit tree was an incredible festive celebration! Every kid created their own custom wearable art bag.”',
      details: 'A vibrant outdoor fabric painting session for kids and families. Participants learned fabric painting techniques on eco-friendly jute tote bags, painting iconic Minion designs complete with heat-set sealing.'
    },
    {
      id: 'past-tote-butterfly-01',
      title: 'Botanical Butterfly Fabric Tote Bag Art Workshop',
      category: 'Fabric & Tote Art',
      date: 'Completed • Recent Batch',
      venue: 'Richa\'s Art Studio, Mysore',
      image: '/assets/workshops/tote_bag_butterflies_workshop.jpg',
      badge: 'FABRIC & TOTE ART',
      badgeColor: '#C2622D',
      medium: 'Canvas Totes, Fabric Paints, Sponge Stamps & Fine Liner Brushes',
      highlights: [
        'Symmetrical butterfly wing outline techniques',
        'Fabric gradient blending & floral decorative borders',
        'Custom name lettering & eco-bag finishing'
      ],
      quote: '“Painting custom butterfly totes with my friends was so rewarding. Wearable art is the best takeaway!”',
      details: 'Hands-on fabric art workshop where participants designed custom butterfly eco totes using textile acrylics, gradient wing blending, and decorative border stamping.'
    },
    {
      id: 'past-christmas-party-01',
      title: 'Festive Christmas Art Party & Santa Studio Celebration',
      category: 'Festive Parties',
      date: 'Completed • Dec Holiday Batch',
      venue: 'Richa\'s Art Studio, Mysore',
      image: '/assets/workshops/christmas_party_workshop.jpg',
      badge: 'HOLIDAY PARTY',
      badgeColor: '#D3315B',
      medium: 'Holiday Ornament Crafts, Custom Gift Bag Decorating & Christmas Treats',
      highlights: [
        'Santa Claus meet & greet with festive holiday music',
        'Hand-decorated Christmas gift bags & ornament painting',
        'Holiday goodies, photo booth & festive art activities'
      ],
      quote: '“The Christmas Art Party was magical! The kids loved painting gift bags and meeting Santa Claus at Richa’s studio.”',
      details: 'A joyous holiday art party celebrating Christmas. Children enjoyed ornament crafting, hand-decorating festive gift bags, photo sessions with Santa Claus, and holiday treats.'
    },
    {
      id: 'past-knife-autumn-01',
      title: 'Golden Autumn Forest Palette Knife Workshop',
      category: 'Knife Painting',
      date: 'Completed • Recent Batch',
      venue: 'Richa\'s Art Studio, Mysore',
      image: '/assets/workshops/knife_painting_autumn_workshop.jpg',
      badge: 'PALETTE KNIFE',
      badgeColor: '#C2622D',
      medium: 'Heavy Body Acrylics, Sculptural Palette Knives & Canvas Board',
      highlights: [
        'Impasto palette knife stroke control & thick paint application',
        'Vibrant autumn tree canopy layering & golden forest pathway',
        'Depth & perspective creation with expressive impasto strokes'
      ],
      quote: '“Creating the golden autumn forest using palette knives was pure joy! The texture and warm glowing colors turned out amazing.”',
      details: 'Masterclass on palette knife impasto painting. Students mastered applying thick, textured strokes to create an autumnal forest pathway drenched in golden yellow and warm terracotta hues.'
    },
    {
      id: 'past-canvas-sunflower-01',
      title: 'Golden Sunflower Field Sunset Canvas Masterclass',
      category: 'Canvas Painting',
      date: 'Completed • Recent Batch',
      venue: 'Richa\'s Art Studio, Mysore',
      image: '/assets/workshops/canvas_sunflower_workshop.jpg',
      badge: 'CANVAS PAINTING',
      badgeColor: '#3A6E70',
      medium: 'Artist Acrylics, Spiral Sketchbook / Stretched Canvas, Filbert Brushes',
      highlights: [
        'Sunset horizon gradient wash & warm golden glow blending',
        'Layered sunflower field texturing & petal detail painting',
        'Color contrast & expressive botanical realism'
      ],
      quote: '“As a senior beginner, Richa made canvas painting so encouraging. I am so proud of my golden sunflower field masterpiece!”',
      details: 'An uplifting canvas painting masterclass suitable for all ages. Participants painted a glowing golden sunset sky tapering down into a vibrant field of blooming sunflowers.'
    },
    {
      id: 'past-001',
      title: 'Watercolor Bleed & Gradient Masterclass',
      category: 'Watercolor',
      date: 'Completed • Dec 2025',
      venue: 'Gokulam Studio, Mysore',
      image: '/assets/workshops/watercolor_class.webp',
      badge: 'WATERCOLOR',
      badgeColor: '#3A6E70',
      medium: 'Cold Press Watercolor Paper, Artist Pigments & Round Brushes',
      highlights: [
        'Wet-on-wet water flow dynamics',
        'Color blending & gradient washes',
        'Botanical watercolor techniques'
      ],
      quote: '“Learning color flow from Richa opened a whole new creative world for me!”',
      details: 'A soothing masterclass in fluid watercolor dynamics. Students explored color pigment dispersion, wet-on-wet paper control, and creating layered botanical illustrations.'
    },
    {
      id: 'past-002',
      title: 'Heavy Textured Canvas & Palette Knife Workshop',
      category: 'Knife Painting',
      date: 'Completed • Nov 2025',
      venue: 'Gokulam Studio, Mysore',
      image: '/assets/workshops/acrylic_texture.webp',
      badge: 'TEXTURE ART',
      badgeColor: '#C2622D',
      medium: 'Impasto Paste, Palette Knives & Metallic Leafing',
      highlights: [
        'Impasto Modeling Paste application',
        'Sculptural palette knife sculpting',
        '3D gold leafing accents'
      ],
      quote: '“Deeply therapeutic session. Loved taking home my textured canvas!”',
      details: 'Participants crafted abstract textural landscapes and floral compositions using professional palette knives and heavy impasto media.'
    },
    {
      id: 'past-003',
      title: 'Charcoal Sketching & Value Contrast Workshop',
      category: 'Charcoal Art',
      date: 'Completed • Oct 2025',
      venue: 'Online Global Session',
      image: '/assets/workshops/charcoal_sketching.webp',
      badge: 'CHARCOAL',
      badgeColor: '#2B2B2B',
      medium: 'Willow Charcoal, Compressed Graphite & Kneaded Erasers',
      highlights: [
        'Willow charcoal smudging techniques',
        'Chiaroscuro light & shadow values',
        'Portrait shading principles'
      ],
      quote: '“The online interaction felt just like being in the room with Richa.”',
      details: 'A virtual masterclass focusing on value contrast, light source rendering, and expressive smudging methods using charcoal sticks and blenders.'
    },
    {
      id: 'past-004',
      title: 'Traditional Indian Art & Motif Masterclass',
      category: 'Charcoal Art',
      date: 'Completed • Sep 2025',
      venue: 'Gokulam Studio, Mysore',
      image: '/assets/tutorials/watercolor_bleed.webp',
      badge: 'HERITAGE',
      badgeColor: '#D9A441',
      medium: 'Poster Colors, Gold Foil & Fine Detail Liners',
      highlights: [
        'Intricate Indian folk motifs',
        'Tanjore gold leafing intro',
        'Classical border ornamentation'
      ],
      quote: '“Richa respects traditional techniques while making them accessible.”',
      details: 'Masterclass celebrating traditional heritage motifs, fine symmetry, gold foil ornamentation, and classic folk motifs.'
    }
  ];

  const categories = ['All', 'Sculpture Art', 'Texture Art', 'Knife Painting', 'Canvas Painting', 'Fabric & Tote Art', 'Gold Foil Art', 'Doodle Art', 'Air Dry Clay', 'Acrylic Portrait', 'Charcoal Art', 'Festive Parties', 'Watercolor'];

  const filteredWorkshops = selectedCategory === 'All'
    ? pastWorkshops
    : pastWorkshops.filter(ws => ws.category === selectedCategory);

  const handleInquire = (title) => {
    const message = `Hi Richa! 👋 I saw your past workshop "${title}" on your website. Please notify me when you host the next batch!`;
    const encoded = encodeURIComponent(message);
    const whatsappNumber = settings?.whatsappNumber || '919535232320';
    window.open(`https://wa.me/${whatsappNumber}?text=${encoded}`, '_blank');
  };

  return (
    <section
      id="previous-workshops"
      style={{
        paddingTop: '90px',
        paddingBottom: '140px',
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
      {/* Back Button */}
      <div style={{ marginBottom: '32px' }}>
        <button
          onClick={() => {
            if (onNavigate) onNavigate('workshops');
            window.scrollTo({ top: 0, behavior: 'instant' });
          }}
          style={{
            backgroundColor: 'rgba(255, 253, 248, 0.1)',
            color: '#FFFDF8',
            border: '1px solid rgba(255, 253, 248, 0.2)',
            padding: '10px 20px',
            borderRadius: '24px',
            fontSize: '0.82rem',
            fontWeight: 700,
            cursor: 'pointer',
            display: 'inline-flex',
            alignItems: 'center',
            gap: '8px',
            transition: 'all 0.25s ease'
          }}
        >
          <ArrowLeft size={16} /> Back to Workshops
        </button>
      </div>

      {/* Header */}
      <div style={{ textAlign: 'center', marginBottom: '44px', padding: '0 10px' }}>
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
          STUDIO ARCHIVE & GALLERY
        </span>
        <h1
          style={{
            fontFamily: 'var(--font-serif)',
            fontSize: 'clamp(2.2rem, 5vw, 3.4rem)',
            fontWeight: 400,
            color: '#FFFDF8',
            marginBottom: '14px',
            lineHeight: 1.15
          }}
        >
          Previous Workshops
        </h1>
        <p
          style={{
            maxWidth: '660px',
            margin: '0 auto',
            color: '#F7F1E3',
            fontSize: '1.05rem',
            fontWeight: 300,
            lineHeight: 1.6
          }}
        >
          Explore photos, participant creations, and auto-filled technique highlights from our past Sculpture Art, Texture Art, and fine art masterclasses.
        </p>
      </div>

      {/* Category Filter Tabs */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'center',
          gap: '10px',
          flexWrap: 'wrap',
          marginBottom: '48px'
        }}
      >
        {categories.map((cat) => {
          const isActive = selectedCategory === cat;
          return (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              style={{
                backgroundColor: isActive ? '#D9A441' : 'rgba(255, 253, 248, 0.08)',
                color: isActive ? '#1C252E' : '#FFFDF8',
                border: isActive ? '1px solid #D9A441' : '1px solid rgba(255, 253, 248, 0.15)',
                padding: '8px 18px',
                borderRadius: '20px',
                fontSize: '0.82rem',
                fontWeight: isActive ? 800 : 500,
                cursor: 'pointer',
                transition: 'all 0.25s ease'
              }}
            >
              {cat}
            </button>
          );
        })}
      </div>

      {/* Past Workshops Grid */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
          gap: '28px'
        }}
      >
        {filteredWorkshops.map((ws) => (
          <div
            key={ws.id}
            style={{
              backgroundColor: 'rgba(255, 253, 248, 0.96)',
              borderRadius: '16px',
              overflow: 'hidden',
              boxShadow: '0 12px 30px rgba(0,0,0,0.2)',
              border: '1px solid rgba(217, 164, 65, 0.25)',
              color: '#2B2B2B',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              transition: 'transform 0.3s ease, box-shadow 0.3s ease'
            }}
            className="past-ws-card"
          >
            <div>
              {/* Image Frame with Click to Zoom */}
              <div
                onClick={() => setSelectedWorkshop(ws)}
                style={{
                  width: '100%',
                  height: '240px',
                  position: 'relative',
                  overflow: 'hidden',
                  backgroundColor: '#F7F1E3',
                  cursor: 'pointer'
                }}
              >
                <img
                  src={ws.image}
                  alt={ws.title}
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
                <span
                  style={{
                    position: 'absolute',
                    top: '12px',
                    right: '12px',
                    backgroundColor: ws.badgeColor || '#C2622D',
                    color: '#FFFDF8',
                    fontSize: '0.68rem',
                    fontWeight: 800,
                    padding: '4px 10px',
                    borderRadius: '10px',
                    letterSpacing: '0.08em'
                  }}
                >
                  {ws.badge}
                </span>

                <div
                  style={{
                    position: 'absolute',
                    bottom: '12px',
                    right: '12px',
                    backgroundColor: 'rgba(0,0,0,0.65)',
                    color: '#FFFDF8',
                    padding: '6px',
                    borderRadius: '50%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center'
                  }}
                  title="View details & full picture"
                >
                  <Maximize2 size={14} />
                </div>
              </div>

              {/* Body Content */}
              <div style={{ padding: '24px' }}>
                <div style={{ display: 'flex', gap: '14px', fontSize: '0.78rem', color: '#62574E', marginBottom: '10px', flexWrap: 'wrap' }}>
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                    <Calendar size={14} color="#C2622D" /> {ws.date}
                  </span>
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                    <MapPin size={14} color="#3A6E70" /> {ws.venue}
                  </span>
                </div>

                <h3
                  onClick={() => setSelectedWorkshop(ws)}
                  style={{
                    fontFamily: 'var(--font-serif)',
                    fontSize: '1.45rem',
                    fontWeight: 700,
                    color: '#2B2B2B',
                    marginBottom: '10px',
                    lineHeight: 1.25,
                    cursor: 'pointer'
                  }}
                >
                  {ws.title}
                </h3>

                {ws.medium && (
                  <div style={{ fontSize: '0.8rem', color: '#7E6C5F', marginBottom: '14px', display: 'flex', alignItems: 'center', gap: '6px' }}>
                    <Layers size={14} color="#D9A441" />
                    <span><strong>Medium:</strong> {ws.medium}</span>
                  </div>
                )}

                {/* Highlights List */}
                <div style={{ marginBottom: '16px' }}>
                  {ws.highlights.map((h, i) => (
                    <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '6px', fontSize: '0.85rem', color: '#4A3E3D', marginBottom: '6px' }}>
                      <CheckCircle2 size={14} color="#3A6E70" style={{ flexShrink: 0, marginTop: '3px' }} />
                      <span>{h}</span>
                    </div>
                  ))}
                </div>

                {/* Quote */}
                <p
                  style={{
                    fontStyle: 'italic',
                    fontSize: '0.88rem',
                    color: '#62574E',
                    backgroundColor: 'rgba(43,43,43,0.04)',
                    padding: '10px 14px',
                    borderRadius: '8px',
                    borderLeft: '3px solid #D9A441',
                    margin: 0
                  }}
                >
                  {ws.quote}
                </p>
              </div>
            </div>

            {/* Inquire Next Batch Button */}
            <div style={{ padding: '0 24px 24px 24px', display: 'flex', gap: '10px' }}>
              <button
                onClick={() => setSelectedWorkshop(ws)}
                style={{
                  flex: 1,
                  backgroundColor: 'rgba(43,43,43,0.08)',
                  color: '#2B2B2B',
                  border: '1px solid rgba(43,43,43,0.2)',
                  padding: '12px',
                  borderRadius: '24px',
                  fontSize: '0.78rem',
                  fontWeight: 700,
                  cursor: 'pointer'
                }}
              >
                View Details
              </button>
              <button
                onClick={() => handleInquire(ws.title)}
                style={{
                  flex: 2,
                  backgroundColor: '#D9A441',
                  color: '#2B2B2B',
                  border: 'none',
                  padding: '12px 14px',
                  borderRadius: '24px',
                  fontSize: '0.78rem',
                  fontWeight: 800,
                  letterSpacing: '0.04em',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '6px'
                }}
              >
                <MessageCircle size={15} />
                Notify Next Batch
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Workshop Detail Modal / Lightbox */}
      <AnimatePresence>
        {selectedWorkshop && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedWorkshop(null)}
            style={{
              position: 'fixed',
              top: 0,
              left: 0,
              width: '100vw',
              height: '100vh',
              backgroundColor: 'rgba(12, 12, 12, 0.88)',
              backdropFilter: 'blur(8px)',
              zIndex: 99999,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '20px'
            }}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              style={{
                backgroundColor: '#FFFDF8',
                color: '#2B2B2B',
                borderRadius: '20px',
                maxWidth: '850px',
                width: '100%',
                maxHeight: '90vh',
                overflowY: 'auto',
                position: 'relative',
                boxShadow: '0 20px 50px rgba(0,0,0,0.5)',
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))'
              }}
            >
              {/* Close Button */}
              <button
                onClick={() => setSelectedWorkshop(null)}
                style={{
                  position: 'absolute',
                  top: '16px',
                  right: '16px',
                  backgroundColor: 'rgba(0,0,0,0.6)',
                  color: '#FFFDF8',
                  border: 'none',
                  borderRadius: '50%',
                  width: '36px',
                  height: '36px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: 'pointer',
                  zIndex: 10
                }}
              >
                <X size={20} />
              </button>

              {/* Image Column */}
              <div style={{ position: 'relative', backgroundColor: '#1C252E', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <img
                  src={selectedWorkshop.image}
                  alt={selectedWorkshop.title}
                  style={{ width: '100%', height: '100%', maxHeight: '480px', objectFit: 'cover' }}
                />
              </div>

              {/* Info Column */}
              <div style={{ padding: '32px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                <div>
                  <span
                    style={{
                      fontSize: '0.7rem',
                      fontWeight: 800,
                      letterSpacing: '0.1em',
                      backgroundColor: selectedWorkshop.badgeColor || '#C2622D',
                      color: '#FFFDF8',
                      padding: '4px 10px',
                      borderRadius: '8px',
                      display: 'inline-block',
                      marginBottom: '12px'
                    }}
                  >
                    {selectedWorkshop.badge}
                  </span>

                  <h2
                    style={{
                      fontFamily: 'var(--font-serif)',
                      fontSize: '1.65rem',
                      color: '#2B2B2B',
                      marginBottom: '14px',
                      lineHeight: 1.2
                    }}
                  >
                    {selectedWorkshop.title}
                  </h2>

                  <div style={{ display: 'flex', gap: '14px', fontSize: '0.8rem', color: '#62574E', marginBottom: '16px', flexWrap: 'wrap' }}>
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                      <Calendar size={15} color="#C2622D" /> {selectedWorkshop.date}
                    </span>
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                      <MapPin size={15} color="#3A6E70" /> {selectedWorkshop.venue}
                    </span>
                  </div>

                  {selectedWorkshop.details && (
                    <p style={{ fontSize: '0.9rem', color: '#4A3E3D', lineHeight: 1.6, marginBottom: '20px' }}>
                      {selectedWorkshop.details}
                    </p>
                  )}

                  <div style={{ marginBottom: '20px' }}>
                    <h4 style={{ fontSize: '0.82rem', textTransform: 'uppercase', letterSpacing: '0.08em', color: '#62574E', marginBottom: '8px' }}>
                      Key Techniques Covered:
                    </h4>
                    {selectedWorkshop.highlights.map((h, i) => (
                      <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.85rem', color: '#2B2B2B', marginBottom: '6px' }}>
                        <CheckCircle2 size={15} color="#3A6E70" />
                        <span>{h}</span>
                      </div>
                    ))}
                  </div>

                  <p
                    style={{
                      fontStyle: 'italic',
                      fontSize: '0.88rem',
                      color: '#62574E',
                      backgroundColor: 'rgba(217, 164, 65, 0.1)',
                      padding: '12px 16px',
                      borderRadius: '8px',
                      borderLeft: '4px solid #D9A441',
                      marginBottom: '24px'
                    }}
                  >
                    {selectedWorkshop.quote}
                  </p>
                </div>

                <button
                  onClick={() => {
                    handleInquire(selectedWorkshop.title);
                    setSelectedWorkshop(null);
                  }}
                  style={{
                    width: '100%',
                    backgroundColor: '#D9A441',
                    color: '#2B2B2B',
                    border: 'none',
                    padding: '14px 20px',
                    borderRadius: '28px',
                    fontSize: '0.85rem',
                    fontWeight: 800,
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '8px',
                    boxShadow: '0 6px 18px rgba(217, 164, 65, 0.3)'
                  }}
                >
                  <MessageCircle size={17} />
                  Request Batch Re-run via WhatsApp
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`
        .past-ws-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 18px 40px rgba(0,0,0,0.25) !important;
        }
      `}</style>
    </section>
  );
}

