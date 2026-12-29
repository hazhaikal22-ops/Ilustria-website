import React from 'react';
import {
  Palette,
  BookOpen,
  ScanLine,
  Award,
  Image as ImageIcon,
  UserCheck,
  ArrowRight,
} from 'lucide-react';
import { MenuCardItem, PageHeadingMeta, PageId, PageStyle, SiteImages } from '../types';
import {
  getAccentColor,
  getBodyTextColor,
  getHeadingColor,
  getPageBgOverride,
  getSpacingClass,
  getTextAlignClass,
} from '../utils/pageStyleHelpers';
import { GeometricBg } from './GeometricBg';

interface MenuPageProps {
  images: SiteImages;
  heading: PageHeadingMeta;
  items: MenuCardItem[];
  pageStyle?: PageStyle;
  onNavigate: (page: PageId) => void;
}

const ICON_MAP: Partial<Record<PageId, React.FC<{ className?: string }>>> = {
  kenali: Palette,
  pembelajaran: BookOpen,
  tutorial: ScanLine,
  kuiz: Award,
  galeri: ImageIcon,
};

const COLOR_MAP: Record<MenuCardItem['accent'], { bg: string; text: string; numColor: string; shadow: string }> = {
  red: { bg: 'var(--il-red)', text: 'var(--il-white)', numColor: 'var(--il-yellow)', shadow: 'var(--il-navy)' },
  navy: { bg: 'var(--il-navy)', text: 'var(--il-white)', numColor: 'var(--il-light-blue)', shadow: 'var(--il-red)' },
  yellow: { bg: 'var(--il-yellow)', text: 'var(--il-navy)', numColor: 'var(--il-red)', shadow: 'var(--il-navy)' },
  blue: { bg: 'var(--il-blue)', text: 'var(--il-white)', numColor: 'var(--il-yellow)', shadow: 'var(--il-navy)' },
  white: { bg: 'var(--il-white)', text: 'var(--il-navy)', numColor: 'var(--il-red)', shadow: 'var(--il-navy)' },
  deepNavy: { bg: 'var(--il-deep-navy)', text: 'var(--il-white)', numColor: 'var(--il-yellow)', shadow: 'var(--il-red)' },
};

export const MenuPage: React.FC<MenuPageProps> = ({
  images,
  heading,
  items,
  pageStyle,
  onNavigate,
}) => {
  const go = (page: PageId) => {
    onNavigate(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const mediaPos = pageStyle?.mediaPosition || 'right';
  const alignClass = getTextAlignClass(pageStyle?.textAlign);

  return (
    <GeometricBg
      variant="section"
      bgColor={getPageBgOverride(pageStyle)}
      className={getSpacingClass(pageStyle?.spacing)}
    >
      <div className="max-w-[1200px] mx-auto">
        <div
          className={`mb-12 gap-8 items-center ${
            mediaPos === 'top'
              ? 'flex flex-col-reverse text-center'
              : 'grid grid-cols-1 lg:grid-cols-12'
          }`}
        >
          <div
            className={`${
              mediaPos === 'top'
                ? 'w-full flex flex-col items-center'
                : `lg:col-span-8 flex flex-col ${alignClass} ${mediaPos === 'left' ? 'lg:order-2' : 'lg:order-1'}`
            } animate-slide-up`}
          >
            <p
              className="text-xs sm:text-sm font-bold uppercase tracking-[0.14em]"
              style={{ color: getAccentColor(pageStyle, 'var(--il-red)') }}
            >
              {heading.eyebrow}
            </p>
            <h2
              className="mt-2 font-display text-4xl sm:text-6xl uppercase leading-none"
              style={{ color: getHeadingColor(pageStyle) }}
            >
              {heading.titlePrefix}{' '}
              <span style={{ color: pageStyle?.accentColor || 'var(--il-blue)' }}>
                {heading.titleHighlight}
              </span>
            </h2>
            <p
              className="mt-3 text-sm sm:text-base max-w-xl"
              style={{ color: getBodyTextColor(pageStyle) }}
            >
              {heading.description}
            </p>
          </div>
          <div
            className={`${
              mediaPos === 'top'
                ? 'flex justify-center'
                : `lg:col-span-4 flex justify-center ${
                    mediaPos === 'left' ? 'lg:order-1 lg:justify-start' : 'lg:order-2 lg:justify-end'
                  }`
            }`}
          >
            <div className="flex items-center gap-4">
              <img
                src={images.mascotBust}
                alt="Penjaga Geometri"
                referrerPolicy="no-referrer"
                className="w-24 sm:w-28 h-auto object-contain animate-float-hero drop-shadow-[0_8px_12px_rgba(7,23,47,0.28)]"
              />
              <button
                type="button"
                onClick={() => go('tentang')}
                className="poly-btn px-5 py-3 text-xs sm:text-sm font-bold flex items-center gap-2 border-2 transition-transform hover:-translate-y-0.5"
                style={{
                  backgroundColor: 'var(--il-white)',
                  color: 'var(--il-navy)',
                  borderColor: 'var(--il-navy)',
                  boxShadow: '4px 4px 0 var(--il-navy)',
                }}
              >
                <UserCheck className="w-4 h-4" aria-hidden="true" />
                <span>Tentang Saya</span>
              </button>
            </div>
          </div>
        </div>

        {/* Polygon comic-panel menu grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {items
            .filter((item) => (item.id as string) !== 'aktiviti')
            .map((item, idx) => {
            const Icon = ICON_MAP[item.id] || Palette;
            const colors = COLOR_MAP[item.accent] || COLOR_MAP.red;
            const clipClass = idx % 2 === 0 ? 'poly-card-a' : 'poly-card-b';
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => go(item.id)}
                className="group relative text-left transition-transform duration-200 hover:-translate-y-2 focus-visible:outline-offset-4 animate-pop-in"
                style={{ animationDelay: `${idx * 55}ms` }}
              >
                <div
                  aria-hidden="true"
                  className={`${clipClass} absolute inset-0 translate-x-2 translate-y-2`}
                  style={{ backgroundColor: colors.shadow }}
                />
                <div
                  className={`${clipClass} relative p-7 min-h-[220px] flex flex-col justify-between border-2`}
                  style={{
                    backgroundColor: colors.bg,
                    color: colors.text,
                    borderColor: 'var(--il-navy)',
                  }}
                >
                  <div className="flex items-start justify-between gap-4">
                    <span
                      className="font-display text-5xl leading-none tabular-nums"
                      style={{ color: colors.numColor }}
                    >
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <div
                      className="w-11 h-11 flex items-center justify-center shrink-0 transition-transform duration-200 group-hover:rotate-6 group-hover:scale-110"
                      style={{
                        backgroundColor: 'rgba(255,255,255,0.16)',
                        clipPath: 'polygon(15% 0%, 100% 0%, 85% 100%, 0% 100%)',
                      }}
                    >
                      <Icon className="w-5 h-5" />
                    </div>
                  </div>

                  <div className="mt-6">
                    <h3 className="font-display text-2xl sm:text-[1.7rem] uppercase tracking-wide">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-xs sm:text-sm opacity-90 leading-relaxed">
                      {item.desc}
                    </p>
                  </div>

                  <div className="mt-5 flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider">
                    <span>Teroka</span>
                    <ArrowRight
                      className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1.5"
                      aria-hidden="true"
                    />
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </GeometricBg>
  );
};
