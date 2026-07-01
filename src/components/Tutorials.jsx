import React, { useState, useEffect } from 'react';
import { Play, ArrowUpRight } from 'lucide-react';
import { Youtube } from './Icons';
import { tutorials } from '../data/tutorials.js';

export default function Tutorials({ settings }) {
  const [tutorialsList, setTutorialsList] = useState([]);

  useEffect(() => {
    setTutorialsList(tutorials);
  }, []);

  return (
    <section
      id="tutorials"
      style={{
        paddingTop: '100px',
        paddingBottom: '160px',
        backgroundColor: '#3A6E70',
        maxWidth: '100%',
        width: '100vw',
        marginLeft: 'calc(-50vw + 50%)',
        marginRight: 'calc(-50vw + 50%)',
        paddingLeft: 'max(40px, calc((100vw - 1200px)/2))',
        paddingRight: 'max(40px, calc((100vw - 1200px)/2))',
      }}
    >
      {/* Editorial Header */}
      <div className="section-header">
        <span className="section-subtitle" style={{ color: '#D9A441', fontWeight: 700 }}>YouTube Studio</span>
        <h2 className="section-title" style={{ color: '#FFFDF8', fontStyle: 'normal' }}>Technique Guides</h2>
        <p style={{ marginTop: '20px', color: '#D4CEBF', fontSize: '1.05rem', fontWeight: 300, maxWidth: '600px' }}>
          Explore our free video tutorials to learn pigments washes, heavy modeling texture paste, and portrait shading techniques.
        </p>
      </div>

      {/* YouTube Inspired Grid Feed */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))',
          gap: '40px',
          width: '100%',
          marginTop: '40px'
        }}
        className="yt-tutorials-grid"
      >
        {tutorialsList.map((tut) => {
          return (
            <a
              key={tut.id}
              href={tut.youtubeUrl}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: 'flex',
                flexDirection: 'column',
                textDecoration: 'none',
                color: 'var(--color-black)',
                backgroundColor: 'var(--color-white)',
                border: '1px solid var(--border-color)',
                borderRadius: '16px',
                overflow: 'hidden',
                boxShadow: 'var(--shadow-flat)',
                transition: 'var(--transition-smooth)'
              }}
              className="yt-video-card"
            >
              {/* 16:9 Thumbnail Frame */}
              <div
                style={{
                  position: 'relative',
                  width: '100%',
                  aspectRatio: '16/9',
                  backgroundColor: 'var(--color-black)',
                  overflow: 'hidden'
                }}
              >
                <img
                  src={tut.thumbnail}
                  alt={tut.title}
                  onError={(e) => {
                    e.target.style.display = 'none';
                  }}
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    transition: 'transform 0.8s ease',
                    opacity: 0.95
                  }}
                  className="yt-thumbnail-img"
                />

                {/* Constant play overlay button centered */}
                <div
                  style={{
                    position: 'absolute',
                    top: '50%',
                    left: '50%',
                    transform: 'translate(-50%, -50%)',
                    width: '56px',
                    height: '56px',
                    borderRadius: '50%',
                    backgroundColor: 'rgba(255, 0, 0, 0.95)',
                    color: 'var(--color-white)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    boxShadow: '0 8px 20px rgba(255, 0, 0, 0.4)',
                    transition: 'var(--transition-quick)',
                    zIndex: 2
                  }}
                  className="yt-play-btn"
                >
                  <Play size={20} fill="var(--color-white)" style={{ marginLeft: '3px' }} />
                </div>

                {/* Duration overlay badge (Bottom right) */}
                <div
                  style={{
                    position: 'absolute',
                    bottom: '12px',
                    right: '12px',
                    backgroundColor: 'rgba(12, 12, 12, 0.85)',
                    color: 'var(--color-white)',
                    padding: '2px 8px',
                    fontSize: '0.7rem',
                    fontWeight: 700,
                    borderRadius: '4px',
                    zIndex: 2
                  }}
                >
                  {tut.duration}
                </div>

                {/* YouTube Logo Watermark badge (Top right) */}
                <div
                  style={{
                    position: 'absolute',
                    top: '12px',
                    right: '12px',
                    backgroundColor: 'rgba(255, 255, 255, 0.9)',
                    borderRadius: '4px',
                    padding: '4px 8px',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '4px',
                    zIndex: 2
                  }}
                >
                  <Youtube size={14} color="#FF0000" fill="#FF0000" />
                  <span style={{ fontSize: '0.6rem', fontWeight: 800, color: 'var(--color-black)', letterSpacing: '0.05em' }}>
                    YOUTUBE
                  </span>
                </div>

                {/* Red watched timeline progress bar */}
                <div
                  style={{
                    position: 'absolute',
                    bottom: 0,
                    left: 0,
                    width: '75%', // Mimics standard watched progress
                    height: '4px',
                    backgroundColor: '#FF0000',
                    zIndex: 3
                  }}
                />
              </div>

              {/* YouTube metadata details */}
              <div
                style={{
                  padding: '24px',
                  display: 'flex',
                  flexDirection: 'column',
                  flexGrow: 1,
                  textAlign: 'left'
                }}
              >
                {/* Title */}
                <h3
                  style={{
                    fontFamily: 'var(--font-sans)',
                    fontSize: '1.15rem',
                    fontWeight: 700,
                    color: 'var(--color-black)',
                    lineHeight: 1.35,
                    marginBottom: '10px',
                    display: '-webkit-box',
                    WebkitLineClamp: 2,
                    WebkitBoxOrient: 'vertical',
                    overflow: 'hidden'
                  }}
                >
                  {tut.title}
                </h3>

                {/* Description snippet */}
                <p
                  style={{
                    fontSize: '0.85rem',
                    color: 'var(--text-muted)',
                    lineHeight: 1.6,
                    fontWeight: 400,
                    marginBottom: '18px',
                    flexGrow: 1
                  }}
                >
                  {tut.description}
                </p>

                {/* Channel details + Views metadata row */}
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '10px',
                    borderTop: '1px solid var(--border-color)',
                    paddingTop: '14px',
                    marginBottom: '18px'
                  }}
                >
                  {/* Channel icon */}
                  <div
                    style={{
                      width: '32px',
                      height: '32px',
                      borderRadius: '50%',
                      backgroundColor: 'var(--color-gold)',
                      color: 'var(--color-white)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontFamily: 'var(--font-serif)',
                      fontSize: '0.85rem',
                      fontWeight: 700
                    }}
                  >
                    R
                  </div>

                  <div>
                    <span style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--color-black)', display: 'block' }}>
                      Richa's Art Club
                    </span>
                    <span style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>
                      {tut.views} • {tut.uploaded}
                    </span>
                  </div>
                </div>

                {/* Stream action link */}
                <div
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '6px',
                    fontFamily: 'var(--font-sans)',
                    fontSize: '0.78rem',
                    fontWeight: 700,
                    textTransform: 'uppercase',
                    letterSpacing: '0.1em',
                    color: '#FF0000',
                    transition: 'var(--transition-quick)'
                  }}
                  className="yt-link"
                >
                  <span>Watch on YouTube</span>
                  <ArrowUpRight size={14} />
                </div>
              </div>
            </a>
          );
        })}
      </div>

      {/* Massive Visual Youtube Channel trigger */}
      {settings?.youtubeChannelUrl && (
        <div style={{ textAlign: 'center', marginTop: '72px' }}>
          <a
            href={settings.youtubeChannelUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary"
            style={{
              backgroundColor: '#FF0000',
              borderColor: '#FF0000',
              color: 'var(--color-white)',
              padding: '18px 48px',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '12px',
              boxShadow: '0 8px 24px rgba(255, 0, 0, 0.25)'
            }}
            className="btn-yt-channel"
          >
            <Youtube size={18} fill="var(--color-white)" />
            <span>Visit Full YouTube Channel</span>
          </a>
        </div>
      )}

      <style>{`
        .yt-video-card:hover {
          border-color: #FF0000 !important;
          box-shadow: var(--shadow-canvas) !important;
          transform: translateY(-5px);
        }
        .yt-video-card:hover .yt-thumbnail-img {
          transform: scale(1.05);
        }
        .yt-video-card:hover .yt-play-btn {
          transform: translate(-50%, -50%) scale(1.1);
          background-color: #CC0000 !important;
        }
        .yt-video-card:hover .yt-link {
          color: #CC0000 !important;
        }
        .btn-yt-channel:hover {
          background-color: var(--color-white) !important;
          border-color: #FF0000 !important;
          color: #FF0000 !important;
          box-shadow: 0 12px 30px rgba(255, 0, 0, 0.35) !important;
        }
      `}</style>
    </section>
  );
}
