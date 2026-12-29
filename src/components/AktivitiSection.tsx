import React, { useState, useMemo } from 'react';
import {
  CheckCircle2,
  XCircle,
  RotateCcw,
  Shuffle,
  Lightbulb,
  ArrowRight,
} from 'lucide-react';
import { PageId, SiteConfig } from '../types';
import { GeometricBg } from './GeometricBg';

interface AktivitiSectionProps {
  config: SiteConfig;
  onNavigate: (page: PageId) => void;
}

type ActivityTab = 'mcq' | 'tf' | 'match' | 'reveal' | 'challenge';

export const AktivitiSection: React.FC<AktivitiSectionProps> = ({ config, onNavigate }) => {
  const [tab, setTab] = useState<ActivityTab>('mcq');

  // A. MCQ state
  const [mcqAnswers, setMcqAnswers] = useState<Record<string, number>>({});
  const mcqScore = config.activities.mcq.reduce(
    (sum, item) => sum + (mcqAnswers[item.id] === item.correctIndex ? 1 : 0),
    0
  );

  // B. True/False state
  const [tfAnswers, setTfAnswers] = useState<Record<string, boolean>>({});
  const tfScore = config.activities.trueFalse.reduce(
    (sum, item) => sum + (tfAnswers[item.id] === item.answer ? 1 : 0),
    0
  );

  // C. Match state (click term -> click description)
  const [selectedTermId, setSelectedTermId] = useState<string | null>(null);
  const [matchedIds, setMatchedIds] = useState<Record<string, boolean>>({});
  const [matchError, setMatchError] = useState<string>('');
  const shuffledDescriptions = useMemo(() => {
    const arr = [...config.activities.matchPairs];
    // Deterministic shuffle so order doesn't jump on re-render
    return arr.sort((a, b) => a.description.localeCompare(b.description));
  }, [config.activities.matchPairs]);
  const matchScore = Object.values(matchedIds).filter(Boolean).length;

  // D. Reveal cards state
  const [revealed, setRevealed] = useState<Record<string, boolean>>({});

  // E. Creative challenge state
  const [promptIdx, setPromptIdx] = useState(0);
  const [challengeNotes, setChallengeNotes] = useState('');
  const [checks, setChecks] = useState<Record<number, boolean>>({});

  const activePrompt =
    config.activities.creativePrompts[promptIdx] || config.activities.creativePrompts[0];

  const handleMatchDesc = (descId: string) => {
    if (!selectedTermId || matchedIds[descId]) return;
    if (selectedTermId === descId) {
      setMatchedIds((prev) => ({ ...prev, [descId]: true }));
      setSelectedTermId(null);
      setMatchError('');
    } else {
      setMatchError('Belum tepat — cuba padankan semula istilah tersebut dengan huraian yang betul.');
    }
  };

  const TABS: { id: ActivityTab; label: string }[] = [
    { id: 'mcq', label: 'A. Pilihan Berganda' },
    { id: 'tf', label: 'B. Betul / Salah' },
    { id: 'match', label: 'C. Padanan Konsep' },
    { id: 'reveal', label: 'D. Kad Dedah' },
    { id: 'challenge', label: 'E. Cabaran Kreatif' },
  ];

  const CHECKLIST = [
    'Saya telah menentukan idea utama dan mesej visual.',
    'Saya telah melakar bentuk asas geometri sebelum perincian.',
    'Saya memilih palet warna berkontras (gelap, cerah, dan tumpuan).',
    'Karya saya mudah difahami oleh rakan Tingkatan 4.',
  ];

  return (
    <GeometricBg variant="section" className="py-14 sm:py-20 px-5 sm:px-8">
      <div className="max-w-[1200px] mx-auto space-y-8">
        {/* Header */}
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="animate-slide-up">
            <p
              className="text-xs sm:text-sm font-bold uppercase tracking-[0.14em]"
              style={{ color: 'var(--il-red)' }}
            >
              Bahagian 04 · Latihan Praktikal
            </p>
            <h2
              className="mt-2 font-display text-4xl sm:text-6xl uppercase leading-none"
              style={{ color: 'var(--il-navy)' }}
            >
              AKTIVITI <span style={{ color: 'var(--il-blue)' }}>INTERAKTIF</span>
            </h2>
            <p className="mt-2 text-sm sm:text-base max-w-2xl" style={{ color: 'var(--il-text)' }}>
              Pilih tab aktiviti di bawah untuk menguji pemahaman, memadankan istilah, membuka kad tip dan menyahut cabaran lakaran kreatif.
            </p>
          </div>
          <div
            className="poly-btn px-5 py-3 text-center border-2"
            style={{
              backgroundColor: 'var(--il-navy)',
              color: 'var(--il-yellow)',
              borderColor: 'var(--il-navy)',
            }}
          >
            <span className="block text-[11px] font-bold uppercase text-white/75">Jumlah Skor Latihan</span>
            <span className="font-display text-3xl tabular-nums">
              {mcqScore + tfScore + matchScore} /{' '}
              {config.activities.mcq.length +
                config.activities.trueFalse.length +
                config.activities.matchPairs.length}
            </span>
          </div>
        </div>

        {/* Activity Selector Tabs */}
        <div className="flex flex-wrap gap-2" role="tablist" aria-label="Senarai aktiviti">
          {TABS.map((t) => {
            const active = tab === t.id;
            return (
              <button
                key={t.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setTab(t.id)}
                className="poly-btn px-4 py-2.5 text-xs sm:text-sm font-bold border-2 whitespace-nowrap transition-transform hover:-translate-y-0.5"
                style={{
                  backgroundColor: active ? 'var(--il-red)' : 'var(--il-white)',
                  color: active ? 'var(--il-white)' : 'var(--il-navy)',
                  borderColor: 'var(--il-navy)',
                  boxShadow: active ? '3px 3px 0 var(--il-navy)' : 'none',
                }}
              >
                {t.label}
              </button>
            );
          })}
        </div>

        {/* Tab A: Multiple Choice */}
        {tab === 'mcq' && (
          <div className="space-y-5 animate-pop-in">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <p className="text-sm font-semibold" style={{ color: 'var(--il-navy)' }}>
                Pilih satu jawapan paling tepat bagi setiap soalan di bawah.
              </p>
              <button
                type="button"
                onClick={() => setMcqAnswers({})}
                className="text-xs font-bold flex items-center gap-1 underline"
                style={{ color: 'var(--il-navy)' }}
              >
                <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                Set Semula
              </button>
            </div>

            {config.activities.mcq.map((item, idx) => {
              const picked = mcqAnswers[item.id];
              const answered = picked !== undefined;
              const isCorrect = picked === item.correctIndex;
              return (
                <div
                  key={item.id}
                  className="p-6 border-2"
                  style={{
                    backgroundColor: 'var(--il-white)',
                    borderColor: 'var(--il-navy)',
                    boxShadow: '5px 5px 0 var(--il-navy)',
                  }}
                >
                  <p className="text-xs font-bold uppercase" style={{ color: 'var(--il-red)' }}>
                    Soalan {idx + 1}
                  </p>
                  <h3 className="mt-1 text-base sm:text-lg font-bold" style={{ color: 'var(--il-navy)' }}>
                    {item.question}
                  </h3>
                  <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-3">
                    {item.options.map((opt, optIdx) => {
                      const selected = picked === optIdx;
                      const showRight = answered && optIdx === item.correctIndex;
                      const showWrong = answered && selected && !isCorrect;
                      return (
                        <button
                          key={optIdx}
                          type="button"
                          onClick={() =>
                            setMcqAnswers((prev) => ({ ...prev, [item.id]: optIdx }))
                          }
                          className="text-left p-3.5 text-sm font-medium border-2 transition-colors flex items-start gap-2.5"
                          style={{
                            borderColor: showRight
                              ? '#0f766e'
                              : showWrong
                              ? 'var(--il-red)'
                              : selected
                              ? 'var(--il-blue)'
                              : 'rgba(7,23,47,0.2)',
                            backgroundColor: showRight
                              ? '#dcfce7'
                              : showWrong
                              ? '#fee2e2'
                              : 'var(--il-cream)',
                            color: 'var(--il-navy)',
                          }}
                        >
                          <span className="font-display text-base shrink-0">
                            {String.fromCharCode(65 + optIdx)}.
                          </span>
                          <span>{opt}</span>
                        </button>
                      );
                    })}
                  </div>
                  {answered && (
                    <div
                      className="mt-4 p-3.5 text-xs sm:text-sm font-semibold flex items-start gap-2 border"
                      style={{
                        backgroundColor: isCorrect ? '#dcfce7' : '#fee2e2',
                        borderColor: isCorrect ? '#15803d' : '#b91c1c',
                        color: '#14223A',
                      }}
                    >
                      {isCorrect ? (
                        <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5 text-green-700" />
                      ) : (
                        <XCircle className="w-4 h-4 shrink-0 mt-0.5 text-red-700" />
                      )}
                      <span>
                        {isCorrect ? item.feedback : 'Belum tepat — semak jawapan bertanda hijau untuk memahami konsep sebenar.'}
                      </span>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}

        {/* Tab B: True / False */}
        {tab === 'tf' && (
          <div className="space-y-4 animate-pop-in">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <p className="text-sm font-semibold" style={{ color: 'var(--il-navy)' }}>
                Tentukan sama ada setiap pernyataan berikut adalah BETUL atau SALAH.
              </p>
              <button
                type="button"
                onClick={() => setTfAnswers({})}
                className="text-xs font-bold flex items-center gap-1 underline"
                style={{ color: 'var(--il-navy)' }}
              >
                <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                Set Semula
              </button>
            </div>

            {config.activities.trueFalse.map((item, idx) => {
              const picked = tfAnswers[item.id];
              const answered = picked !== undefined;
              const isCorrect = picked === item.answer;
              return (
                <div
                  key={item.id}
                  className="p-5 sm:p-6 border-2 flex flex-col gap-4"
                  style={{
                    backgroundColor: 'var(--il-white)',
                    borderColor: 'var(--il-navy)',
                    boxShadow: '4px 4px 0 var(--il-navy)',
                  }}
                >
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div>
                      <span className="text-xs font-bold uppercase" style={{ color: 'var(--il-blue)' }}>
                        Pernyataan {idx + 1}
                      </span>
                      <p className="mt-1 text-sm sm:text-base font-bold" style={{ color: 'var(--il-navy)' }}>
                        {item.statement}
                      </p>
                    </div>
                    <div className="flex gap-2 shrink-0">
                      {[true, false].map((val) => (
                        <button
                          key={String(val)}
                          type="button"
                          onClick={() =>
                            setTfAnswers((prev) => ({ ...prev, [item.id]: val }))
                          }
                          className="poly-btn px-5 py-2.5 text-xs sm:text-sm font-bold border-2"
                          style={{
                            backgroundColor:
                              picked === val
                                ? val
                                  ? 'var(--il-blue)'
                                  : 'var(--il-red)'
                                : 'var(--il-cream)',
                            color: picked === val ? 'var(--il-white)' : 'var(--il-navy)',
                            borderColor: 'var(--il-navy)',
                          }}
                        >
                          {val ? 'BETUL' : 'SALAH'}
                        </button>
                      ))}
                    </div>
                  </div>

                  {answered && (
                    <div
                      className="p-3 text-xs sm:text-sm font-medium border flex items-start gap-2"
                      style={{
                        backgroundColor: isCorrect ? '#dcfce7' : '#fee2e2',
                        borderColor: isCorrect ? '#15803d' : '#b91c1c',
                        color: '#14223A',
                      }}
                    >
                      {isCorrect ? (
                        <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5 text-green-700" />
                      ) : (
                        <XCircle className="w-4 h-4 shrink-0 mt-0.5 text-red-700" />
                      )}
                      <span>{item.explanation}</span>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}

        {/* Tab C: Matching */}
        {tab === 'match' && (
          <div
            className="p-6 border-2 space-y-5 animate-pop-in"
            style={{
              backgroundColor: 'var(--il-white)',
              borderColor: 'var(--il-navy)',
              boxShadow: '6px 6px 0 var(--il-navy)',
            }}
          >
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h3 className="font-display text-2xl uppercase" style={{ color: 'var(--il-navy)' }}>
                  Padankan Istilah dengan Huraian Betul
                </h3>
                <p className="text-xs sm:text-sm" style={{ color: 'var(--il-text)' }}>
                  Langkah 1: Klik istilah di sebelah kiri. Langkah 2: Klik huraian sepadan di sebelah kanan.
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  setMatchedIds({});
                  setSelectedTermId(null);
                  setMatchError('');
                }}
                className="poly-btn px-4 py-2 text-xs font-bold flex items-center gap-1.5 border-2"
                style={{
                  backgroundColor: 'var(--il-yellow)',
                  color: 'var(--il-navy)',
                  borderColor: 'var(--il-navy)',
                }}
              >
                <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                Ulang Padanan
              </button>
            </div>

            {matchError && (
              <p
                className="p-3 text-xs sm:text-sm font-semibold border"
                style={{ backgroundColor: '#fee2e2', borderColor: '#b91c1c', color: '#7f1d1d' }}
              >
                {matchError}
              </p>
            )}

            {matchScore === config.activities.matchPairs.length && (
              <p
                className="p-3.5 text-sm font-bold border flex items-center gap-2"
                style={{ backgroundColor: '#dcfce7', borderColor: '#15803d', color: '#14532d' }}
              >
                <CheckCircle2 className="w-5 h-5" />
                Tahniah! Semua istilah berjaya dipadankan dengan tepat.
              </p>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-3">
                <p className="text-xs font-bold uppercase tracking-wider" style={{ color: 'var(--il-red)' }}>
                  Istilah
                </p>
                {config.activities.matchPairs.map((pair) => {
                  const done = !!matchedIds[pair.id];
                  const active = selectedTermId === pair.id;
                  return (
                    <button
                      key={pair.id}
                      type="button"
                      disabled={done}
                      onClick={() => {
                        setSelectedTermId(pair.id);
                        setMatchError('');
                      }}
                      className="w-full text-left p-4 font-bold text-sm border-2 flex items-center justify-between gap-2 transition-colors disabled:opacity-65"
                      style={{
                        backgroundColor: done
                          ? '#dcfce7'
                          : active
                          ? 'var(--il-navy)'
                          : 'var(--il-cream)',
                        color: done
                          ? '#14532d'
                          : active
                          ? 'var(--il-yellow)'
                          : 'var(--il-navy)',
                        borderColor: done ? '#15803d' : 'var(--il-navy)',
                      }}
                    >
                      <span>{pair.term}</span>
                      {done && <CheckCircle2 className="w-4 h-4 shrink-0" />}
                    </button>
                  );
                })}
              </div>

              <div className="space-y-3">
                <p className="text-xs font-bold uppercase tracking-wider" style={{ color: 'var(--il-blue)' }}>
                  Huraian
                </p>
                {shuffledDescriptions.map((pair) => {
                  const done = !!matchedIds[pair.id];
                  return (
                    <button
                      key={pair.id}
                      type="button"
                      disabled={done}
                      onClick={() => handleMatchDesc(pair.id)}
                      className="w-full text-left p-4 text-xs sm:text-sm font-medium border-2 transition-colors disabled:opacity-65"
                      style={{
                        backgroundColor: done ? '#dcfce7' : 'var(--il-white)',
                        color: done ? '#14532d' : 'var(--il-navy)',
                        borderColor: done
                          ? '#15803d'
                          : selectedTermId
                          ? 'var(--il-blue)'
                          : 'rgba(7,23,47,0.22)',
                      }}
                    >
                      {pair.description}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* Tab D: Click-to-reveal Cards */}
        {tab === 'reveal' && (
          <div className="space-y-4 animate-pop-in">
            <p className="text-sm font-semibold" style={{ color: 'var(--il-navy)' }}>
              Klik setiap kad di bawah untuk mendedahkan tip reka bentuk dan rahsia komik geometri.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {config.activities.revealCards.map((card) => {
                const open = !!revealed[card.id];
                const bgMap = {
                  red: 'var(--il-red)',
                  blue: 'var(--il-blue)',
                  yellow: 'var(--il-yellow)',
                  navy: 'var(--il-navy)',
                };
                const txtMap = {
                  red: 'var(--il-white)',
                  blue: 'var(--il-white)',
                  yellow: 'var(--il-navy)',
                  navy: 'var(--il-white)',
                };
                return (
                  <button
                    key={card.id}
                    type="button"
                    onClick={() =>
                      setRevealed((prev) => ({ ...prev, [card.id]: !prev[card.id] }))
                    }
                    className="poly-card-a p-6 min-h-[200px] border-2 text-left flex flex-col justify-between transition-transform duration-150 hover:-translate-y-1"
                    style={{
                      backgroundColor: open ? 'var(--il-white)' : bgMap[card.accent],
                      color: open ? 'var(--il-navy)' : txtMap[card.accent],
                      borderColor: 'var(--il-navy)',
                      boxShadow: '5px 5px 0 var(--il-navy)',
                    }}
                  >
                    <Lightbulb className="w-6 h-6 shrink-0" aria-hidden="true" />
                    {open ? (
                      <div className="mt-3">
                        <p className="text-[11px] font-bold uppercase tracking-wider" style={{ color: 'var(--il-red)' }}>
                          {card.frontTitle}
                        </p>
                        <p className="mt-1.5 text-xs sm:text-sm leading-relaxed font-medium">
                          {card.backContent}
                        </p>
                      </div>
                    ) : (
                      <div className="mt-3">
                        <h4 className="font-display text-2xl uppercase leading-tight">
                          {card.frontTitle}
                        </h4>
                        <p className="mt-2 text-[11px] font-bold uppercase opacity-80">
                          Klik untuk buka
                        </p>
                      </div>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Tab E: Creative Illustration Challenge */}
        {tab === 'challenge' && activePrompt && (
          <div
            className="p-6 sm:p-8 border-2 grid grid-cols-1 lg:grid-cols-12 gap-8 animate-pop-in"
            style={{
              backgroundColor: 'var(--il-white)',
              borderColor: 'var(--il-navy)',
              boxShadow: '7px 7px 0 var(--il-navy)',
            }}
          >
            <div className="lg:col-span-7 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span
                  className="text-xs font-bold uppercase tracking-wider"
                  style={{ color: 'var(--il-red)' }}
                >
                  Cabaran Lakaran #{promptIdx + 1}
                </span>
                <button
                  type="button"
                  onClick={() =>
                    setPromptIdx((i) => (i + 1) % config.activities.creativePrompts.length)
                  }
                  className="poly-btn px-4 py-2 text-xs font-bold flex items-center gap-1.5"
                  style={{ backgroundColor: 'var(--il-yellow)', color: 'var(--il-navy)' }}
                >
                  <Shuffle className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Tukar Tugasan</span>
                </button>
              </div>

              <h3
                className="font-display text-3xl sm:text-4xl uppercase leading-tight"
                style={{ color: 'var(--il-navy)' }}
              >
                {activePrompt.title}
              </h3>

              <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs font-semibold" style={{ color: 'var(--il-blue)' }}>
                <span>Tema: {activePrompt.theme}</span>
                <span aria-hidden="true">·</span>
                <span>Gaya: {activePrompt.style}</span>
              </div>

              <p
                className="text-sm sm:text-base leading-relaxed p-4 border-2"
                style={{
                  backgroundColor: 'var(--il-cream)',
                  borderColor: 'var(--il-navy)',
                  color: 'var(--il-navy)',
                }}
              >
                {activePrompt.brief}
              </p>

              <div>
                <label
                  htmlFor="challenge-notes"
                  className="block text-xs font-bold uppercase tracking-wider mb-1.5"
                  style={{ color: 'var(--il-navy)' }}
                >
                  Catatan Idea Lakaran Kamu (Ringkas)
                </label>
                <textarea
                  id="challenge-notes"
                  rows={3}
                  value={challengeNotes}
                  onChange={(e) => setChallengeNotes(e.target.value)}
                  placeholder="Contoh: Watak menggunakan perisai segi tiga biru dan warna kontras kuning..."
                  className="w-full p-3 text-sm border-2 bg-white"
                  style={{ borderColor: 'var(--il-navy)', color: 'var(--il-navy)' }}
                />
              </div>
            </div>

            <div className="lg:col-span-5 space-y-4">
              <div className="flex items-center gap-3">
                <img
                  src={config.images.mascotBust}
                  alt="Penjaga Geometri"
                  referrerPolicy="no-referrer"
                  className="w-16 h-auto object-contain"
                />
                <h4 className="font-display text-2xl uppercase" style={{ color: 'var(--il-navy)' }}>
                  Senarai Semak Kreatif
                </h4>
              </div>

              <ul className="space-y-2.5">
                {CHECKLIST.map((item, i) => (
                  <li key={i}>
                    <label
                      className="flex items-start gap-2.5 p-3 border-2 cursor-pointer text-xs sm:text-sm font-medium"
                      style={{
                        backgroundColor: checks[i] ? '#dcfce7' : 'var(--il-cream)',
                        borderColor: checks[i] ? '#15803d' : 'var(--il-navy)',
                        color: 'var(--il-navy)',
                      }}
                    >
                      <input
                        type="checkbox"
                        checked={!!checks[i]}
                        onChange={() =>
                          setChecks((prev) => ({ ...prev, [i]: !prev[i] }))
                        }
                        className="mt-0.5 accent-[#07172F]"
                      />
                      <span>{item}</span>
                    </label>
                  </li>
                ))}
              </ul>

              <button
                type="button"
                onClick={() => {
                  onNavigate('kuiz');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="poly-btn w-full py-3.5 font-display text-xl uppercase flex items-center justify-center gap-2"
                style={{
                  backgroundColor: 'var(--il-red)',
                  color: 'var(--il-white)',
                  boxShadow: '4px 4px 0 var(--il-navy)',
                }}
              >
                <span>Teruskan ke Kuiz</span>
                <ArrowRight className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>
          </div>
        )}
      </div>
    </GeometricBg>
  );
};
