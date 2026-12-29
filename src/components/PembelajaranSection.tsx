import React, { useState } from 'react';
import { ChevronDown, ChevronUp, ArrowRight } from 'lucide-react';
import { PageId, SiteConfig } from '../types';
import {
  getAccentColor,
  getBodyTextColor,
  getHeadingColor,
  getPageBgOverride,
  getSpacingClass,
  getTextAlignClass,
} from '../utils/pageStyleHelpers';
import { GeometricBg } from './GeometricBg';

interface PembelajaranSectionProps {
  config: SiteConfig;
  onNavigate: (page: PageId) => void;
}

const ACCENT_MAP = {
  red: { bg: 'var(--il-red)', text: 'var(--il-white)' },
  blue: { bg: 'var(--il-blue)', text: 'var(--il-white)' },
  yellow: { bg: 'var(--il-yellow)', text: 'var(--il-navy)' },
  navy: { bg: 'var(--il-navy)', text: 'var(--il-white)' },
};

export const PembelajaranSection: React.FC<PembelajaranSectionProps> = ({
  config,
  onNavigate,
}) => {
  const [expandedId, setExpandedId] = useState<string>(config.learningTopics[0]?.id ?? '');
  const pageStyle = config.pageStyles.pembelajaran;
  const heading = config.pageHeadings.pembelajaran;
  const mediaPos = pageStyle?.mediaPosition || 'right';

  return (
    <GeometricBg
      variant="section"
      bgColor={getPageBgOverride(pageStyle)}
      className={getSpacingClass(pageStyle?.spacing)}
    >
      <div className="max-w-[1200px] mx-auto space-y-12">
        {/* Header */}
        <div
          className={`flex gap-6 ${
            mediaPos === 'top'
              ? 'flex-col-reverse items-center text-center'
              : mediaPos === 'left'
              ? 'flex-col-reverse sm:flex-row-reverse items-end justify-between'
              : 'flex-wrap items-end justify-between'
          }`}
        >
          <div className={`animate-slide-up flex flex-col ${getTextAlignClass(pageStyle?.textAlign)}`}>
            <p
              className="text-xs sm:text-sm font-bold uppercase tracking-[0.14em]"
              style={{ color: getAccentColor(pageStyle, 'var(--il-blue)') }}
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
            <p
              className="mt-2 text-sm sm:text-base max-w-2xl"
              style={{ color: getBodyTextColor(pageStyle) }}
            >
              {heading.description}
            </p>
          </div>
          <img
            src={config.images.mascotAlert}
            alt="Penjaga Geometri bersedia mengajar"
            referrerPolicy="no-referrer"
            className="w-24 sm:w-28 h-auto object-contain animate-float-hero"
          />
        </div>

        {/* Interactive Comic Learning Panels */}
        <section className="space-y-5">
          {config.learningTopics.map((topic) => {
            const isOpen = expandedId === topic.id;
            const accent = ACCENT_MAP[topic.accent];
            return (
              <article
                key={topic.id}
                className="border-2 overflow-hidden transition-shadow"
                style={{
                  backgroundColor: 'var(--il-white)',
                  borderColor: 'var(--il-navy)',
                  boxShadow: isOpen ? '7px 7px 0 var(--il-navy)' : '4px 4px 0 var(--il-navy)',
                }}
              >
                <button
                  type="button"
                  onClick={() => setExpandedId(isOpen ? '' : topic.id)}
                  aria-expanded={isOpen}
                  className="w-full text-left p-5 sm:p-6 flex items-center justify-between gap-4 transition-colors"
                  style={{
                    backgroundColor: isOpen ? accent.bg : 'var(--il-white)',
                    color: isOpen ? accent.text : 'var(--il-navy)',
                  }}
                >
                  <div className="flex items-center gap-4 min-w-0">
                    <span
                      className="font-display text-3xl sm:text-4xl leading-none tabular-nums shrink-0 px-3 py-1"
                      style={{
                        backgroundColor: isOpen ? 'rgba(0,0,0,0.16)' : accent.bg,
                        color: isOpen ? accent.text : accent.text,
                        clipPath: 'polygon(8px 0, 100% 0, calc(100% - 8px) 100%, 0 100%)',
                      }}
                    >
                      {topic.number}
                    </span>
                    <div className="min-w-0">
                      <h3 className="font-display text-xl sm:text-2xl uppercase tracking-wide">
                        {topic.title}
                      </h3>
                      <p className="text-xs sm:text-sm opacity-90 mt-0.5 line-clamp-2">
                        {topic.summary}
                      </p>
                    </div>
                  </div>
                  <div className="shrink-0">
                    {isOpen ? <ChevronUp className="w-6 h-6" /> : <ChevronDown className="w-6 h-6" />}
                  </div>
                </button>

                {isOpen && (
                  <div className="p-6 sm:p-7 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center animate-pop-in">
                    <div className="lg:col-span-8 space-y-4">
                      <p className="text-sm sm:text-base leading-relaxed" style={{ color: 'var(--il-text)' }}>
                        {topic.detail}
                      </p>
                      <div className="space-y-2.5 pt-2">
                        <p className="text-xs font-bold uppercase tracking-wider" style={{ color: 'var(--il-red)' }}>
                          Isi Penting
                        </p>
                        <ul className="space-y-2">
                          {topic.keyPoints.map((pt, i) => (
                            <li
                              key={i}
                              className="flex items-start gap-2.5 text-sm font-medium p-3 border"
                              style={{
                                backgroundColor: 'var(--il-cream)',
                                borderColor: 'rgba(7,23,47,0.16)',
                                color: 'var(--il-navy)',
                              }}
                            >
                              <span
                                className="inline-block w-2.5 h-2.5 mt-1.5 shrink-0"
                                aria-hidden="true"
                                style={{
                                  backgroundColor: 'var(--il-blue)',
                                  clipPath: 'polygon(50% 0%, 100% 100%, 0% 100%)',
                                }}
                              />
                              <span>{pt}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    {topic.imageUrl && (
                      <div className="lg:col-span-4">
                        <div
                          className="poly-frame border-2 p-3 flex items-center justify-center aspect-[4/3] overflow-hidden"
                          style={{
                            backgroundColor: 'var(--il-cream)',
                            borderColor: 'var(--il-navy)',
                          }}
                        >
                          <img
                            src={topic.imageUrl}
                            alt={topic.title}
                            referrerPolicy="no-referrer"
                            className="w-full h-full object-contain"
                          />
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </article>
            );
          })}
        </section>

        {/* Next CTA */}
        <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
          <p className="text-sm font-semibold" style={{ color: 'var(--il-navy)' }}>
            Sedia menggunakan Kit AR Ilustrasi di dalam kelas?
          </p>
          <button
            type="button"
            onClick={() => {
              onNavigate('tutorial');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="poly-btn px-7 py-3.5 font-display text-xl uppercase flex items-center gap-2 transition-transform hover:-translate-y-0.5"
            style={{
              backgroundColor: 'var(--il-red)',
              color: 'var(--il-white)',
              boxShadow: '4px 4px 0 var(--il-navy)',
            }}
          >
            <span>Buka Tutorial Kit AR</span>
            <ArrowRight className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </GeometricBg>
  );
};
