import React, { useState, useEffect, useRef } from 'react';
import {
  X,
  Save,
  RotateCcw,
  Plus,
  Trash2,
  Upload,
  Download,
  FileJson,
  AlertCircle,
} from 'lucide-react';
import { SiteConfig, ThemeColors } from '../types';
import { DEFAULT_CONFIG } from '../data/defaultContent';

export type AdminTab = 'teks' | 'warna' | 'imej' | 'kurikulum' | 'kuiz' | 'tentang';

interface AdminEditModalProps {
  open: boolean;
  config: SiteConfig;
  initialTab?: AdminTab;
  onClose: () => void;
  onSave: (next: SiteConfig) => void;
  onResetDefault: () => void;
}

export const AdminEditModal: React.FC<AdminEditModalProps> = ({
  open,
  config,
  initialTab = 'teks',
  onClose,
  onSave,
  onResetDefault,
}) => {
  const [tab, setTab] = useState<AdminTab>(initialTab);
  const [draft, setDraft] = useState<SiteConfig>(config);
  const [statusMsg, setStatusMsg] = useState<string>('');
  const importInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (open) {
      setDraft(JSON.parse(JSON.stringify(config)));
      setTab(initialTab);
      setStatusMsg('');
    }
  }, [open, config, initialTab]);

  if (!open) return null;

  const handleFileUpload = (
    file: File | undefined,
    onLoaded: (dataUrl: string) => void
  ) => {
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      setStatusMsg('Sila pilih fail imej sahaja (PNG, JPG, WEBP).');
      return;
    }
    if (file.size > 1.8 * 1024 * 1024) {
      setStatusMsg('Amaran: Fail lebih besar daripada 1.8MB mungkin melebihi had simpanan localStorage pelayar.');
    }
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        onLoaded(reader.result);
        setStatusMsg('Pratonton imej dikemas kini. Tekan Simpan untuk menggunakan perubahan.');
      }
    };
    reader.readAsDataURL(file);
  };

  const handleExportJson = () => {
    const blob = new Blob([JSON.stringify(draft, null, 2)], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'ilustria-config.json';
    a.click();
    URL.revokeObjectURL(url);
    setStatusMsg('Fail konfigurasi JSON telah dimuat turun.');
  };

  const handleImportJson = (file: File | undefined) => {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result));
        if (parsed && parsed.brandName && parsed.hero && parsed.colors) {
          setDraft(parsed);
          setStatusMsg('Konfigurasi JSON berjaya dimuat. Tekan Simpan untuk menerapkan.');
        } else {
          setStatusMsg('Format fail JSON tidak sah untuk ILUSTRIA.');
        }
      } catch {
        setStatusMsg('Gagal membaca fail JSON. Pastikan fail adalah konfigurasi ILUSTRIA yang sah.');
      }
    };
    reader.readAsText(file);
  };

  const handleSaveClick = () => {
    onSave(draft);
    onClose();
  };

  const handleResetConfirm = () => {
    onResetDefault();
    setDraft(JSON.parse(JSON.stringify(DEFAULT_CONFIG)));
    setStatusMsg('Semua tetapan telah dikembalikan kepada asal.');
  };

  const COLOR_FIELDS: { key: keyof ThemeColors; label: string }[] = [
    { key: 'navy', label: 'Navy Utama' },
    { key: 'deepNavy', label: 'Navy Gelap' },
    { key: 'red', label: 'Merah Utama' },
    { key: 'yellow', label: 'Kuning Terang' },
    { key: 'blue', label: 'Biru Elektrik' },
    { key: 'lightBlue', label: 'Biru Muda' },
    { key: 'cream', label: 'Latar Krim' },
    { key: 'orange', label: 'Oren Tajuk Hero' },
    { key: 'white', label: 'Putih' },
    { key: 'text', label: 'Teks Gelap' },
  ];

  const TABS: { id: AdminTab; label: string }[] = [
    { id: 'teks', label: 'Teks & Hero' },
    { id: 'warna', label: 'Warna' },
    { id: 'imej', label: 'Imej & Maskot' },
    { id: 'kurikulum', label: 'Tutorial Kit AR' },
    { id: 'kuiz', label: 'Soalan Kuiz' },
    { id: 'tentang', label: 'Tentang & AR' },
  ];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Mod Suntingan Pentadbir ILUSTRIA"
      className="fixed inset-0 z-50 flex justify-end"
      style={{ backgroundColor: 'rgba(6, 17, 38, 0.72)' }}
      onClick={onClose}
    >
      <div
        className="w-full max-w-3xl h-full flex flex-col border-l-4 animate-pop-in"
        style={{
          backgroundColor: 'var(--il-cream)',
          borderColor: 'var(--il-yellow)',
          color: 'var(--il-navy)',
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top bar */}
        <div
          className="px-5 py-4 flex items-center justify-between gap-4 border-b-2 shrink-0"
          style={{
            backgroundColor: 'var(--il-navy)',
            borderColor: 'var(--il-yellow)',
            color: 'var(--il-white)',
          }}
        >
          <div>
            <h2 className="font-display text-2xl sm:text-3xl uppercase" style={{ color: 'var(--il-yellow)' }}>
              Mod Suntingan Pentadbir
            </h2>
            <p className="text-[11px] text-white/75">
              Ubah teks, warna, imej, tutorial dan kuiz dengan segera.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup mod suntingan"
            className="w-9 h-9 flex items-center justify-center border border-white/30 text-white hover:bg-white/10"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Transparent localStorage notice */}
        <div
          className="px-5 py-2.5 flex items-start gap-2 text-[11px] sm:text-xs border-b shrink-0"
          style={{
            backgroundColor: 'rgba(255, 198, 41, 0.25)',
            borderColor: 'rgba(7, 23, 47, 0.2)',
          }}
        >
          <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" style={{ color: 'var(--il-red)' }} />
          <span>
            Perubahan disimpan dalam <strong>localStorage pelayar & peranti ini sahaja</strong> (bukan pangkalan data awan bersama). Gunakan butang <strong>Eksport JSON</strong> untuk sandaran atau pindahkan tetapan.
          </span>
        </div>

        {/* Tabs */}
        <div
          className="px-5 py-3 flex flex-wrap gap-1.5 border-b-2 shrink-0"
          style={{ backgroundColor: 'var(--il-white)', borderColor: 'rgba(7,23,47,0.12)' }}
        >
          {TABS.map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setTab(t.id)}
              className="poly-btn px-3 py-1.5 text-xs font-bold border transition-colors"
              style={{
                backgroundColor: tab === t.id ? 'var(--il-red)' : 'var(--il-cream)',
                color: tab === t.id ? 'var(--il-white)' : 'var(--il-navy)',
                borderColor: 'var(--il-navy)',
              }}
            >
              {t.label}
            </button>
          ))}
        </div>

        {/* Status feedback */}
        {statusMsg && (
          <div
            className="px-5 py-2 text-xs font-bold border-b shrink-0"
            style={{ backgroundColor: '#dcfce7', borderColor: '#15803d', color: '#14532d' }}
          >
            {statusMsg}
          </div>
        )}

        {/* Scrollable body */}
        <div className="flex-1 overflow-y-auto custom-scroll p-5 space-y-6">
          {/* TAB 1: TEKS & HERO */}
          {tab === 'teks' && (
            <div className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <label className="block text-xs font-bold">
                  Nama Laman (Jenama)
                  <input
                    type="text"
                    value={draft.brandName}
                    onChange={(e) => setDraft({ ...draft, brandName: e.target.value })}
                    className="mt-1 w-full p-2.5 text-sm border-2 bg-white font-normal"
                    style={{ borderColor: 'var(--il-navy)' }}
                  />
                </label>
                <label className="block text-xs font-bold">
                  Tajuk Galeri
                  <input
                    type="text"
                    value={draft.galleryTitle}
                    onChange={(e) => setDraft({ ...draft, galleryTitle: e.target.value })}
                    className="mt-1 w-full p-2.5 text-sm border-2 bg-white font-normal"
                    style={{ borderColor: 'var(--il-navy)' }}
                  />
                </label>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <label className="block text-xs font-bold">
                  Tajuk Hero (Baris Atas)
                  <input
                    type="text"
                    value={draft.hero.titleTop}
                    onChange={(e) =>
                      setDraft({ ...draft, hero: { ...draft.hero, titleTop: e.target.value } })
                    }
                    className="mt-1 w-full p-2.5 text-sm border-2 bg-white font-normal"
                    style={{ borderColor: 'var(--il-navy)' }}
                  />
                </label>
                <label className="block text-xs font-bold">
                  Tajuk Hero (Sorotan Oren)
                  <input
                    type="text"
                    value={draft.hero.titleHighlight}
                    onChange={(e) =>
                      setDraft({
                        ...draft,
                        hero: { ...draft.hero, titleHighlight: e.target.value },
                      })
                    }
                    className="mt-1 w-full p-2.5 text-sm border-2 bg-white font-normal"
                    style={{ borderColor: 'var(--il-navy)' }}
                  />
                </label>
              </div>

              <label className="block text-xs font-bold">
                Subtajuk Utama
                <input
                  type="text"
                  value={draft.hero.subtitle}
                  onChange={(e) =>
                    setDraft({ ...draft, hero: { ...draft.hero, subtitle: e.target.value } })
                  }
                  className="mt-1 w-full p-2.5 text-sm border-2 bg-white font-normal"
                  style={{ borderColor: 'var(--il-navy)' }}
                />
              </label>

              <label className="block text-xs font-bold">
                Huraian Hero
                <textarea
                  rows={3}
                  value={draft.hero.description}
                  onChange={(e) =>
                    setDraft({ ...draft, hero: { ...draft.hero, description: e.target.value } })
                  }
                  className="mt-1 w-full p-2.5 text-sm border-2 bg-white font-normal"
                  style={{ borderColor: 'var(--il-navy)' }}
                />
              </label>

              <label className="block text-xs font-bold">
                Label Butang Utama (CTA)
                <input
                  type="text"
                  value={draft.hero.ctaLabel}
                  onChange={(e) =>
                    setDraft({ ...draft, hero: { ...draft.hero, ctaLabel: e.target.value } })
                  }
                  className="mt-1 w-full p-2.5 text-sm border-2 bg-white font-normal"
                  style={{ borderColor: 'var(--il-navy)' }}
                />
              </label>

              <div className="pt-3 border-t" style={{ borderColor: 'rgba(7,23,47,0.16)' }}>
                <p className="text-xs font-bold uppercase mb-3" style={{ color: 'var(--il-red)' }}>
                  Label Menu Navigasi
                </p>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {(Object.keys(draft.navLabels) as Array<keyof SiteConfig['navLabels']>).map(
                    (key) => (
                      <label key={key} className="block text-[11px] font-bold uppercase">
                        {key}
                        <input
                          type="text"
                          value={draft.navLabels[key]}
                          onChange={(e) =>
                            setDraft({
                              ...draft,
                              navLabels: { ...draft.navLabels, [key]: e.target.value },
                            })
                          }
                          className="mt-1 w-full p-2 text-xs border-2 bg-white font-normal"
                          style={{ borderColor: 'var(--il-navy)' }}
                        />
                      </label>
                    )
                  )}
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: WARNA */}
          {tab === 'warna' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between gap-2">
                <p className="text-xs sm:text-sm font-medium">
                  Tukar palet warna global laman menggunakan pemilih warna di bawah.
                </p>
                <button
                  type="button"
                  onClick={() =>
                    setDraft({ ...draft, colors: { ...DEFAULT_CONFIG.colors } })
                  }
                  className="text-xs font-bold underline"
                >
                  Set Semula Warna Asal
                </button>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {COLOR_FIELDS.map(({ key, label }) => (
                  <label
                    key={key}
                    className="flex items-center justify-between gap-3 p-3 border-2 bg-white"
                    style={{ borderColor: 'var(--il-navy)' }}
                  >
                    <div>
                      <span className="block text-xs font-bold">{label}</span>
                      <span className="text-[11px] opacity-70 font-mono">
                        {draft.colors[key]}
                      </span>
                    </div>
                    <input
                      type="color"
                      value={draft.colors[key]}
                      onChange={(e) =>
                        setDraft({
                          ...draft,
                          colors: { ...draft.colors, [key]: e.target.value },
                        })
                      }
                      className="w-12 h-9 border cursor-pointer"
                    />
                  </label>
                ))}
              </div>
            </div>
          )}

          {/* TAB 3: IMEJ & MASKOT */}
          {tab === 'imej' && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {(
                  [
                    { key: 'mascotHero', label: 'Maskot Hero Utama' },
                    { key: 'mascotAr', label: 'Maskot Tutorial AR' },
                    { key: 'heroBg', label: 'Latar Belakang Hero' },
                    { key: 'mascotFront', label: 'Maskot Hadapan' },
                  ] as const
                ).map(({ key, label }) => (
                  <div
                    key={key}
                    className="p-4 border-2 bg-white space-y-2.5"
                    style={{ borderColor: 'var(--il-navy)' }}
                  >
                    <p className="text-xs font-bold uppercase">{label}</p>
                    <div
                      className="w-full h-28 flex items-center justify-center p-1 border overflow-hidden"
                      style={{ backgroundColor: 'var(--il-cream)' }}
                    >
                      <img
                        src={draft.images[key]}
                        alt={label}
                        className="max-h-full max-w-full object-contain"
                      />
                    </div>
                    <label
                      className="poly-btn inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold cursor-pointer"
                      style={{ backgroundColor: 'var(--il-blue)', color: 'var(--il-white)' }}
                    >
                      <Upload className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Muat Naik Imej</span>
                      <input
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={(e) =>
                          handleFileUpload(e.target.files?.[0], (dataUrl) =>
                            setDraft({
                              ...draft,
                              images: { ...draft.images, [key]: dataUrl },
                            })
                          )
                        }
                      />
                    </label>
                  </div>
                ))}
              </div>

              {/* Gallery Images Manager */}
              <div className="space-y-3 pt-4 border-t-2" style={{ borderColor: 'rgba(7,23,47,0.12)' }}>
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-display text-xl uppercase">Imej Galeri</h3>
                  <button
                    type="button"
                    onClick={() =>
                      setDraft({
                        ...draft,
                        galleryItems: [
                          ...draft.galleryItems,
                          {
                            id: `gal-${Date.now()}`,
                            title: 'Karya Baharu',
                            category: 'Karya Murid',
                            artist: 'Nama Murid / Pasukan',
                            description: 'Huraian ringkas karya ilustrasi.',
                            imageUrl: draft.images.mascotBust,
                            span: 'normal',
                            accent: 'blue',
                          },
                        ],
                      })
                    }
                    className="poly-btn px-3 py-1.5 text-xs font-bold flex items-center gap-1"
                    style={{ backgroundColor: 'var(--il-yellow)', color: 'var(--il-navy)' }}
                  >
                    <Plus className="w-3.5 h-3.5" /> Tambah Karya
                  </button>
                </div>

                {draft.galleryItems.map((item, idx) => (
                  <div
                    key={item.id}
                    className="p-3.5 border-2 bg-white grid grid-cols-1 sm:grid-cols-12 gap-3 items-center"
                    style={{ borderColor: 'var(--il-navy)' }}
                  >
                    <div className="sm:col-span-3 flex flex-col items-center gap-2">
                      <img
                        src={item.imageUrl}
                        alt={item.title}
                        className="w-full h-20 object-contain border bg-[#FFF1D6]"
                      />
                      <label
                        className="px-2 py-1 text-[11px] font-bold cursor-pointer border"
                        style={{ backgroundColor: 'var(--il-cream)', borderColor: 'var(--il-navy)' }}
                      >
                        Ganti Fail
                        <input
                          type="file"
                          accept="image/*"
                          className="hidden"
                          onChange={(e) =>
                            handleFileUpload(e.target.files?.[0], (url) => {
                              const next = [...draft.galleryItems];
                              next[idx] = { ...next[idx], imageUrl: url };
                              setDraft({ ...draft, galleryItems: next });
                            })
                          }
                        />
                      </label>
                    </div>
                    <div className="sm:col-span-8 space-y-2">
                      <input
                        type="text"
                        value={item.title}
                        placeholder="Tajuk karya"
                        onChange={(e) => {
                          const next = [...draft.galleryItems];
                          next[idx] = { ...next[idx], title: e.target.value };
                          setDraft({ ...draft, galleryItems: next });
                        }}
                        className="w-full p-2 text-xs font-bold border"
                      />
                      <div className="grid grid-cols-2 gap-2">
                        <input
                          type="text"
                          value={item.category}
                          placeholder="Kategori"
                          onChange={(e) => {
                            const next = [...draft.galleryItems];
                            next[idx] = { ...next[idx], category: e.target.value };
                            setDraft({ ...draft, galleryItems: next });
                          }}
                          className="w-full p-2 text-xs border"
                        />
                        <input
                          type="text"
                          value={item.artist}
                          placeholder="Pengkarya"
                          onChange={(e) => {
                            const next = [...draft.galleryItems];
                            next[idx] = { ...next[idx], artist: e.target.value };
                            setDraft({ ...draft, galleryItems: next });
                          }}
                          className="w-full p-2 text-xs border"
                        />
                      </div>
                      <textarea
                        rows={2}
                        value={item.description}
                        placeholder="Keterangan karya"
                        onChange={(e) => {
                          const next = [...draft.galleryItems];
                          next[idx] = { ...next[idx], description: e.target.value };
                          setDraft({ ...draft, galleryItems: next });
                        }}
                        className="w-full p-2 text-xs border"
                      />
                    </div>
                    <div className="sm:col-span-1 flex justify-end">
                      <button
                        type="button"
                        aria-label="Padam karya galeri"
                        onClick={() =>
                          setDraft({
                            ...draft,
                            galleryItems: draft.galleryItems.filter((g) => g.id !== item.id),
                          })
                        }
                        className="p-2 text-red-700 hover:bg-red-50"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 4: TUTORIAL KIT AR */}
          {tab === 'kurikulum' && (
            <div className="space-y-6">
              <div className="space-y-3">
                <h3 className="font-display text-xl uppercase">Langkah Tutorial Kit AR</h3>
                {draft.tutorialSteps.map((step, idx) => (
                  <div
                    key={step.id}
                    className="p-4 border-2 bg-white space-y-2.5"
                    style={{ borderColor: 'var(--il-navy)' }}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-display text-lg text-[#D71935]">{step.stepNumber}</span>
                      <label className="text-[11px] font-bold px-2 py-1 border cursor-pointer bg-[#FFF1D6]">
                        Tukar Imej Marker
                        <input
                          type="file"
                          accept="image/*"
                          className="hidden"
                          onChange={(e) =>
                            handleFileUpload(e.target.files?.[0], (url) => {
                              const next = [...draft.tutorialSteps];
                              next[idx] = { ...next[idx], imageUrl: url };
                              setDraft({ ...draft, tutorialSteps: next });
                            })
                          }
                        />
                      </label>
                    </div>
                    <input
                      type="text"
                      value={step.title}
                      onChange={(e) => {
                        const next = [...draft.tutorialSteps];
                        next[idx] = { ...next[idx], title: e.target.value };
                        setDraft({ ...draft, tutorialSteps: next });
                      }}
                      className="w-full p-2 text-sm font-bold border"
                    />
                    <textarea
                      rows={2}
                      value={step.summary}
                      onChange={(e) => {
                        const next = [...draft.tutorialSteps];
                        next[idx] = { ...next[idx], summary: e.target.value };
                        setDraft({ ...draft, tutorialSteps: next });
                      }}
                      className="w-full p-2 text-xs border"
                    />
                    <input
                      type="text"
                      value={step.tip}
                      placeholder="Tip maskot"
                      onChange={(e) => {
                        const next = [...draft.tutorialSteps];
                        next[idx] = { ...next[idx], tip: e.target.value };
                        setDraft({ ...draft, tutorialSteps: next });
                      }}
                      className="w-full p-2 text-xs border"
                    />
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 5: SOALAN KUIZ */}
          {tab === 'kuiz' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between gap-2">
                <p className="text-xs sm:text-sm font-medium">
                  Tambah, ubah atau padam soalan kuiz. Pilih indeks jawapan betul (A–D).
                </p>
                <button
                  type="button"
                  onClick={() =>
                    setDraft({
                      ...draft,
                      quizQuestions: [
                        ...draft.quizQuestions,
                        {
                          id: `q-${Date.now()}`,
                          question: 'Soalan kuiz baharu...',
                          options: ['Pilihan A', 'Pilihan B', 'Pilihan C', 'Pilihan D'],
                          correctIndex: 0,
                          explanation: 'Penerangan ringkas jawapan betul.',
                        },
                      ],
                    })
                  }
                  className="poly-btn px-3 py-1.5 text-xs font-bold flex items-center gap-1"
                  style={{ backgroundColor: 'var(--il-yellow)', color: 'var(--il-navy)' }}
                >
                  <Plus className="w-3.5 h-3.5" /> Tambah Soalan
                </button>
              </div>

              {draft.quizQuestions.map((q, idx) => (
                <div
                  key={q.id}
                  className="p-4 border-2 bg-white space-y-3"
                  style={{ borderColor: 'var(--il-navy)' }}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-display text-lg">Soalan {idx + 1}</span>
                    {draft.quizQuestions.length > 1 && (
                      <button
                        type="button"
                        aria-label="Padam soalan"
                        onClick={() =>
                          setDraft({
                            ...draft,
                            quizQuestions: draft.quizQuestions.filter((x) => x.id !== q.id),
                          })
                        }
                        className="p-1.5 text-red-700 hover:bg-red-50"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                  <input
                    type="text"
                    value={q.question}
                    onChange={(e) => {
                      const next = [...draft.quizQuestions];
                      next[idx] = { ...next[idx], question: e.target.value };
                      setDraft({ ...draft, quizQuestions: next });
                    }}
                    className="w-full p-2 text-sm font-bold border"
                  />
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {q.options.map((opt, oIdx) => (
                      <div key={oIdx} className="flex items-center gap-2">
                        <input
                          type="radio"
                          name={`correct-${q.id}`}
                          checked={q.correctIndex === oIdx}
                          onChange={() => {
                            const next = [...draft.quizQuestions];
                            next[idx] = { ...next[idx], correctIndex: oIdx };
                            setDraft({ ...draft, quizQuestions: next });
                          }}
                          title="Tandakan jawapan betul"
                        />
                        <input
                          type="text"
                          value={opt}
                          onChange={(e) => {
                            const next = [...draft.quizQuestions];
                            const opts = [...next[idx].options];
                            opts[oIdx] = e.target.value;
                            next[idx] = { ...next[idx], options: opts };
                            setDraft({ ...draft, quizQuestions: next });
                          }}
                          className="w-full p-1.5 text-xs border"
                        />
                      </div>
                    ))}
                  </div>
                  <input
                    type="text"
                    value={q.explanation}
                    placeholder="Penerangan jawapan"
                    onChange={(e) => {
                      const next = [...draft.quizQuestions];
                      next[idx] = { ...next[idx], explanation: e.target.value };
                      setDraft({ ...draft, quizQuestions: next });
                    }}
                    className="w-full p-2 text-xs border"
                  />
                </div>
              ))}
            </div>
          )}

          {/* TAB 6: TENTANG & PAUTAN AR */}
          {tab === 'tentang' && (
            <div className="space-y-4">
              <div className="p-4 border-2 bg-white space-y-3" style={{ borderColor: 'var(--il-navy)' }}>
                <h3 className="font-display text-xl uppercase">Pautan Aplikasi AR & URL Hos</h3>
                <label className="block text-xs font-bold">
                  Pautan Aplikasi AR (cth: https://...)
                  <input
                    type="text"
                    value={draft.arAppLinkPlaceholder}
                    onChange={(e) =>
                      setDraft({ ...draft, arAppLinkPlaceholder: e.target.value })
                    }
                    className="mt-1 w-full p-2 text-sm border font-normal"
                  />
                </label>
                <label className="block text-xs font-bold">
                  URL Laman Web Dihoskan (untuk kod iframe Google Sites)
                  <input
                    type="text"
                    value={draft.about.googleSitesUrl}
                    onChange={(e) =>
                      setDraft({
                        ...draft,
                        about: { ...draft.about, googleSitesUrl: e.target.value },
                      })
                    }
                    className="mt-1 w-full p-2 text-sm border font-normal"
                  />
                </label>
              </div>

              <div className="p-4 border-2 bg-white space-y-3" style={{ borderColor: 'var(--il-navy)' }}>
                <h3 className="font-display text-xl uppercase">Maklumat Pembangun & Foto</h3>
                <div className="flex flex-wrap items-center gap-4 pb-2">
                  <img
                    src={draft.about.profilePhoto}
                    alt={draft.about.developerName}
                    className="w-20 h-24 object-cover object-top border-2 bg-[#FFF1D6]"
                    style={{ borderColor: 'var(--il-navy)' }}
                  />
                  <label
                    className="poly-btn inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold cursor-pointer"
                    style={{ backgroundColor: 'var(--il-yellow)', color: 'var(--il-navy)' }}
                  >
                    <Upload className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Tukar Foto Profil</span>
                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={(e) =>
                        handleFileUpload(e.target.files?.[0], (url) =>
                          setDraft({
                            ...draft,
                            about: { ...draft.about, profilePhoto: url },
                          })
                        )
                      }
                    />
                  </label>
                </div>
                {(
                  [
                    { key: 'developerName', label: 'Nama Pembangun' },
                    { key: 'institution', label: 'Institusi' },
                    { key: 'program', label: 'Program Pengajian' },
                    { key: 'supervisor', label: 'Pensyarah Pembimbing' },
                  ] as const
                ).map(({ key, label }) => (
                  <label key={key} className="block text-xs font-bold">
                    {label}
                    <input
                      type="text"
                      value={draft.about[key]}
                      onChange={(e) =>
                        setDraft({
                          ...draft,
                          about: { ...draft.about, [key]: e.target.value },
                        })
                      }
                      className="mt-1 w-full p-2 text-sm border font-normal"
                    />
                  </label>
                ))}
                <label className="block text-xs font-bold">
                  Penglibatan Seni
                  <textarea
                    rows={3}
                    value={draft.about.artInvolvement}
                    onChange={(e) =>
                      setDraft({
                        ...draft,
                        about: { ...draft.about, artInvolvement: e.target.value },
                      })
                    }
                    className="mt-1 w-full p-2 text-sm border font-normal"
                  />
                </label>
                <label className="block text-xs font-bold">
                  Falsafah Seni
                  <textarea
                    rows={3}
                    value={draft.about.artPhilosophy}
                    onChange={(e) =>
                      setDraft({
                        ...draft,
                        about: { ...draft.about, artPhilosophy: e.target.value },
                      })
                    }
                    className="mt-1 w-full p-2 text-sm border font-normal"
                  />
                </label>
                <label className="block text-xs font-bold">
                  Inspirasi Seni
                  <textarea
                    rows={3}
                    value={draft.about.artInspiration}
                    onChange={(e) =>
                      setDraft({
                        ...draft,
                        about: { ...draft.about, artInspiration: e.target.value },
                      })
                    }
                    className="mt-1 w-full p-2 text-sm border font-normal"
                  />
                </label>
                <label className="block text-xs font-bold">
                  Tujuan Pembangunan ILUSTRIA
                  <textarea
                    rows={3}
                    value={draft.about.purpose}
                    onChange={(e) =>
                      setDraft({
                        ...draft,
                        about: { ...draft.about, purpose: e.target.value },
                      })
                    }
                    className="mt-1 w-full p-2 text-sm border font-normal"
                  />
                </label>
                <label className="block text-xs font-bold">
                  Penghargaan
                  <textarea
                    rows={3}
                    value={draft.about.acknowledgement}
                    onChange={(e) =>
                      setDraft({
                        ...draft,
                        about: { ...draft.about, acknowledgement: e.target.value },
                      })
                    }
                    className="mt-1 w-full p-2 text-sm border font-normal"
                  />
                </label>
              </div>
            </div>
          )}
        </div>

        {/* Footer actions */}
        <div
          className="px-5 py-4 flex flex-wrap items-center justify-between gap-3 border-t-2 shrink-0"
          style={{ backgroundColor: 'var(--il-white)', borderColor: 'var(--il-navy)' }}
        >
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={handleExportJson}
              className="px-3 py-2 text-xs font-bold border-2 flex items-center gap-1"
              style={{ borderColor: 'var(--il-navy)', backgroundColor: 'var(--il-cream)' }}
            >
              <Download className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Eksport JSON</span>
            </button>
            <button
              type="button"
              onClick={() => importInputRef.current?.click()}
              className="px-3 py-2 text-xs font-bold border-2 flex items-center gap-1"
              style={{ borderColor: 'var(--il-navy)', backgroundColor: 'var(--il-cream)' }}
            >
              <FileJson className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Import JSON</span>
            </button>
            <input
              ref={importInputRef}
              type="file"
              accept="application/json"
              className="hidden"
              onChange={(e) => handleImportJson(e.target.files?.[0])}
            />
            <button
              type="button"
              onClick={handleResetConfirm}
              className="px-3 py-2 text-xs font-bold border-2 flex items-center gap-1 text-red-700"
              style={{ borderColor: '#b91c1c', backgroundColor: '#fef2f2' }}
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Set Semula Asal</span>
            </button>
          </div>

          <div className="flex gap-2">
            <button
              type="button"
              onClick={onClose}
              className="poly-btn px-4 py-2.5 text-xs font-bold border-2"
              style={{ borderColor: 'var(--il-navy)', backgroundColor: 'var(--il-white)' }}
            >
              Batal
            </button>
            <button
              type="button"
              onClick={handleSaveClick}
              className="poly-btn px-5 py-2.5 text-xs sm:text-sm font-bold flex items-center gap-1.5"
              style={{
                backgroundColor: 'var(--il-red)',
                color: 'var(--il-white)',
                boxShadow: '3px 3px 0 var(--il-navy)',
              }}
            >
              <Save className="w-4 h-4" aria-hidden="true" />
              <span>Simpan Perubahan</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
