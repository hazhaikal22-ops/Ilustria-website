import React, { useState } from 'react';
import { CheckCircle2, XCircle, RotateCcw, ArrowRight, Trophy } from 'lucide-react';
import { PageId, SiteConfig } from '../types';
import {
  getAccentColor,
  getHeadingColor,
  getPageBgOverride,
  getSpacingClass,
  getTextAlignClass,
} from '../utils/pageStyleHelpers';
import { GeometricBg } from './GeometricBg';

interface KuizSectionProps {
  config: SiteConfig;
  onNavigate: (page: PageId) => void;
}

export const KuizSection: React.FC<KuizSectionProps> = ({ config, onNavigate }) => {
  const questions = config.quizQuestions;
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  const current = questions[index];
  const progressPct = Math.round(
    ((finished ? questions.length : index + (selected !== null ? 1 : 0)) /
      Math.max(questions.length, 1)) *
      100
  );

  const choose = (optIdx: number) => {
    if (selected !== null) return;
    setSelected(optIdx);
    if (optIdx === current.correctIndex) {
      setScore((s) => s + 1);
    }
  };

  const next = () => {
    if (index + 1 >= questions.length) {
      setFinished(true);
    } else {
      setIndex((i) => i + 1);
      setSelected(null);
    }
  };

  const restart = () => {
    setIndex(0);
    setSelected(null);
    setScore(0);
    setFinished(false);
  };

  const percentage = Math.round((score / Math.max(questions.length, 1)) * 100);
  const isPass = percentage >= 70;

  const pageStyle = config.pageStyles.kuiz;
  const heading = config.pageHeadings.kuiz;

  return (
    <GeometricBg
      variant="section"
      bgColor={getPageBgOverride(pageStyle)}
      className={getSpacingClass(pageStyle?.spacing)}
    >
      <div className="max-w-[980px] mx-auto space-y-8">
        {/* Heading */}
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className={`animate-slide-up flex flex-col ${getTextAlignClass(pageStyle?.textAlign)}`}>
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
          </div>

          <div className="flex items-center gap-3">
            <img
              src={
                finished
                  ? isPass
                    ? config.images.mascotFront
                    : config.images.mascotBust
                  : selected !== null && selected !== current.correctIndex
                  ? config.images.mascotAlert
                  : config.images.mascotBust
              }
              alt="Penjaga Geometri panduan kuiz"
              referrerPolicy="no-referrer"
              className="w-20 sm:w-24 h-20 sm:h-24 object-contain animate-float-hero"
            />
          </div>
        </div>

        {/* Progress Bar */}
        <div className="space-y-2">
          <div
            className="flex items-center justify-between text-xs font-bold uppercase tracking-wider"
            style={{ color: 'var(--il-navy)' }}
          >
            <span>
              {finished
                ? 'Kuiz Selesai!'
                : `Soalan ${index + 1} daripada ${questions.length}`}
            </span>
            <span className="tabular-nums">
              Skor Semasa: {score}/{questions.length} ({progressPct}%)
            </span>
          </div>
          <div
            className="w-full h-3.5 border-2 overflow-hidden"
            style={{ backgroundColor: 'var(--il-white)', borderColor: 'var(--il-navy)' }}
          >
            <div
              className="h-full transition-all duration-300"
              style={{
                width: `${progressPct}%`,
                background: 'linear-gradient(90deg, var(--il-blue), var(--il-yellow), var(--il-red))',
              }}
            />
          </div>
        </div>

        {/* Quiz Card or Summary Screen */}
        {finished ? (
          <div
            className="poly-card-a p-8 sm:p-10 border-2 text-center space-y-6 animate-pop-in"
            style={{
              backgroundColor: 'var(--il-white)',
              borderColor: 'var(--il-navy)',
              boxShadow: '8px 8px 0 var(--il-navy)',
            }}
          >
            <div
              className="w-16 h-16 mx-auto flex items-center justify-center"
              style={{
                backgroundColor: isPass ? 'var(--il-yellow)' : 'var(--il-blue)',
                color: isPass ? 'var(--il-navy)' : 'var(--il-white)',
                clipPath: 'polygon(14% 0, 100% 0, 86% 100%, 0 100%)',
              }}
            >
              <Trophy className="w-8 h-8" aria-hidden="true" />
            </div>

            <div>
              <p className="text-xs font-bold uppercase tracking-wider" style={{ color: 'var(--il-red)' }}>
                Keputusan Akhir
              </p>
              <h3
                className="mt-1 font-display text-5xl sm:text-6xl tabular-nums"
                style={{ color: 'var(--il-navy)' }}
              >
                {score} / {questions.length}
              </h3>
              <p className="mt-2 font-bold text-lg" style={{ color: isPass ? '#15803d' : 'var(--il-red)' }}>
                {percentage}% —{' '}
                {percentage === 100
                  ? 'Cemerlang! Kamu benar-benar pakar ilustrasi.'
                  : isPass
                  ? 'Syabas! Kefahaman kamu sangat baik.'
                  : 'Cuba lagi! Ulang kaji nota Pembelajaran dan Tutorial untuk skor lebih tinggi.'}
              </p>
            </div>

            <div className="flex flex-wrap justify-center gap-4 pt-2">
              <button
                type="button"
                onClick={restart}
                className="poly-btn px-7 py-3.5 font-display text-xl uppercase flex items-center gap-2"
                style={{
                  backgroundColor: 'var(--il-red)',
                  color: 'var(--il-white)',
                  boxShadow: '4px 4px 0 var(--il-navy)',
                }}
              >
                <RotateCcw className="w-5 h-5" aria-hidden="true" />
                <span>Ulang Kuiz</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  onNavigate('galeri');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="poly-btn px-7 py-3.5 text-sm font-bold flex items-center gap-2 border-2"
                style={{
                  backgroundColor: 'var(--il-yellow)',
                  color: 'var(--il-navy)',
                  borderColor: 'var(--il-navy)',
                }}
              >
                <span>Lihat Galeri Karya</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        ) : (
          current && (
            <div
              key={current.id}
              className="p-6 sm:p-8 border-2 space-y-6 animate-pop-in"
              style={{
                backgroundColor: 'var(--il-white)',
                borderColor: 'var(--il-navy)',
                boxShadow: '8px 8px 0 var(--il-navy)',
              }}
            >
              <div className="flex items-start gap-4">
                <span
                  className="font-display text-3xl px-3.5 py-1 shrink-0 tabular-nums"
                  style={{
                    backgroundColor: 'var(--il-navy)',
                    color: 'var(--il-yellow)',
                    clipPath: 'polygon(8px 0, 100% 0, calc(100% - 8px) 100%, 0 100%)',
                  }}
                >
                  S{index + 1}
                </span>
                <h3
                  className="text-lg sm:text-xl font-bold leading-snug pt-0.5"
                  style={{ color: 'var(--il-navy)' }}
                >
                  {current.question}
                </h3>
              </div>

              <div className="grid grid-cols-1 gap-3">
                {current.options.map((opt, optIdx) => {
                  const answered = selected !== null;
                  const isRight = optIdx === current.correctIndex;
                  const isPicked = selected === optIdx;
                  return (
                    <button
                      key={optIdx}
                      type="button"
                      disabled={answered}
                      onClick={() => choose(optIdx)}
                      className="text-left p-4 border-2 text-sm sm:text-base font-semibold flex items-center justify-between gap-3 transition-transform duration-150 hover:-translate-y-0.5 disabled:hover:translate-y-0"
                      style={{
                        backgroundColor:
                          answered && isRight
                            ? '#dcfce7'
                            : answered && isPicked && !isRight
                            ? '#fee2e2'
                            : 'var(--il-cream)',
                        borderColor:
                          answered && isRight
                            ? '#15803d'
                            : answered && isPicked && !isRight
                            ? '#b91c1c'
                            : 'var(--il-navy)',
                        color: 'var(--il-navy)',
                      }}
                    >
                      <span className="flex items-start gap-3">
                        <span className="font-display text-lg shrink-0">
                          {String.fromCharCode(65 + optIdx)}.
                        </span>
                        <span>{opt}</span>
                      </span>
                      {answered && isRight && (
                        <CheckCircle2 className="w-5 h-5 shrink-0 text-green-700" />
                      )}
                      {answered && isPicked && !isRight && (
                        <XCircle className="w-5 h-5 shrink-0 text-red-700" />
                      )}
                    </button>
                  );
                })}
              </div>

              {selected !== null && (
                <div className="space-y-4">
                  <div
                    className="p-4 border-2 text-sm leading-relaxed"
                    style={{
                      backgroundColor:
                        selected === current.correctIndex ? '#dcfce7' : '#fee2e2',
                      borderColor:
                        selected === current.correctIndex ? '#15803d' : '#b91c1c',
                      color: '#14223A',
                    }}
                  >
                    <p className="font-bold">
                      {selected === current.correctIndex ? 'Jawapan Tepat!' : 'Kurang Tepat.'}
                    </p>
                    <p className="mt-1">{current.explanation}</p>
                  </div>

                  <div className="flex justify-end">
                    <button
                      type="button"
                      onClick={next}
                      className="poly-btn px-7 py-3 font-display text-xl uppercase flex items-center gap-2"
                      style={{
                        backgroundColor: 'var(--il-red)',
                        color: 'var(--il-white)',
                        boxShadow: '4px 4px 0 var(--il-navy)',
                      }}
                    >
                      <span>
                        {index + 1 >= questions.length ? 'Lihat Keputusan' : 'Soalan Seterusnya'}
                      </span>
                      <ArrowRight className="w-5 h-5" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              )}
            </div>
          )
        )}
      </div>
    </GeometricBg>
  );
};
