import React from 'react';

interface GeometricBgProps {
  variant?: 'hero' | 'section';
  imageUrl?: string;
  bgColor?: string;
  children: React.ReactNode;
  className?: string;
}

export const GeometricBg: React.FC<GeometricBgProps> = ({
  variant = 'section',
  imageUrl,
  bgColor,
  children,
  className = '',
}) => {
  if (variant === 'hero') {
    return (
      <div
        className={`relative overflow-hidden ${className}`}
        style={{ backgroundColor: bgColor || 'var(--il-cream)' }}
      >
        {/* User's original Low Poly comic-book geometric background */}
        {imageUrl && (
          <img
            src={imageUrl}
            alt=""
            aria-hidden="true"
            referrerPolicy="no-referrer"
            className="pointer-events-none select-none absolute inset-0 w-full h-full object-cover object-center"
          />
        )}
        {/* Subtle readability glow centered gently behind text area without hiding edge shards */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 68% 72% at 50% 52%, rgba(255, 241, 214, 0.72) 0%, rgba(255, 241, 214, 0.25) 60%, rgba(255, 241, 214, 0) 100%)',
          }}
        />
        <div className="relative z-10">{children}</div>
      </div>
    );
  }

  return (
    <div
      className={`relative overflow-hidden min-h-[70vh] ${className}`}
      style={{ backgroundColor: bgColor || 'var(--il-cream)' }}
    >
      {/* Subtle halftone texture along outer perimeter */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 halftone-dots"
      />

      {/* Top-left angular shard composition */}
      <svg
        aria-hidden="true"
        viewBox="0 0 360 220"
        className="pointer-events-none absolute top-0 left-0 w-44 sm:w-64 lg:w-80 h-auto opacity-95"
      >
        <polygon points="0,0 260,0 110,95 0,48" fill="var(--il-yellow)" />
        <polygon points="0,0 175,0 60,115 0,165" fill="var(--il-navy)" />
        <polygon points="0,0 105,0 0,110" fill="var(--il-red)" />
        <polygon points="115,0 215,0 92,70" fill="var(--il-blue)" opacity="0.92" />
        <polygon points="0,125 65,98 0,210" fill="var(--il-light-blue)" opacity="0.85" />
      </svg>

      {/* Top-right angular shard composition */}
      <svg
        aria-hidden="true"
        viewBox="0 0 360 220"
        className="pointer-events-none absolute top-0 right-0 w-40 sm:w-56 lg:w-72 h-auto opacity-90"
      >
        <polygon points="360,0 120,0 260,82 360,46" fill="var(--il-blue)" />
        <polygon points="360,0 220,0 360,130" fill="var(--il-navy)" />
        <polygon points="360,0 285,0 360,82" fill="var(--il-red)" />
        <polygon points="220,0 310,45 180,25" fill="var(--il-yellow)" opacity="0.9" />
      </svg>

      {/* Bottom-left angular accent */}
      <svg
        aria-hidden="true"
        viewBox="0 0 280 180"
        className="pointer-events-none absolute bottom-0 left-0 w-36 sm:w-52 lg:w-64 h-auto opacity-85"
      >
        <polygon points="0,180 220,180 95,112 0,145" fill="var(--il-blue)" />
        <polygon points="0,180 140,180 0,72" fill="var(--il-navy)" />
        <polygon points="0,180 88,180 22,126" fill="var(--il-red)" />
        <polygon points="90,180 190,160 125,135" fill="var(--il-yellow)" />
      </svg>

      {/* Bottom-right angular accent */}
      <svg
        aria-hidden="true"
        viewBox="0 0 320 190"
        className="pointer-events-none absolute bottom-0 right-0 w-40 sm:w-56 lg:w-72 h-auto opacity-90"
      >
        <polygon points="320,190 90,190 210,118 320,155" fill="var(--il-yellow)" />
        <polygon points="320,190 175,190 320,68" fill="var(--il-navy)" />
        <polygon points="320,190 240,190 320,112" fill="var(--il-red)" />
        <polygon points="165,190 250,150 205,190" fill="var(--il-light-blue)" />
      </svg>

      <div className="relative z-10">{children}</div>
    </div>
  );
};
