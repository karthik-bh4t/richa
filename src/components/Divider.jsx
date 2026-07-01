import React from 'react';

export default function BrushStrokeDivider({ color = 'var(--color-terracotta)', style = {} }) {
  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        width: '100%',
        margin: '40px auto',
        padding: '0 40px',
        opacity: 0.85,
        ...style
      }}
    >
      <svg
        viewBox="0 0 1200 24"
        width="100%"
        height="24px"
        preserveAspectRatio="none"
        style={{ overflow: 'visible' }}
      >
        <path
          d="M 10,12 C 150,15 300,8 450,11 C 600,14 750,9 900,12 C 1050,15 1120,10 1190,12"
          fill="none"
          stroke={color}
          strokeWidth="4"
          strokeLinecap="round"
          style={{ opacity: 0.95 }}
        />
        <path
          d="M 30,14 C 180,12 320,15 480,10 C 640,6 790,14 940,11 C 1080,8 1140,12 1170,13"
          fill="none"
          stroke={color}
          strokeWidth="2"
          strokeLinecap="round"
          style={{ opacity: 0.65 }}
        />
      </svg>
    </div>
  );
}
