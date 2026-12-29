import React, { useState } from 'react';
import { X, ArrowRight } from 'lucide-react';
import { IllustrationTypeItem, PageId, SiteConfig } from '../types';
import {
  getAccentColor,
  getBodyTextColor,
  getHeadingColor,
  getPageBgOverride,
  getSpacingClass,
  getTextAlignClass,
  orderSections,
} from '../utils/pageStyleHelpers';
import { GeometricBg } from './GeometricBg';

interface KenaliSectionProps {
  config: SiteConfig;
  onNavigate: (page: PageId) => void;
}

const ACCENT_MAP = {
  red: { bg: 'var(--il-red)', text: 'var(--il-white)' },
  blue: { bg: 'var(--il-blue)', text: 'var(--il-white)' },
  yellow: { bg: 'var(--il-yellow)', text: 'var(--il-navy)' },
  navy: { bg: 'var(--il-navy)', text: 'var(--il-white)' },
};

export const KenaliSection: React.FC<KenaliSectionProps> = ({ config, onNavigate }) => {
  const [selectedType, setSelectedType] = useState<IllustrationTypeItem | null>(null);
  const pageStyle = config.pageStyles.kenali;
  const heading = config.pageHeadings.kenali;
  const mediaPos = pageStyle?.mediaPosition || 'right';
  const orderedIds = orderSections(['definisi', 'fungsi', 'ciri', 'jenis'], pageStyle?.sectionOrder);

  const sectionMap: Record<string, React.ReactNode> = {
    definisi: (
      <section
        key="definisi"
        className={`gap-8 items-center ${
          mediaPos === 'top'
            ? 'flex flex-col-reverse text-center'
            : 'grid grid-cols-1 lg:grid-cols-12'
        }`}
      >
        <div
          className={`${
            mediaPos === 'top'
              ? 'w-full'
              : `lg:col-span-8 ${mediaPos === 'left' ? 'lg:order-2' : 'lg:order-1'}`
          } animate-slide-up flex flex-col ${getTextAlignClass(pageStyle?.textAlign)}`}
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
            <span style={{ color: pageStyle?.accentColor || 'var(--il-red)' }}>
              {heading.titleHighlight}
            </span>
          </h2>

          <div className="mt-6 relative w-full text-left">
            <div
              aria-hidden="true"
              className="poly-card-a absolute inset-0 translate-x-2 translate-y-2"
              style={{ backgroundColor: 'var(--il-navy)' }}
            />
            <div
              className="poly-card-a relative p-6 sm:p-8 border-2"
              style={{
                backgroundColor: 'var(--il-white)',
                borderColor: 'var(--il-navy)',
              }}
            >
              <h3
                className="font-display text-2xl sm:text-3xl uppercase"
                style={{ color: getHeadingColor(pageStyle) }}
              >
                A. {config.kenali.definitionTitle}
              </h3>
              <p
                className="mt-3 text-sm sm:text-base leading-relaxed"
                style={{ color: getBodyTextColor(pageStyle) }}
              >
                {config.kenali.definitionText}
              </p>
            </div>
          </div>
        </div>

        <div
          className={`${
            mediaPos === 'top'
              ? 'flex flex-col items-center'
              : `lg:col-span-4 flex flex-col items-center ${
                  mediaPos === 'left' ? 'lg:order-1' : 'lg:order-2'
                }`
          }`}
        >
          <img
            src={config.images.mascotFront}
            alt="Penjaga Geometri memperkenalkan dunia ilustrasi"
            referrerPolicy="no-referrer"
            className="w-44 sm:w-56 h-auto object-contain animate-float-hero drop-shadow-[0_12px_18px_rgba(7,23,47,0.28)]"
          />
          <p
            className="mt-2 text-xs font-bold text-center max-w-[230px]"
            style={{ color: getHeadingColor(pageStyle) }}
          >
            Klik contoh jenis ilustrasi di bawah untuk membaca penerangan ringkas.
          </p>
        </div>
      </section>
    ),
    fungsi: (
      <section key="fungsi">
        <div className="mb-6">
          <h3
            className="font-display text-3xl sm:text-4xl uppercase"
            style={{ color: getHeadingColor(pageStyle) }}
          >
            B. Fungsi Ilustrasi
          </h3>
          <p className="text-sm mt-1" style={{ color: getBodyTextColor(pageStyle) }}>
            Empat peranan utama ilustrasi dalam menyampaikan mesej kepada khalayak.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {config.kenali.functions.map((fn, idx) => {
            const color = ACCENT_MAP[fn.accent];
            return (
              <div
                key={fn.id}
                className="poly-card-b p-6 border-2 flex flex-col justify-between transition-transform duration-150 hover:-translate-y-1"
                style={{
                  backgroundColor: color.bg,
                  color: color.text,
                  borderColor: 'var(--il-navy)',
                  boxShadow: '5px 5px 0 var(--il-navy)',
                }}
              >
                <div>
                  <span className="font-display text-3xl opacity-80 tabular-nums">
                    0{idx + 1}
                  </span>
                  <h4 className="mt-2 font-display text-xl uppercase leading-tight">
                    {fn.title}
                  </h4>
                  <p className="mt-2.5 text-xs sm:text-sm leading-relaxed opacity-95">
                    {fn.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    ),
    ciri: (
      <section key="ciri">
        <div className="mb-6">
          <h3
            className="font-display text-3xl sm:text-4xl uppercase"
            style={{ color: getHeadingColor(pageStyle) }}
          >
            C. Ciri-ciri Ilustrasi Berkesan
          </h3>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          {config.kenali.characteristics.map((ch, idx) => {
            const color = ACCENT_MAP[ch.accent];
            return (
              <div
                key={ch.id}
                className="p-5 sm:p-6 border-2 flex items-start gap-4"
                style={{
                  backgroundColor: 'var(--il-white)',
                  borderColor: 'var(--il-navy)',
                  boxShadow: '4px 4px 0 var(--il-navy)',
                }}
              >
                <div
                  className="w-11 h-11 shrink-0 flex items-center justify-center font-display text-xl tabular-nums"
                  style={{
                    backgroundColor: color.bg,
                    color: color.text,
                    clipPath: 'polygon(12% 0, 100% 0, 88% 100%, 0 100%)',
                  }}
                >
                  {idx + 1}
                </div>
                <div>
                  <h4
                    className="font-bold text-base sm:text-lg"
                    style={{ color: getHeadingColor(pageStyle) }}
                  >
                    {ch.title}
                  </h4>
                  <p
                    className="mt-1 text-xs sm:text-sm leading-relaxed"
                    style={{ color: getBodyTextColor(pageStyle) }}
                  >
                    {ch.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    ),
    jenis: (
      <section key="jenis">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-6">
          <div>
            <h3
              className="font-display text-3xl sm:text-4xl uppercase"
              style={{ color: getHeadingColor(pageStyle) }}
            >
              D & E. Jenis dan Contoh Ilustrasi
            </h3>
            <p className="text-sm mt-1" style={{ color: getBodyTextColor(pageStyle) }}>
              Klik mana-mana kad di bawah untuk melihat huraian contoh visual.
            </p>
          </div>
          <button
            type="button"
            onClick={() => {
              onNavigate('pembelajaran');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="poly-btn px-5 py-2.5 text-xs sm:text-sm font-bold flex items-center gap-1.5"
            style={{
              backgroundColor: 'var(--il-navy)',
              color: 'var(--il-yellow)',
            }}
          >
            <span>Seterusnya: Pembelajaran</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {config.kenali.types.map((item) => {
            const color = ACCENT_MAP[item.accent];
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setSelectedType(item)}
                className="group text-left flex flex-col h-full border-2 overflow-hidden transition-transform duration-150 hover:-translate-y-1.5"
                style={{
                  backgroundColor: 'var(--il-white)',
                  borderColor: 'var(--il-navy)',
                  boxShadow: '5px 5px 0 var(--il-navy)',
                }}
              >
                <div
                  className="relative aspect-[4/3] w-full overflow-hidden flex items-center justify-center p-2"
                  style={{ backgroundColor: 'var(--il-cream)' }}
                >
                  <img
                    src={item.imageUrl}
                    alt={item.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-contain transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
                <div className="p-4 flex-1 flex flex-col justify-between">
                  <div>
                    <span
                      className="text-[11px] font-bold uppercase tracking-wider"
                      style={{ color: color.bg === 'var(--il-yellow)' ? 'var(--il-red)' : color.bg }}
                    >
                      {item.category}
                    </span>
                    <h4
                      className="mt-1 font-display text-xl uppercase leading-tight"
                      style={{ color: getHeadingColor(pageStyle) }}
                    >
                      {item.title}
                    </h4>
                    <p
                      className="mt-1.5 text-xs leading-relaxed"
                      style={{ color: getBodyTextColor(pageStyle) }}
                    >
                      {item.summary}
                    </p>
                  </div>
                  <div
                    className="mt-4 pt-2 border-t text-xs font-bold flex items-center gap-1"
                    style={{ borderColor: 'rgba(7,23,47,0.12)', color: 'var(--il-blue)' }}
                  >
                    <span>Lihat Penerangan</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </section>
    ),
  };

  return (
    <GeometricBg
      variant="section"
      bgColor={getPageBgOverride(pageStyle)}
      className={getSpacingClass(pageStyle?.spacing)}
    >
      <div className="max-w-[1200px] mx-auto space-y-16">
        {orderedIds.map((id) => sectionMap[id])}
      </div>

      {/* Modal penerangan contoh ilustrasi */}
      {selectedType && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="type-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          style={{ backgroundColor: 'rgba(6, 17, 38, 0.78)' }}
          onClick={() => setSelectedType(null)}
        >
          <div
            className="poly-card-a relative w-full max-w-2xl border-2 p-6 sm:p-8 animate-pop-in"
            style={{
              backgroundColor: 'var(--il-cream)',
              borderColor: 'var(--il-navy)',
              boxShadow: '8px 8px 0 var(--il-yellow)',
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedType(null)}
              aria-label="Tutup paparan"
              className="absolute top-4 right-4 w-9 h-9 flex items-center justify-center border-2"
              style={{
                backgroundColor: 'var(--il-white)',
                borderColor: 'var(--il-navy)',
                color: 'var(--il-navy)',
              }}
            >
              <X className="w-4 h-4" />
            </button>

            <span
              className="text-xs font-bold uppercase tracking-wider"
              style={{ color: 'var(--il-red)' }}
            >
              {selectedType.category}
            </span>
            <h3
              id="type-modal-title"
              className="mt-1 font-display text-3xl uppercase pr-10"
              style={{ color: 'var(--il-navy)' }}
            >
              {selectedType.title}
            </h3>

            <div
              className="mt-4 w-full aspect-[16/10] flex items-center justify-center border-2 overflow-hidden p-2"
              style={{
                backgroundColor: 'var(--il-white)',
                borderColor: 'var(--il-navy)',
              }}
            >
              <img
                src={selectedType.imageUrl}
                alt={selectedType.title}
                referrerPolicy="no-referrer"
                className="w-full h-full object-contain"
              />
            </div>

            <p className="mt-4 text-sm font-medium leading-relaxed" style={{ color: 'var(--il-text)' }}>
              {selectedType.summary}
            </p>
            <p
              className="mt-3 text-sm leading-relaxed p-3.5 border-2"
              style={{
                backgroundColor: 'var(--il-white)',
                borderColor: 'var(--il-navy)',
                color: 'var(--il-navy)',
              }}
            >
              {selectedType.exampleNote}
            </p>
          </div>
        </div>
      )}
    </GeometricBg>
  );
};
