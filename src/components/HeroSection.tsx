import React from 'react';
import { ArrowRight, LayoutGrid } from 'lucide-react';
import { HeroContent, PageId, SiteImages } from '../types';
import { GeometricBg } from './GeometricBg';

interface HeroSectionProps {
  hero: HeroContent;
  images: SiteImages;
  onNavigate: (page: PageId) => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  hero,
  images,
  onNavigate,
}) => {
  return (
    <GeometricBg variant="hero" imageUrl={images.heroBg} className="min-h-[calc(100vh-4rem)] flex items-center">
      <div className="w-full max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-12 py-10 lg:py-0 min-h-[calc(100vh-4rem)] grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-6 items-center">
        {/* LEFT: Bold Comic-Book Cover Title & Copy */}
        <div className="lg:col-span-7 flex flex-col justify-center items-start animate-slide-up py-4 lg:py-10">
          <div className="flex flex-col leading-[0.88] select-none">
            <h1 className="font-display uppercase tracking-[0.03em]">
              <span
                className="block hero-shadow-white"
                style={{
                  color: 'var(--il-white)',
                  fontSize: 'clamp(4.2rem, 9.5vw, 8.2rem)',
                }}
              >
                {hero.titleTop}
              </span>
              <span
                className="block hero-shadow-orange italic pr-2"
                style={{
                  color: 'var(--il-orange)',
                  fontSize: 'clamp(4.2rem, 9.8vw, 8.4rem)',
                }}
              >
                {hero.titleHighlight}
              </span>
            </h1>
          </div>

          <p
            className="mt-5 text-lg sm:text-xl font-bold max-w-xl leading-snug"
            style={{ color: 'var(--il-navy)' }}
          >
            {hero.subtitle}
          </p>

          <p
            className="mt-3 text-sm sm:text-base font-medium max-w-xl leading-relaxed px-4 py-3 border-2"
            style={{
              color: 'var(--il-text)',
              backgroundColor: 'rgba(255, 255, 255, 0.86)',
              borderColor: 'var(--il-navy)',
              boxShadow: '4px 4px 0 rgba(7, 23, 47, 0.9)',
            }}
          >
            {hero.description}
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={() => {
                onNavigate('menu');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="poly-btn px-8 py-4 font-display text-xl sm:text-2xl tracking-wider uppercase flex items-center gap-2.5 transition-transform duration-150 hover:-translate-y-1 hover:scale-[1.02] active:translate-y-0"
              style={{
                backgroundColor: 'var(--il-red)',
                color: 'var(--il-white)',
                boxShadow: '5px 5px 0 var(--il-navy)',
              }}
            >
              <span>{hero.ctaLabel}</span>
              <ArrowRight className="w-5 h-5" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={() => {
                onNavigate('tutorial');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="poly-btn px-6 py-4 text-sm sm:text-base font-bold flex items-center gap-2 border-2 transition-transform duration-150 hover:-translate-y-0.5"
              style={{
                backgroundColor: 'var(--il-yellow)',
                color: 'var(--il-navy)',
                borderColor: 'var(--il-navy)',
                boxShadow: '4px 4px 0 var(--il-navy)',
              }}
            >
              <LayoutGrid className="w-4 h-4" aria-hidden="true" />
              <span>TUTORIAL AR</span>
            </button>
          </div>
        </div>

        {/* RIGHT: Grounded Original Mascot — Penjaga Geometri */}
        <div className="lg:col-span-5 relative flex items-end justify-center self-end min-h-[340px] sm:min-h-[420px] lg:min-h-[calc(100vh-5rem)]">
          {/* Angular comic backing frame behind mascot */}
          <div
            aria-hidden="true"
            className="absolute bottom-6 sm:bottom-10 w-[260px] sm:w-[330px] lg:w-[370px] h-[260px] sm:h-[330px] lg:h-[370px]"
            style={{
              background:
                'linear-gradient(135deg, var(--il-yellow) 0%, var(--il-blue) 60%, var(--il-navy) 100%)',
              clipPath: 'polygon(18% 0%, 100% 14%, 88% 92%, 4% 100%, 0% 38%)',
              opacity: 0.9,
              boxShadow: '8px 8px 0 var(--il-navy)',
            }}
          />
          <div
            aria-hidden="true"
            className="absolute bottom-14 sm:bottom-20 right-4 sm:right-8 w-20 h-20 halftone-yellow opacity-65"
            style={{ clipPath: 'polygon(50% 0, 100% 50%, 50% 100%, 0 50%)' }}
          />

          {/* Original Penjaga Geometri sprite grounded cleanly */}
          <div className="relative z-10 flex flex-col items-center animate-float-hero group">
            <img
              src={images.mascotHero}
              alt="Penjaga Geometri — maskot rasmi platform pembelajaran ILUSTRIA"
              referrerPolicy="no-referrer"
              className="w-[260px] sm:w-[340px] lg:w-[390px] xl:w-[420px] max-h-[76vh] object-contain object-bottom drop-shadow-[0_14px_20px_rgba(7,23,47,0.38)] transition-transform duration-300 group-hover:scale-[1.03] group-hover:-rotate-1"
            />
            <div
              className="poly-btn -mt-4 px-5 py-1.5 text-xs font-extrabold uppercase tracking-wider border-2"
              style={{
                backgroundColor: 'var(--il-navy)',
                color: 'var(--il-yellow)',
                borderColor: 'var(--il-white)',
              }}
            >
              Penjaga Geometri
            </div>
          </div>
        </div>
      </div>
    </GeometricBg>
  );
};
