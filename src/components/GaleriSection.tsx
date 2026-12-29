import React, { useState, useMemo } from 'react';
import { X, ZoomIn, Pencil } from 'lucide-react';
import { GalleryItem, SiteConfig } from '../types';
import {
  getAccentColor,
  getBodyTextColor,
  getHeadingColor,
  getPageBgOverride,
  getSpacingClass,
  getTextAlignClass,
} from '../utils/pageStyleHelpers';
import { GeometricBg } from './GeometricBg';

interface GaleriSectionProps {
  config: SiteConfig;
  isAdmin: boolean;
  onOpenAdmin: () => void;
}

const ACCENT_BORDER = {
  red: 'var(--il-red)',
  blue: 'var(--il-blue)',
  yellow: 'var(--il-yellow)',
  navy: 'var(--il-navy)',
};

export const GaleriSection: React.FC<GaleriSectionProps> = ({
  config,
  isAdmin,
  onOpenAdmin,
}) => {
  const [filter, setFilter] = useState('Semua');
  const [activeItem, setActiveItem] = useState<GalleryItem | null>(null);
  const pageStyle = config.pageStyles.galeri;

  const categories = useMemo(() => {
    const set = new Set<string>(['Semua']);
    config.galleryItems.forEach((g) => set.add(g.category));
    return Array.from(set);
  }, [config.galleryItems]);

  const filtered =
    filter === 'Semua'
      ? config.galleryItems
      : config.galleryItems.filter((g) => g.category === filter);

  return (
    <GeometricBg
      variant="section"
      bgColor={getPageBgOverride(pageStyle)}
      className={getSpacingClass(pageStyle?.spacing)}
    >
      <div className="max-w-[1240px] mx-auto space-y-10">
        {/* Header */}
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className={`animate-slide-up flex flex-col ${getTextAlignClass(pageStyle?.textAlign)}`}>
            <p
              className="text-xs sm:text-sm font-bold uppercase tracking-[0.14em]"
              style={{ color: getAccentColor(pageStyle, 'var(--il-red)') }}
            >
              {config.galleryEyebrow || 'Bahagian 06 · Pameran Visual'}
            </p>
            <h2
              className="mt-2 font-display text-4xl sm:text-6xl uppercase leading-none"
              style={{ color: getHeadingColor(pageStyle) }}
            >
              {config.galleryTitle}
            </h2>
            <p
              className="mt-2 text-sm sm:text-base max-w-2xl"
              style={{ color: getBodyTextColor(pageStyle) }}
            >
              {config.galleryDescription ||
                'Klik mana-mana bingkai geometri untuk membesarkan karya dan membaca keterangan ringkas.'}
            </p>
          </div>
          {isAdmin && (
            <button
              type="button"
              onClick={onOpenAdmin}
              className="poly-btn px-4 py-2.5 text-xs font-bold flex items-center gap-1.5"
              style={{ backgroundColor: 'var(--il-navy)', color: 'var(--il-yellow)' }}
            >
              <Pencil className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Urus Gambar Galeri</span>
            </button>
          )}
        </div>

        {/* Filter bar */}
        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => {
            const active = filter === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setFilter(cat)}
                className="poly-btn px-4 py-2 text-xs font-bold border-2 transition-colors"
                style={{
                  backgroundColor: active ? 'var(--il-blue)' : 'var(--il-white)',
                  color: active ? 'var(--il-white)' : 'var(--il-navy)',
                  borderColor: 'var(--il-navy)',
                }}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Asymmetric Geometric Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveItem(item)}
              className={`group text-left relative flex flex-col overflow-hidden transition-transform duration-200 hover:-translate-y-1.5 ${
                item.span === 'wide' ? 'sm:col-span-2 lg:col-span-2' : ''
              }`}
            >
              {/* Offset geometric frame shadow */}
              <div
                aria-hidden="true"
                className="poly-frame absolute inset-0 translate-x-2 translate-y-2"
                style={{ backgroundColor: ACCENT_BORDER[item.accent] }}
              />
              <div
                className="poly-frame relative flex-1 flex flex-col border-2 overflow-hidden"
                style={{
                  backgroundColor: 'var(--il-white)',
                  borderColor: 'var(--il-navy)',
                }}
              >
                <div
                  className={`relative w-full overflow-hidden flex items-center justify-center p-2 ${
                    item.span === 'wide' ? 'aspect-[16/8]' : 'aspect-[4/3]'
                  }`}
                  style={{ backgroundColor: 'var(--il-cream)' }}
                >
                  <img
                    src={item.imageUrl}
                    alt={item.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-contain transition-transform duration-300 group-hover:scale-105"
                  />
                  <div
                    className="opacity-0 group-hover:opacity-100 transition-opacity duration-200 absolute bottom-3 right-3 px-3 py-1.5 text-xs font-bold flex items-center gap-1"
                    style={{
                      backgroundColor: 'var(--il-navy)',
                      color: 'var(--il-yellow)',
                    }}
                  >
                    <ZoomIn className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Besarkan</span>
                  </div>
                </div>

                <div className="p-4 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-2 text-[11px] font-bold" style={{ color: 'var(--il-red)' }}>
                      <span>{item.category}</span>
                      <span aria-hidden="true">·</span>
                      <span style={{ color: 'var(--il-blue)' }}>0{idx + 1}</span>
                    </div>
                    <h3
                      className="mt-1 font-display text-xl sm:text-2xl uppercase leading-tight"
                      style={{ color: 'var(--il-navy)' }}
                    >
                      {item.title}
                    </h3>
                  </div>
                  <p className="mt-1.5 text-xs line-clamp-2" style={{ color: 'var(--il-text)' }}>
                    {item.description}
                  </p>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {activeItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="gallery-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          style={{ backgroundColor: 'rgba(6, 17, 38, 0.85)' }}
          onClick={() => setActiveItem(null)}
        >
          <div
            className="poly-card-a relative w-full max-w-4xl border-2 p-5 sm:p-8 max-h-[92vh] overflow-y-auto custom-scroll animate-pop-in"
            style={{
              backgroundColor: 'var(--il-cream)',
              borderColor: 'var(--il-navy)',
              boxShadow: '8px 8px 0 var(--il-yellow)',
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setActiveItem(null)}
              aria-label="Tutup paparan gambar"
              className="absolute top-4 right-4 w-10 h-10 flex items-center justify-center border-2"
              style={{
                backgroundColor: 'var(--il-white)',
                borderColor: 'var(--il-navy)',
                color: 'var(--il-navy)',
              }}
            >
              <X className="w-5 h-5" />
            </button>

            <p className="text-xs font-bold uppercase tracking-wider" style={{ color: 'var(--il-red)' }}>
              {activeItem.category} · {activeItem.artist}
            </p>
            <h3
              id="gallery-modal-title"
              className="mt-1 font-display text-3xl uppercase pr-12"
              style={{ color: 'var(--il-navy)' }}
            >
              {activeItem.title}
            </h3>

            <div
              className="mt-4 w-full max-h-[60vh] flex items-center justify-center border-2 p-2 overflow-hidden"
              style={{ backgroundColor: 'var(--il-white)', borderColor: 'var(--il-navy)' }}
            >
              <img
                src={activeItem.imageUrl}
                alt={activeItem.title}
                referrerPolicy="no-referrer"
                className="max-h-[56vh] w-auto object-contain"
              />
            </div>

            <p className="mt-4 text-sm sm:text-base leading-relaxed" style={{ color: 'var(--il-navy)' }}>
              {activeItem.description}
            </p>
          </div>
        </div>
      )}
    </GeometricBg>
  );
};
