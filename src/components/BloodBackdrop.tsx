import React from 'react';

export const BloodBackdrop: React.FC = () => {
  return (
    <div className="blood-bg-layer" aria-hidden="true">
      {/* Top ambient blood red gradient bleed */}
      <div className="blood-drip-top" />

      {/* Atmospheric Blood Droplets and Ink Splatters across background */}
      {/* Drop 1 - Top Right */}
      <div
        className="blood-drop animate-blood-slow"
        style={{
          width: '180px',
          height: '180px',
          top: '3%',
          right: '4%',
          opacity: 0.15,
        }}
      />

      {/* Drop 2 - Mid Left */}
      <div
        className="blood-drop"
        style={{
          width: '240px',
          height: '240px',
          top: '40%',
          left: '-40px',
          opacity: 0.12,
        }}
      />

      {/* Drop 3 - Bottom Right */}
      <div
        className="blood-drop animate-blood-slow"
        style={{
          width: '280px',
          height: '280px',
          bottom: '5%',
          right: '-50px',
          opacity: 0.14,
        }}
      />

      {/* Drop 4 - Center subtle splatter */}
      <div
        className="blood-drop"
        style={{
          width: '140px',
          height: '140px',
          top: '65%',
          left: '42%',
          opacity: 0.08,
        }}
      />

      {/* SVG Stylized Blood Drip accents at the corners */}
      <svg
        className="blood-splatter top-0 left-0 w-48 h-48"
        viewBox="0 0 200 200"
        fill="#8B0000"
      >
        <path d="M0,0 L180,0 C170,30 160,50 150,60 C130,80 120,40 100,70 C90,85 85,140 75,160 C70,170 60,175 55,160 C45,130 40,80 30,70 C15,55 5,30 0,0 Z" />
        <circle cx="75" cy="180" r="6" />
        <circle cx="76" cy="198" r="4" />
        <circle cx="140" cy="95" r="5" />
      </svg>

      <svg
        className="blood-splatter top-0 right-1/4 w-36 h-36"
        viewBox="0 0 200 200"
        fill="#6B0000"
      >
        <path d="M0,0 L140,0 C130,20 120,60 110,90 C105,105 95,110 90,95 C80,70 70,50 50,40 C30,30 10,20 0,0 Z" />
        <circle cx="110" cy="115" r="5" />
        <circle cx="111" cy="130" r="3" />
      </svg>

      <svg
        className="blood-splatter bottom-0 right-10 w-56 h-56 rotate-180"
        viewBox="0 0 200 200"
        fill="#7A0000"
      >
        <path d="M0,0 L160,0 C140,25 130,70 120,110 C115,130 105,135 100,115 C90,80 75,55 50,45 C25,35 10,20 0,0 Z" />
        <circle cx="120" cy="135" r="6" />
        <circle cx="121" cy="155" r="4" />
      </svg>
    </div>
  );
};
