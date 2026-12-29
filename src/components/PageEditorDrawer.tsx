import React, { useEffect, useState } from 'react';
import {
  X,
  Save,
  RotateCcw,
  Type,
  Image as ImageIcon,
  Palette,
  Move,
  ArrowUp,
  ArrowDown,
  Plus,
  Trash2,
  Upload,
  Globe,
  CheckCircle2,
  AlertCircle,
} from 'lucide-react';
import {
  ALL_PAGE_IDS,
  NavLabels,
  PageId,
  PageStyle,
  SiteConfig,
  ThemeColors,
} from '../types';
import { DEFAULT_CONFIG, DEFAULT_PAGE_STYLES } from '../data/defaultContent';
import { compressImageFile } from '../utils/imageCompressor';
import { orderSections } from '../utils/pageStyleHelpers';

export type EditorTarget = PageId | 'global';
type EditorTab = 'teks' | 'gambar' | 'warna' | 'kedudukan';

interface PageEditorDrawerProps {
  open: boolean;
  config: SiteConfig;
  initialTarget: EditorTarget;
  saving: boolean;
  onClose: () => void;
  onSwitchPage: (page: PageId) => void;
  onSavePage: (pageId: PageId, nextConfig: SiteConfig) => Promise<void>;
  onSaveGlobal: (nextConfig: SiteConfig) => Promise<void>;
  onResetPage: (pageId: PageId) => Promise<void>;
}

const PAGE_LABELS: Record<EditorTarget, string> = {
  home: 'Utama (Hero)',
  menu: 'Menu',
  kenali: 'Kenali Ilustrasi',
  pembelajaran: 'Pembelajaran',
  tutorial: 'Tutorial AR',
  kuiz: 'Kuiz',
  galeri: 'Galeri',
  tentang: 'Tentang Saya',
  global: 'Global & Nav',
};

const SECTION_LABELS: Record<string, string> = {
  definisi: 'A. Definisi Ilustrasi',
  fungsi: 'B. Fungsi Ilustrasi',
  ciri: 'C. Ciri-ciri Berkesan',
  jenis: 'D & E. Jenis & Contoh',
  video: 'Video Tutorial Kit AR',
  nota: 'Nota & Pautan Aplikasi AR',
  langkah: '6 Langkah Panduan Kit AR',
  profil: 'Kad Profil Utama',
  falsafah: 'Falsafah & Inspirasi Seni',
  galeri: 'Galeri Foto Perjalanan',
  tujuan: 'Tujuan & Penghargaan',
};

const DEFAULT_SECTIONS: Partial<Record<PageId, string[]>> = {
  kenali: ['definisi', 'fungsi', 'ciri', 'jenis'],
  tutorial: ['video', 'nota', 'langkah'],
  tentang: ['profil', 'falsafah', 'galeri', 'tujuan'],
};

const THEME_COLOR_FIELDS: { key: keyof ThemeColors; label: string }[] = [
  { key: 'navy', label: 'Biru Gelap Utama' },
  { key: 'deepNavy', label: 'Biru Malam (Footer)' },
  { key: 'red', label: 'Merah Komik' },
  { key: 'yellow', label: 'Kuning Terang' },
  { key: 'blue', label: 'Biru Elektrik' },
  { key: 'lightBlue', label: 'Biru Muda' },
  { key: 'cream', label: 'Latar Krim' },
  { key: 'white', label: 'Putih Bersih' },
  { key: 'text', label: 'Teks Badan' },
  { key: 'orange', label: 'Oren Tajuk Hero' },
];

function moveItem<T>(arr: T[], index: number, delta: -1 | 1): T[] {
  const next = [...arr];
  const target = index + delta;
  if (target < 0 || target >= next.length) return next;
  const temp = next[index];
  next[index] = next[target];
  next[target] = temp;
  return next;
}

export const PageEditorDrawer: React.FC<PageEditorDrawerProps> = ({
  open,
  config,
  initialTarget,
  saving,
  onClose,
  onSwitchPage,
  onSavePage,
  onSaveGlobal,
  onResetPage,
}) => {
  const [target, setTarget] = useState<EditorTarget>(initialTarget);
  const [tab, setTab] = useState<EditorTab>('teks');
  const [draft, setDraft] = useState<SiteConfig>(config);
  const [errorMsg, setErrorMsg] = useState('');
  const [successMsg, setSuccessMsg] = useState('');
  const [uploadingKey, setUploadingKey] = useState<string | null>(null);

  useEffect(() => {
    if (open) {
      setTarget(initialTarget);
      setDraft(JSON.parse(JSON.stringify(config)));
      setErrorMsg('');
      setSuccessMsg('');
      setTab('teks');
    }
  }, [open, initialTarget, config]);

  if (!open) return null;

  const isGlobal = target === 'global';
  const pageId: PageId = isGlobal ? 'home' : target;
  const currentStyle: PageStyle = {
    ...DEFAULT_PAGE_STYLES[pageId],
    ...(draft.pageStyles?.[pageId] || {}),
  };

  const updateStyle = (patch: Partial<PageStyle>) => {
    setDraft((prev) => ({
      ...prev,
      pageStyles: {
        ...prev.pageStyles,
        [pageId]: {
          ...DEFAULT_PAGE_STYLES[pageId],
          ...(prev.pageStyles?.[pageId] || {}),
          ...patch,
        },
      },
    }));
  };

  const handleUpload = async (
    key: string,
    file: File | undefined,
    onDone: (dataUrl: string) => void
  ) => {
    if (!file) return;
    setErrorMsg('');
    setUploadingKey(key);
    try {
      const compressed = await compressImageFile(file);
      onDone(compressed);
      setSuccessMsg('Gambar berjaya dimampatkan. Tekan Simpan & Terbit untuk menyimpannya.');
      setTimeout(() => setSuccessMsg(''), 3000);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Gagal memproses gambar.');
    } finally {
      setUploadingKey(null);
    }
  };

  const handleSave = async () => {
    setErrorMsg('');
    setSuccessMsg('');
    try {
      if (isGlobal) {
        await onSaveGlobal(draft);
        setSuccessMsg('Tetapan global & tema berjaya disimpan ke laman untuk semua pelawat.');
      } else {
        await onSavePage(target, draft);
        setSuccessMsg(`Halaman "${PAGE_LABELS[target]}" berjaya disimpan dan diterbitkan untuk semua pelawat.`);
      }
      setTimeout(() => setSuccessMsg(''), 4000);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Gagal menyimpan perubahan ke pelayan.');
    }
  };

  const handleReset = async () => {
    if (isGlobal) {
      setDraft((prev) => ({
        ...prev,
        brandName: DEFAULT_CONFIG.brandName,
        subjectLine: DEFAULT_CONFIG.subjectLine,
        colors: { ...DEFAULT_CONFIG.colors },
        navLabels: { ...DEFAULT_CONFIG.navLabels },
        images: { ...DEFAULT_CONFIG.images },
      }));
      setSuccessMsg('Nilai global diset semula pada draf. Tekan Simpan & Terbit untuk menerbitkan.');
      return;
    }
    setErrorMsg('');
    try {
      await onResetPage(target);
      setSuccessMsg(`Halaman "${PAGE_LABELS[target]}" telah dikembalikan kepada susunan asal.`);
      setTimeout(() => setSuccessMsg(''), 3500);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Gagal menetapkan semula halaman.');
    }
  };

  const switchTarget = (nextTarget: EditorTarget) => {
    setTarget(nextTarget);
    setErrorMsg('');
    setSuccessMsg('');
    if (nextTarget !== 'global') {
      onSwitchPage(nextTarget);
    }
  };

  const renderReorderBtns = (idx: number, len: number, onMove: (delta: -1 | 1) => void) => (
    <div className="flex items-center gap-1 shrink-0">
      <button
        type="button"
        disabled={idx === 0}
        onClick={() => onMove(-1)}
        title="Naik ke atas"
        className="p-1.5 border bg-white disabled:opacity-30 hover:bg-amber-50"
        style={{ borderColor: 'var(--il-navy)' }}
      >
        <ArrowUp className="w-3.5 h-3.5" />
      </button>
      <button
        type="button"
        disabled={idx >= len - 1}
        onClick={() => onMove(1)}
        title="Turun ke bawah"
        className="p-1.5 border bg-white disabled:opacity-30 hover:bg-amber-50"
        style={{ borderColor: 'var(--il-navy)' }}
      >
        <ArrowDown className="w-3.5 h-3.5" />
      </button>
    </div>
  );

  const renderImageControl = (
    key: string,
    label: string,
    value: string,
    onChange: (nextVal: string) => void
  ) => (
    <div
      key={key}
      className="p-3.5 border-2 space-y-2.5 bg-white"
      style={{ borderColor: 'var(--il-navy)' }}
    >
      <div className="flex items-center gap-3">
        <div
          className="w-20 h-16 shrink-0 border flex items-center justify-center overflow-hidden bg-[#FFF1D6]"
          style={{ borderColor: 'var(--il-navy)' }}
        >
          {value ? (
            <img src={value} alt={label} className="w-full h-full object-contain" />
          ) : (
            <ImageIcon className="w-5 h-5 opacity-40" />
          )}
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-xs font-bold truncate" style={{ color: 'var(--il-navy)' }}>
            {label}
          </p>
          <div className="mt-1.5 flex flex-wrap gap-2">
            <label
              className="poly-btn px-3 py-1.5 text-[11px] font-bold inline-flex items-center gap-1 cursor-pointer"
              style={{ backgroundColor: 'var(--il-yellow)', color: 'var(--il-navy)' }}
            >
              <Upload className="w-3 h-3" />
              <span>{uploadingKey === key ? 'Memproses...' : 'Muat Naik'}</span>
              <input
                type="file"
                accept="image/*"
                className="hidden"
                disabled={uploadingKey !== null}
                onChange={(e) => handleUpload(key, e.target.files?.[0], onChange)}
              />
            </label>
          </div>
        </div>
      </div>
      <input
        type="text"
        value={value.startsWith('data:image/') ? '' : value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={
          value.startsWith('data:image/')
            ? 'Gambar dimuat naik (tampal URL https:// jika mahu ganti)'
            : 'https://... atau /assets/...'
        }
        className="w-full p-2 text-xs border bg-[#FFF1D6]"
        style={{ borderColor: 'rgba(7,23,47,0.3)' }}
      />
    </div>
  );

  const renderColorOverrideField = (
    label: string,
    value: string,
    fallback: string,
    onChange: (hex: string) => void
  ) => (
    <div className="flex items-center justify-between gap-3 p-3 border-2 bg-white" style={{ borderColor: 'var(--il-navy)' }}>
      <div className="min-w-0">
        <p className="text-xs font-bold" style={{ color: 'var(--il-navy)' }}>
          {label}
        </p>
        <p className="text-[11px] opacity-70">{value || `Ikut tema asal (${fallback})`}</p>
      </div>
      <div className="flex items-center gap-2 shrink-0">
        <input
          type="color"
          value={/^#[0-9a-fA-F]{6}$/.test(value) ? value : fallback}
          onChange={(e) => onChange(e.target.value)}
          className="w-9 h-9 border cursor-pointer"
          style={{ borderColor: 'var(--il-navy)' }}
        />
        {value && (
          <button
            type="button"
            onClick={() => onChange('')}
            className="text-[11px] font-bold underline"
            style={{ color: 'var(--il-red)' }}
          >
            Asal
          </button>
        )}
      </div>
    </div>
  );

  const headingMetaKey =
    target !== 'global' && target !== 'home' && target !== 'galeri' ? target : null;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      style={{ backgroundColor: 'rgba(6, 17, 38, 0.6)' }}
      onClick={onClose}
    >
      <aside
        role="dialog"
        aria-modal="true"
        aria-label={`Editor Halaman ${PAGE_LABELS[target]}`}
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-2xl h-full flex flex-col border-l-4 shadow-2xl animate-pop-in"
        style={{ backgroundColor: 'var(--il-cream)', borderColor: 'var(--il-navy)' }}
      >
        {/* Header */}
        <div
          className="px-5 py-4 flex items-center justify-between gap-3 border-b-2 shrink-0"
          style={{
            backgroundColor: 'var(--il-deep-navy)',
            borderColor: 'var(--il-yellow)',
            color: 'var(--il-white)',
          }}
        >
          <div>
            <p className="text-[11px] font-bold uppercase tracking-wider text-white/75">
              Mod Suntingan Pemilik (By Page)
            </p>
            <h2 className="font-display text-2xl sm:text-3xl uppercase leading-none" style={{ color: 'var(--il-yellow)' }}>
              Edit: {PAGE_LABELS[target]}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup editor"
            className="w-9 h-9 flex items-center justify-center border-2 bg-white text-[#07172F]"
            style={{ borderColor: 'var(--il-yellow)' }}
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Page Switcher Bar */}
        <div
          className="px-4 py-2.5 border-b-2 flex items-center gap-1.5 overflow-x-auto custom-scroll shrink-0"
          style={{ backgroundColor: 'var(--il-white)', borderColor: 'rgba(7,23,47,0.14)' }}
        >
          {ALL_PAGE_IDS.map((pid) => (
            <button
              key={pid}
              type="button"
              onClick={() => switchTarget(pid)}
              className="px-2.5 py-1.5 text-[11px] font-bold whitespace-nowrap shrink-0 border transition-colors"
              style={{
                backgroundColor: target === pid ? 'var(--il-red)' : 'var(--il-cream)',
                color: target === pid ? 'var(--il-white)' : 'var(--il-navy)',
                borderColor: 'var(--il-navy)',
              }}
            >
              {PAGE_LABELS[pid]}
            </button>
          ))}
          <button
            type="button"
            onClick={() => switchTarget('global')}
            className="px-2.5 py-1.5 text-[11px] font-bold whitespace-nowrap shrink-0 border flex items-center gap-1"
            style={{
              backgroundColor: target === 'global' ? 'var(--il-navy)' : 'var(--il-white)',
              color: target === 'global' ? 'var(--il-yellow)' : 'var(--il-navy)',
              borderColor: 'var(--il-navy)',
            }}
          >
            <Globe className="w-3 h-3" />
            Global
          </button>
        </div>

        {/* Tabs */}
        {!isGlobal && (
          <div
            className="grid grid-cols-4 border-b-2 shrink-0"
            style={{ backgroundColor: 'var(--il-cream)', borderColor: 'var(--il-navy)' }}
          >
            {(
              [
                { id: 'teks', label: 'Teks', icon: Type },
                { id: 'gambar', label: 'Gambar', icon: ImageIcon },
                { id: 'warna', label: 'Warna', icon: Palette },
                { id: 'kedudukan', label: 'Kedudukan', icon: Move },
              ] as const
            ).map(({ id, label, icon: Icon }) => {
              const active = tab === id;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => setTab(id)}
                  className="py-2.5 px-2 text-xs font-bold flex items-center justify-center gap-1.5 border-r last:border-r-0 transition-colors"
                  style={{
                    backgroundColor: active ? 'var(--il-yellow)' : 'transparent',
                    color: 'var(--il-navy)',
                    borderColor: 'rgba(7,23,47,0.18)',
                  }}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span>{label}</span>
                </button>
              );
            })}
          </div>
        )}

        {/* Status Messages */}
        {(errorMsg || successMsg) && (
          <div className="px-5 pt-3 shrink-0">
            {errorMsg && (
              <div className="p-3 text-xs font-bold border-2 bg-red-50 border-red-700 text-red-900 flex items-start gap-2">
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                <span>{errorMsg}</span>
              </div>
            )}
            {successMsg && (
              <div className="p-3 text-xs font-bold border-2 bg-green-50 border-green-700 text-green-900 flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
                <span>{successMsg}</span>
              </div>
            )}
          </div>
        )}

        {/* Scrollable Body */}
        <div className="flex-1 overflow-y-auto custom-scroll p-5 space-y-4">
          {/* ============ GLOBAL SETTINGS ============ */}
          {isGlobal && (
            <div className="space-y-5">
              <div className="p-4 border-2 bg-white space-y-3" style={{ borderColor: 'var(--il-navy)' }}>
                <h3 className="font-display text-xl uppercase" style={{ color: 'var(--il-navy)' }}>
                  Identiti & Jenama
                </h3>
                <label className="block text-xs font-bold">
                  Nama Jenama
                  <input
                    type="text"
                    value={draft.brandName}
                    onChange={(e) => setDraft({ ...draft, brandName: e.target.value })}
                    className="mt-1 w-full p-2 text-sm border-2 bg-white font-normal"
                    style={{ borderColor: 'var(--il-navy)' }}
                  />
                </label>
                <label className="block text-xs font-bold">
                  Baris Subjek Footer
                  <input
                    type="text"
                    value={draft.subjectLine}
                    onChange={(e) => setDraft({ ...draft, subjectLine: e.target.value })}
                    className="mt-1 w-full p-2 text-sm border-2 bg-white font-normal"
                    style={{ borderColor: 'var(--il-navy)' }}
                  />
                </label>
              </div>

              <div className="p-4 border-2 bg-white space-y-3" style={{ borderColor: 'var(--il-navy)' }}>
                <h3 className="font-display text-xl uppercase" style={{ color: 'var(--il-navy)' }}>
                  Label Menu Navigasi
                </h3>
                <div className="grid grid-cols-2 gap-2.5">
                  {(Object.keys(draft.navLabels) as (keyof NavLabels)[]).map((k) => (
                    <label key={k} className="block text-[11px] font-bold uppercase">
                      {k}
                      <input
                        type="text"
                        value={draft.navLabels[k]}
                        onChange={(e) =>
                          setDraft({
                            ...draft,
                            navLabels: { ...draft.navLabels, [k]: e.target.value },
                          })
                        }
                        className="mt-0.5 w-full p-2 text-xs border bg-white font-normal"
                        style={{ borderColor: 'var(--il-navy)' }}
                      />
                    </label>
                  ))}
                </div>
              </div>

              <div className="p-4 border-2 bg-white space-y-3" style={{ borderColor: 'var(--il-navy)' }}>
                <h3 className="font-display text-xl uppercase" style={{ color: 'var(--il-navy)' }}>
                  Palet Warna Global
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {THEME_COLOR_FIELDS.map(({ key, label }) => (
                    <div
                      key={key}
                      className="flex items-center justify-between gap-2 p-2 border"
                      style={{ borderColor: 'rgba(7,23,47,0.2)' }}
                    >
                      <span className="text-xs font-semibold">{label}</span>
                      <input
                        type="color"
                        value={draft.colors[key]}
                        onChange={(e) =>
                          setDraft({
                            ...draft,
                            colors: { ...draft.colors, [key]: e.target.value },
                          })
                        }
                        className="w-8 h-8 border cursor-pointer"
                      />
                    </div>
                  ))}
                </div>
              </div>

              <div className="space-y-2.5">
                <h3 className="font-display text-xl uppercase" style={{ color: 'var(--il-navy)' }}>
                  Imej Maskot & Latar Kongsi
                </h3>
                {renderImageControl('g-bg', 'Latar Belakang Hero', draft.images.heroBg, (v) =>
                  setDraft({ ...draft, images: { ...draft.images, heroBg: v } })
                )}
                {renderImageControl('g-mh', 'Maskot Hero', draft.images.mascotHero, (v) =>
                  setDraft({ ...draft, images: { ...draft.images, mascotHero: v } })
                )}
                {renderImageControl('g-mf', 'Maskot Depan', draft.images.mascotFront, (v) =>
                  setDraft({ ...draft, images: { ...draft.images, mascotFront: v } })
                )}
                {renderImageControl('g-mar', 'Maskot AR', draft.images.mascotAr, (v) =>
                  setDraft({ ...draft, images: { ...draft.images, mascotAr: v } })
                )}
              </div>
            </div>
          )}

          {/* ============ TAB: TEKS ============ */}
          {!isGlobal && tab === 'teks' && (
            <div className="space-y-4">
              {/* Common page header fields */}
              {headingMetaKey && (
                <div className="p-4 border-2 bg-white space-y-2.5" style={{ borderColor: 'var(--il-navy)' }}>
                  <p className="text-xs font-extrabold uppercase tracking-wider" style={{ color: 'var(--il-red)' }}>
                    Tajuk & Penerangan Halaman
                  </p>
                  <label className="block text-xs font-bold">
                    Label Atas (Eyebrow)
                    <input
                      type="text"
                      value={draft.pageHeadings[headingMetaKey].eyebrow}
                      onChange={(e) =>
                        setDraft({
                          ...draft,
                          pageHeadings: {
                            ...draft.pageHeadings,
                            [headingMetaKey]: {
                              ...draft.pageHeadings[headingMetaKey],
                              eyebrow: e.target.value,
                            },
                          },
                        })
                      }
                      className="mt-1 w-full p-2 text-xs border-2 bg-white font-normal"
                      style={{ borderColor: 'var(--il-navy)' }}
                    />
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    <label className="block text-xs font-bold">
                      Tajuk Utama (Bahagian 1)
                      <input
                        type="text"
                        value={draft.pageHeadings[headingMetaKey].titlePrefix}
                        onChange={(e) =>
                          setDraft({
                            ...draft,
                            pageHeadings: {
                              ...draft.pageHeadings,
                              [headingMetaKey]: {
                                ...draft.pageHeadings[headingMetaKey],
                                titlePrefix: e.target.value,
                              },
                            },
                          })
                        }
                        className="mt-1 w-full p-2 text-xs border-2 bg-white font-normal"
                        style={{ borderColor: 'var(--il-navy)' }}
                      />
                    </label>
                    <label className="block text-xs font-bold">
                      Tajuk Serlahan (Bahagian 2)
                      <input
                        type="text"
                        value={draft.pageHeadings[headingMetaKey].titleHighlight}
                        onChange={(e) =>
                          setDraft({
                            ...draft,
                            pageHeadings: {
                              ...draft.pageHeadings,
                              [headingMetaKey]: {
                                ...draft.pageHeadings[headingMetaKey],
                                titleHighlight: e.target.value,
                              },
                            },
                          })
                        }
                        className="mt-1 w-full p-2 text-xs border-2 bg-white font-normal"
                        style={{ borderColor: 'var(--il-navy)' }}
                      />
                    </label>
                  </div>
                  <label className="block text-xs font-bold">
                    Subtajuk / Penerangan
                    <textarea
                      rows={2}
                      value={draft.pageHeadings[headingMetaKey].description}
                      onChange={(e) =>
                        setDraft({
                          ...draft,
                          pageHeadings: {
                            ...draft.pageHeadings,
                            [headingMetaKey]: {
                              ...draft.pageHeadings[headingMetaKey],
                              description: e.target.value,
                            },
                          },
                        })
                      }
                      className="mt-1 w-full p-2 text-xs border-2 bg-white font-normal"
                      style={{ borderColor: 'var(--il-navy)' }}
                    />
                  </label>
                </div>
              )}

              {/* HOME */}
              {target === 'home' && (
                <div className="p-4 border-2 bg-white space-y-3" style={{ borderColor: 'var(--il-navy)' }}>
                  <p className="text-xs font-extrabold uppercase" style={{ color: 'var(--il-red)' }}>
                    Teks Utama Hero
                  </p>
                  <div className="grid grid-cols-2 gap-2">
                    <label className="block text-xs font-bold">
                      Baris Tajuk Atas
                      <input
                        type="text"
                        value={draft.hero.titleTop}
                        onChange={(e) => setDraft({ ...draft, hero: { ...draft.hero, titleTop: e.target.value } })}
                        className="mt-1 w-full p-2 text-xs border-2 bg-white font-normal"
                        style={{ borderColor: 'var(--il-navy)' }}
                      />
                    </label>
                    <label className="block text-xs font-bold">
                      Baris Tajuk Oren
                      <input
                        type="text"
                        value={draft.hero.titleHighlight}
                        onChange={(e) =>
                          setDraft({ ...draft, hero: { ...draft.hero, titleHighlight: e.target.value } })
                        }
                        className="mt-1 w-full p-2 text-xs border-2 bg-white font-normal"
                        style={{ borderColor: 'var(--il-navy)' }}
                      />
                    </label>
                  </div>
                  <label className="block text-xs font-bold">
                    Subtajuk
                    <input
                      type="text"
                      value={draft.hero.subtitle}
                      onChange={(e) => setDraft({ ...draft, hero: { ...draft.hero, subtitle: e.target.value } })}
                      className="mt-1 w-full p-2 text-xs border-2 bg-white font-normal"
                      style={{ borderColor: 'var(--il-navy)' }}
                    />
                  </label>
                  <label className="block text-xs font-bold">
                    Penerangan
                    <textarea
                      rows={3}
                      value={draft.hero.description}
                      onChange={(e) =>
                        setDraft({ ...draft, hero: { ...draft.hero, description: e.target.value } })
                      }
                      className="mt-1 w-full p-2 text-xs border-2 bg-white font-normal"
                      style={{ borderColor: 'var(--il-navy)' }}
                    />
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    <label className="block text-xs font-bold">
                      Teks Butang Utama
                      <input
                        type="text"
                        value={draft.hero.ctaLabel}
                        onChange={(e) => setDraft({ ...draft, hero: { ...draft.hero, ctaLabel: e.target.value } })}
                        className="mt-1 w-full p-2 text-xs border-2 bg-white font-normal"
                        style={{ borderColor: 'var(--il-navy)' }}
                      />
                    </label>
                    <label className="block text-xs font-bold">
                      Teks Butang Kedua
                      <input
                        type="text"
                        value={draft.hero.secondaryCtaLabel}
                        onChange={(e) =>
                          setDraft({ ...draft, hero: { ...draft.hero, secondaryCtaLabel: e.target.value } })
                        }
                        className="mt-1 w-full p-2 text-xs border-2 bg-white font-normal"
                        style={{ borderColor: 'var(--il-navy)' }}
                      />
                    </label>
                  </div>
                </div>
              )}

              {/* MENU */}
              {target === 'menu' && (
                <div className="space-y-3">
                  {draft.menuItems.map((item, idx) => (
                    <div key={item.id} className="p-3.5 border-2 bg-white space-y-2" style={{ borderColor: 'var(--il-navy)' }}>
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-extrabold" style={{ color: 'var(--il-red)' }}>
                          Kad {item.num}
                        </span>
                        {renderReorderBtns(idx, draft.menuItems.length, (d) =>
                          setDraft({ ...draft, menuItems: moveItem(draft.menuItems, idx, d) })
                        )}
                      </div>
                      <input
                        type="text"
                        value={item.title}
                        onChange={(e) => {
                          const next = [...draft.menuItems];
                          next[idx] = { ...next[idx], title: e.target.value };
                          setDraft({ ...draft, menuItems: next });
                        }}
                        className="w-full p-2 text-xs border font-bold"
                        style={{ borderColor: 'var(--il-navy)' }}
                      />
                      <textarea
                        rows={2}
                        value={item.desc}
                        onChange={(e) => {
                          const next = [...draft.menuItems];
                          next[idx] = { ...next[idx], desc: e.target.value };
                          setDraft({ ...draft, menuItems: next });
                        }}
                        className="w-full p-2 text-xs border"
                        style={{ borderColor: 'rgba(7,23,47,0.3)' }}
                      />
                    </div>
                  ))}
                </div>
              )}

              {/* KENALI */}
              {target === 'kenali' && (
                <div className="space-y-4">
                  <div className="p-4 border-2 bg-white space-y-2" style={{ borderColor: 'var(--il-navy)' }}>
                    <p className="text-xs font-extrabold uppercase" style={{ color: 'var(--il-red)' }}>
                      A. Definisi
                    </p>
                    <input
                      type="text"
                      value={draft.kenali.definitionTitle}
                      onChange={(e) =>
                        setDraft({ ...draft, kenali: { ...draft.kenali, definitionTitle: e.target.value } })
                      }
                      className="w-full p-2 text-xs border-2 font-bold"
                      style={{ borderColor: 'var(--il-navy)' }}
                    />
                    <textarea
                      rows={4}
                      value={draft.kenali.definitionText}
                      onChange={(e) =>
                        setDraft({ ...draft, kenali: { ...draft.kenali, definitionText: e.target.value } })
                      }
                      className="w-full p-2 text-xs border-2"
                      style={{ borderColor: 'var(--il-navy)' }}
                    />
                  </div>
                  <div className="space-y-2">
                    <p className="text-xs font-extrabold uppercase" style={{ color: 'var(--il-blue)' }}>
                      B. Kad Fungsi ({draft.kenali.functions.length})
                    </p>
                    {draft.kenali.functions.map((fn, idx) => (
                      <div key={fn.id} className="p-3 border-2 bg-white space-y-1.5" style={{ borderColor: 'var(--il-navy)' }}>
                        <input
                          type="text"
                          value={fn.title}
                          onChange={(e) => {
                            const next = [...draft.kenali.functions];
                            next[idx] = { ...next[idx], title: e.target.value };
                            setDraft({ ...draft, kenali: { ...draft.kenali, functions: next } });
                          }}
                          className="w-full p-1.5 text-xs border font-bold"
                        />
                        <textarea
                          rows={2}
                          value={fn.description}
                          onChange={(e) => {
                            const next = [...draft.kenali.functions];
                            next[idx] = { ...next[idx], description: e.target.value };
                            setDraft({ ...draft, kenali: { ...draft.kenali, functions: next } });
                          }}
                          className="w-full p-1.5 text-xs border"
                        />
                      </div>
                    ))}
                  </div>
                  <div className="space-y-2">
                    <p className="text-xs font-extrabold uppercase" style={{ color: 'var(--il-blue)' }}>
                      D & E. Jenis & Contoh Ilustrasi
                    </p>
                    {draft.kenali.types.map((tp, idx) => (
                      <div key={tp.id} className="p-3 border-2 bg-white space-y-1.5" style={{ borderColor: 'var(--il-navy)' }}>
                        <div className="grid grid-cols-2 gap-2">
                          <input
                            type="text"
                            value={tp.title}
                            onChange={(e) => {
                              const next = [...draft.kenali.types];
                              next[idx] = { ...next[idx], title: e.target.value };
                              setDraft({ ...draft, kenali: { ...draft.kenali, types: next } });
                            }}
                            className="p-1.5 text-xs border font-bold"
                          />
                          <input
                            type="text"
                            value={tp.category}
                            onChange={(e) => {
                              const next = [...draft.kenali.types];
                              next[idx] = { ...next[idx], category: e.target.value };
                              setDraft({ ...draft, kenali: { ...draft.kenali, types: next } });
                            }}
                            className="p-1.5 text-xs border"
                          />
                        </div>
                        <textarea
                          rows={2}
                          value={tp.summary}
                          onChange={(e) => {
                            const next = [...draft.kenali.types];
                            next[idx] = { ...next[idx], summary: e.target.value };
                            setDraft({ ...draft, kenali: { ...draft.kenali, types: next } });
                          }}
                          className="w-full p-1.5 text-xs border"
                        />
                        <textarea
                          rows={2}
                          value={tp.exampleNote}
                          onChange={(e) => {
                            const next = [...draft.kenali.types];
                            next[idx] = { ...next[idx], exampleNote: e.target.value };
                            setDraft({ ...draft, kenali: { ...draft.kenali, types: next } });
                          }}
                          className="w-full p-1.5 text-xs border"
                        />
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* PEMBELAJARAN */}
              {target === 'pembelajaran' && (
                <div className="space-y-3">
                  {draft.learningTopics.map((topic, idx) => (
                    <div key={topic.id} className="p-3.5 border-2 bg-white space-y-2" style={{ borderColor: 'var(--il-navy)' }}>
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-extrabold" style={{ color: 'var(--il-red)' }}>
                          Topik {topic.number}
                        </span>
                        {renderReorderBtns(idx, draft.learningTopics.length, (d) =>
                          setDraft({ ...draft, learningTopics: moveItem(draft.learningTopics, idx, d) })
                        )}
                      </div>
                      <input
                        type="text"
                        value={topic.title}
                        onChange={(e) => {
                          const next = [...draft.learningTopics];
                          next[idx] = { ...next[idx], title: e.target.value };
                          setDraft({ ...draft, learningTopics: next });
                        }}
                        className="w-full p-2 text-xs border font-bold"
                      />
                      <textarea
                        rows={2}
                        value={topic.summary}
                        onChange={(e) => {
                          const next = [...draft.learningTopics];
                          next[idx] = { ...next[idx], summary: e.target.value };
                          setDraft({ ...draft, learningTopics: next });
                        }}
                        className="w-full p-2 text-xs border"
                      />
                      <textarea
                        rows={3}
                        value={topic.detail}
                        onChange={(e) => {
                          const next = [...draft.learningTopics];
                          next[idx] = { ...next[idx], detail: e.target.value };
                          setDraft({ ...draft, learningTopics: next });
                        }}
                        className="w-full p-2 text-xs border"
                      />
                      <label className="block text-[11px] font-bold">
                        Isi Penting (satu baris per poin)
                        <textarea
                          rows={3}
                          value={topic.keyPoints.join('\n')}
                          onChange={(e) => {
                            const next = [...draft.learningTopics];
                            next[idx] = {
                              ...next[idx],
                              keyPoints: e.target.value.split('\n').filter((line) => line.trim()),
                            };
                            setDraft({ ...draft, learningTopics: next });
                          }}
                          className="mt-1 w-full p-2 text-xs border font-normal"
                        />
                      </label>
                    </div>
                  ))}
                </div>
              )}

              {/* TUTORIAL */}
              {target === 'tutorial' && (
                <div className="space-y-3">
                  <div className="p-4 border-2 bg-white space-y-2.5" style={{ borderColor: 'var(--il-navy)' }}>
                    <label className="block text-xs font-bold">
                      Pautan Aplikasi AR (Pilihan — https://...)
                      <input
                        type="url"
                        value={draft.arAppLinkPlaceholder}
                        onChange={(e) => setDraft({ ...draft, arAppLinkPlaceholder: e.target.value })}
                        placeholder="https://..."
                        className="mt-1 w-full p-2 text-xs border-2 font-normal"
                        style={{ borderColor: 'var(--il-navy)' }}
                      />
                    </label>
                    <label className="block text-xs font-bold">
                      Nota Penting Kit AR
                      <textarea
                        rows={2}
                        value={draft.arMarkerNote}
                        onChange={(e) => setDraft({ ...draft, arMarkerNote: e.target.value })}
                        className="mt-1 w-full p-2 text-xs border-2 font-normal"
                        style={{ borderColor: 'var(--il-navy)' }}
                      />
                    </label>
                  </div>
                  {draft.tutorialSteps.map((s, idx) => (
                    <div key={s.id} className="p-3.5 border-2 bg-white space-y-2" style={{ borderColor: 'var(--il-navy)' }}>
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-extrabold" style={{ color: 'var(--il-red)' }}>
                          {s.stepNumber}
                        </span>
                        {renderReorderBtns(idx, draft.tutorialSteps.length, (d) =>
                          setDraft({ ...draft, tutorialSteps: moveItem(draft.tutorialSteps, idx, d) })
                        )}
                      </div>
                      <input
                        type="text"
                        value={s.title}
                        onChange={(e) => {
                          const next = [...draft.tutorialSteps];
                          next[idx] = { ...next[idx], title: e.target.value };
                          setDraft({ ...draft, tutorialSteps: next });
                        }}
                        className="w-full p-2 text-xs border font-bold"
                      />
                      <textarea
                        rows={2}
                        value={s.summary}
                        onChange={(e) => {
                          const next = [...draft.tutorialSteps];
                          next[idx] = { ...next[idx], summary: e.target.value };
                          setDraft({ ...draft, tutorialSteps: next });
                        }}
                        className="w-full p-2 text-xs border"
                      />
                      <label className="block text-[11px] font-bold">
                        Arahan (satu baris per langkah)
                        <textarea
                          rows={3}
                          value={s.instructions.join('\n')}
                          onChange={(e) => {
                            const next = [...draft.tutorialSteps];
                            next[idx] = {
                              ...next[idx],
                              instructions: e.target.value.split('\n').filter((line) => line.trim()),
                            };
                            setDraft({ ...draft, tutorialSteps: next });
                          }}
                          className="mt-1 w-full p-2 text-xs border font-normal"
                        />
                      </label>
                      <input
                        type="text"
                        value={s.tip}
                        onChange={(e) => {
                          const next = [...draft.tutorialSteps];
                          next[idx] = { ...next[idx], tip: e.target.value };
                          setDraft({ ...draft, tutorialSteps: next });
                        }}
                        placeholder="Tip Penjaga Geometri"
                        className="w-full p-2 text-xs border"
                      />
                    </div>
                  ))}
                </div>
              )}

              {/* KUIZ */}
              {target === 'kuiz' && (
                <div className="space-y-3">
                  {draft.quizQuestions.map((q, idx) => (
                    <div key={q.id} className="p-3.5 border-2 bg-white space-y-2" style={{ borderColor: 'var(--il-navy)' }}>
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-extrabold" style={{ color: 'var(--il-red)' }}>
                          Soalan {idx + 1}
                        </span>
                        <div className="flex items-center gap-1">
                          {renderReorderBtns(idx, draft.quizQuestions.length, (d) =>
                            setDraft({ ...draft, quizQuestions: moveItem(draft.quizQuestions, idx, d) })
                          )}
                          <button
                            type="button"
                            onClick={() =>
                              setDraft({
                                ...draft,
                                quizQuestions: draft.quizQuestions.filter((_, i) => i !== idx),
                              })
                            }
                            className="p-1.5 text-red-700 hover:bg-red-50"
                            title="Padam soalan"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                      <textarea
                        rows={2}
                        value={q.question}
                        onChange={(e) => {
                          const next = [...draft.quizQuestions];
                          next[idx] = { ...next[idx], question: e.target.value };
                          setDraft({ ...draft, quizQuestions: next });
                        }}
                        className="w-full p-2 text-xs border font-bold"
                      />
                      <div className="space-y-1">
                        {q.options.map((opt, optIdx) => (
                          <div key={optIdx} className="flex items-center gap-2">
                            <input
                              type="radio"
                              name={`q-correct-${q.id}`}
                              checked={q.correctIndex === optIdx}
                              onChange={() => {
                                const next = [...draft.quizQuestions];
                                next[idx] = { ...next[idx], correctIndex: optIdx };
                                setDraft({ ...draft, quizQuestions: next });
                              }}
                            />
                            <input
                              type="text"
                              value={opt}
                              onChange={(e) => {
                                const next = [...draft.quizQuestions];
                                const opts = [...next[idx].options];
                                opts[optIdx] = e.target.value;
                                next[idx] = { ...next[idx], options: opts };
                                setDraft({ ...draft, quizQuestions: next });
                              }}
                              className="flex-1 p-1.5 text-xs border"
                            />
                          </div>
                        ))}
                      </div>
                      <input
                        type="text"
                        value={q.explanation}
                        onChange={(e) => {
                          const next = [...draft.quizQuestions];
                          next[idx] = { ...next[idx], explanation: e.target.value };
                          setDraft({ ...draft, quizQuestions: next });
                        }}
                        placeholder="Penerangan jawapan"
                        className="w-full p-1.5 text-xs border"
                      />
                    </div>
                  ))}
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
                            explanation: 'Penerangan ringkas jawapan.',
                          },
                        ],
                      })
                    }
                    className="poly-btn px-4 py-2 text-xs font-bold flex items-center gap-1.5"
                    style={{ backgroundColor: 'var(--il-yellow)', color: 'var(--il-navy)' }}
                  >
                    <Plus className="w-3.5 h-3.5" />
                    Tambah Soalan Kuiz
                  </button>
                </div>
              )}

              {/* GALERI */}
              {target === 'galeri' && (
                <div className="space-y-3">
                  <div className="p-4 border-2 bg-white space-y-2" style={{ borderColor: 'var(--il-navy)' }}>
                    <label className="block text-xs font-bold">
                      Label Atas
                      <input
                        type="text"
                        value={draft.galleryEyebrow}
                        onChange={(e) => setDraft({ ...draft, galleryEyebrow: e.target.value })}
                        className="mt-1 w-full p-2 text-xs border-2 font-normal"
                        style={{ borderColor: 'var(--il-navy)' }}
                      />
                    </label>
                    <label className="block text-xs font-bold">
                      Tajuk Galeri
                      <input
                        type="text"
                        value={draft.galleryTitle}
                        onChange={(e) => setDraft({ ...draft, galleryTitle: e.target.value })}
                        className="mt-1 w-full p-2 text-xs border-2 font-normal"
                        style={{ borderColor: 'var(--il-navy)' }}
                      />
                    </label>
                    <label className="block text-xs font-bold">
                      Penerangan Galeri
                      <input
                        type="text"
                        value={draft.galleryDescription}
                        onChange={(e) => setDraft({ ...draft, galleryDescription: e.target.value })}
                        className="mt-1 w-full p-2 text-xs border-2 font-normal"
                        style={{ borderColor: 'var(--il-navy)' }}
                      />
                    </label>
                  </div>
                  {draft.galleryItems.map((item, idx) => (
                    <div key={item.id} className="p-3 border-2 bg-white space-y-1.5" style={{ borderColor: 'var(--il-navy)' }}>
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-extrabold" style={{ color: 'var(--il-red)' }}>
                          Karya #{idx + 1}
                        </span>
                        <div className="flex items-center gap-1">
                          {renderReorderBtns(idx, draft.galleryItems.length, (d) =>
                            setDraft({ ...draft, galleryItems: moveItem(draft.galleryItems, idx, d) })
                          )}
                          <button
                            type="button"
                            onClick={() =>
                              setDraft({
                                ...draft,
                                galleryItems: draft.galleryItems.filter((_, i) => i !== idx),
                              })
                            }
                            className="p-1.5 text-red-700 hover:bg-red-50"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                      <input
                        type="text"
                        value={item.title}
                        onChange={(e) => {
                          const next = [...draft.galleryItems];
                          next[idx] = { ...next[idx], title: e.target.value };
                          setDraft({ ...draft, galleryItems: next });
                        }}
                        className="w-full p-1.5 text-xs border font-bold"
                      />
                      <div className="grid grid-cols-2 gap-2">
                        <input
                          type="text"
                          value={item.category}
                          onChange={(e) => {
                            const next = [...draft.galleryItems];
                            next[idx] = { ...next[idx], category: e.target.value };
                            setDraft({ ...draft, galleryItems: next });
                          }}
                          className="p-1.5 text-xs border"
                        />
                        <input
                          type="text"
                          value={item.artist}
                          onChange={(e) => {
                            const next = [...draft.galleryItems];
                            next[idx] = { ...next[idx], artist: e.target.value };
                            setDraft({ ...draft, galleryItems: next });
                          }}
                          className="p-1.5 text-xs border"
                        />
                      </div>
                      <textarea
                        rows={2}
                        value={item.description}
                        onChange={(e) => {
                          const next = [...draft.galleryItems];
                          next[idx] = { ...next[idx], description: e.target.value };
                          setDraft({ ...draft, galleryItems: next });
                        }}
                        className="w-full p-1.5 text-xs border"
                      />
                    </div>
                  ))}
                  <button
                    type="button"
                    onClick={() =>
                      setDraft({
                        ...draft,
                        galleryItems: [
                          ...draft.galleryItems,
                          {
                            id: `gal-${Date.now()}`,
                            title: 'Karya Ilustrasi Baharu',
                            category: 'Karya Murid',
                            artist: 'ILUSTRIA',
                            description: 'Penerangan ringkas karya.',
                            imageUrl: draft.images.mascotBust,
                            span: 'normal',
                            accent: 'blue',
                          },
                        ],
                      })
                    }
                    className="poly-btn px-4 py-2 text-xs font-bold flex items-center gap-1.5"
                    style={{ backgroundColor: 'var(--il-yellow)', color: 'var(--il-navy)' }}
                  >
                    <Plus className="w-3.5 h-3.5" />
                    Tambah Karya Galeri
                  </button>
                </div>
              )}

              {/* TENTANG */}
              {target === 'tentang' && (
                <div className="p-4 border-2 bg-white space-y-2.5" style={{ borderColor: 'var(--il-navy)' }}>
                  <label className="block text-xs font-bold">
                    Nama Pembangun
                    <input
                      type="text"
                      value={draft.about.developerName}
                      onChange={(e) =>
                        setDraft({ ...draft, about: { ...draft.about, developerName: e.target.value } })
                      }
                      className="mt-1 w-full p-2 text-xs border-2 font-normal"
                      style={{ borderColor: 'var(--il-navy)' }}
                    />
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    <label className="block text-xs font-bold">
                      Institusi
                      <input
                        type="text"
                        value={draft.about.institution}
                        onChange={(e) =>
                          setDraft({ ...draft, about: { ...draft.about, institution: e.target.value } })
                        }
                        className="mt-1 w-full p-2 text-xs border-2 font-normal"
                        style={{ borderColor: 'var(--il-navy)' }}
                      />
                    </label>
                    <label className="block text-xs font-bold">
                      Program
                      <input
                        type="text"
                        value={draft.about.program}
                        onChange={(e) =>
                          setDraft({ ...draft, about: { ...draft.about, program: e.target.value } })
                        }
                        className="mt-1 w-full p-2 text-xs border-2 font-normal"
                        style={{ borderColor: 'var(--il-navy)' }}
                      />
                    </label>
                  </div>
                  <label className="block text-xs font-bold">
                    Pensyarah Pembimbing
                    <input
                      type="text"
                      value={draft.about.supervisor}
                      onChange={(e) =>
                        setDraft({ ...draft, about: { ...draft.about, supervisor: e.target.value } })
                      }
                      className="mt-1 w-full p-2 text-xs border-2 font-normal"
                      style={{ borderColor: 'var(--il-navy)' }}
                    />
                  </label>
                  <label className="block text-xs font-bold">
                    Penglibatan Seni
                    <textarea
                      rows={3}
                      value={draft.about.artInvolvement}
                      onChange={(e) =>
                        setDraft({ ...draft, about: { ...draft.about, artInvolvement: e.target.value } })
                      }
                      className="mt-1 w-full p-2 text-xs border-2 font-normal"
                      style={{ borderColor: 'var(--il-navy)' }}
                    />
                  </label>
                  <label className="block text-xs font-bold">
                    Falsafah Seni
                    <textarea
                      rows={3}
                      value={draft.about.artPhilosophy}
                      onChange={(e) =>
                        setDraft({ ...draft, about: { ...draft.about, artPhilosophy: e.target.value } })
                      }
                      className="mt-1 w-full p-2 text-xs border-2 font-normal"
                      style={{ borderColor: 'var(--il-navy)' }}
                    />
                  </label>
                  <label className="block text-xs font-bold">
                    Inspirasi Seni
                    <textarea
                      rows={3}
                      value={draft.about.artInspiration}
                      onChange={(e) =>
                        setDraft({ ...draft, about: { ...draft.about, artInspiration: e.target.value } })
                      }
                      className="mt-1 w-full p-2 text-xs border-2 font-normal"
                      style={{ borderColor: 'var(--il-navy)' }}
                    />
                  </label>
                  <label className="block text-xs font-bold">
                    Tujuan Pembangunan
                    <textarea
                      rows={2}
                      value={draft.about.purpose}
                      onChange={(e) =>
                        setDraft({ ...draft, about: { ...draft.about, purpose: e.target.value } })
                      }
                      className="mt-1 w-full p-2 text-xs border-2 font-normal"
                      style={{ borderColor: 'var(--il-navy)' }}
                    />
                  </label>
                  <label className="block text-xs font-bold">
                    Penghargaan
                    <textarea
                      rows={2}
                      value={draft.about.acknowledgement}
                      onChange={(e) =>
                        setDraft({ ...draft, about: { ...draft.about, acknowledgement: e.target.value } })
                      }
                      className="mt-1 w-full p-2 text-xs border-2 font-normal"
                      style={{ borderColor: 'var(--il-navy)' }}
                    />
                  </label>
                </div>
              )}
            </div>
          )}

          {/* ============ TAB: GAMBAR ============ */}
          {!isGlobal && tab === 'gambar' && (
            <div className="space-y-3">
              {target === 'home' && (
                <>
                  {renderImageControl('h-bg', 'Gambar Latar Hero', draft.images.heroBg, (v) =>
                    setDraft({ ...draft, images: { ...draft.images, heroBg: v } })
                  )}
                  {renderImageControl('h-mascot', 'Gambar Maskot Hero', draft.images.mascotHero, (v) =>
                    setDraft({ ...draft, images: { ...draft.images, mascotHero: v } })
                  )}
                </>
              )}
              {target === 'menu' &&
                renderImageControl('m-bust', 'Maskot Halaman Menu', draft.images.mascotBust, (v) =>
                  setDraft({ ...draft, images: { ...draft.images, mascotBust: v } })
                )}
              {target === 'kenali' && (
                <>
                  {renderImageControl('k-mascot', 'Maskot Kenali Ilustrasi', draft.images.mascotFront, (v) =>
                    setDraft({ ...draft, images: { ...draft.images, mascotFront: v } })
                  )}
                  {draft.kenali.types.map((tp, idx) =>
                    renderImageControl(`k-type-${tp.id}`, tp.title, tp.imageUrl, (v) => {
                      const next = [...draft.kenali.types];
                      next[idx] = { ...next[idx], imageUrl: v };
                      setDraft({ ...draft, kenali: { ...draft.kenali, types: next } });
                    })
                  )}
                </>
              )}
              {target === 'pembelajaran' && (
                <>
                  {renderImageControl('p-mascot', 'Maskot Pembelajaran', draft.images.mascotAlert, (v) =>
                    setDraft({ ...draft, images: { ...draft.images, mascotAlert: v } })
                  )}
                  {draft.learningTopics.map((tp, idx) =>
                    renderImageControl(`p-top-${tp.id}`, `Topik ${tp.number}: ${tp.title}`, tp.imageUrl || '', (v) => {
                      const next = [...draft.learningTopics];
                      next[idx] = { ...next[idx], imageUrl: v };
                      setDraft({ ...draft, learningTopics: next });
                    })
                  )}
                </>
              )}
              {target === 'tutorial' && (
                <>
                  {renderImageControl('t-mascot', 'Maskot Tutorial AR', draft.images.mascotAr, (v) =>
                    setDraft({ ...draft, images: { ...draft.images, mascotAr: v } })
                  )}
                  {draft.tutorialSteps.map((s, idx) =>
                    renderImageControl(`t-step-${s.id}`, `${s.stepNumber}: ${s.title}`, s.imageUrl, (v) => {
                      const next = [...draft.tutorialSteps];
                      next[idx] = { ...next[idx], imageUrl: v };
                      setDraft({ ...draft, tutorialSteps: next });
                    })
                  )}
                </>
              )}
              {target === 'galeri' &&
                draft.galleryItems.map((item, idx) =>
                  renderImageControl(`gal-${item.id}`, item.title, item.imageUrl, (v) => {
                    const next = [...draft.galleryItems];
                    next[idx] = { ...next[idx], imageUrl: v };
                    setDraft({ ...draft, galleryItems: next });
                  })
                )}
              {target === 'tentang' && (
                <>
                  {renderImageControl('ab-profile', 'Foto Profil Utama', draft.about.profilePhoto, (v) =>
                    setDraft({ ...draft, about: { ...draft.about, profilePhoto: v } })
                  )}
                  {draft.about.galleryPhotos.map((ph, idx) =>
                    renderImageControl(`ab-ph-${ph.id}`, `Foto Momen ${idx + 1}`, ph.imageUrl, (v) => {
                      const next = [...draft.about.galleryPhotos];
                      next[idx] = { ...next[idx], imageUrl: v };
                      setDraft({ ...draft, about: { ...draft.about, galleryPhotos: next } });
                    })
                  )}
                </>
              )}
              {target === 'kuiz' && (
                <div className="p-4 border-2 bg-white text-xs leading-relaxed" style={{ borderColor: 'var(--il-navy)' }}>
                  Halaman ini menggunakan maskot kongsi ILUSTRIA. Tukar gambar maskot di tab <strong>Global</strong> atau ubah teks & susunan di tab <strong>Teks</strong> dan <strong>Kedudukan</strong>.
                </div>
              )}
              <p className="text-[11px] leading-relaxed opacity-80">
                Gambar yang dimuat naik akan dimampatkan secara automatik supaya kekal pantas dimuatkan oleh semua pelawat.
              </p>
            </div>
          )}

          {/* ============ TAB: WARNA ============ */}
          {!isGlobal && tab === 'warna' && (
            <div className="space-y-3">
              <p className="text-xs leading-relaxed" style={{ color: 'var(--il-navy)' }}>
                Tukar warna khas untuk halaman <strong>{PAGE_LABELS[target]}</strong> sahaja tanpa mengubah halaman lain.
              </p>
              {renderColorOverrideField(
                'Warna Latar Halaman',
                currentStyle.bgColor,
                draft.colors.cream,
                (v) => updateStyle({ bgColor: v })
              )}
              {renderColorOverrideField(
                'Warna Tajuk Utama',
                currentStyle.headingColor,
                draft.colors.navy,
                (v) => updateStyle({ headingColor: v })
              )}
              {renderColorOverrideField(
                'Warna Aksen / Serlahan',
                currentStyle.accentColor,
                draft.colors.red,
                (v) => updateStyle({ accentColor: v })
              )}
              {renderColorOverrideField(
                'Warna Teks Badan',
                currentStyle.textColor,
                draft.colors.text,
                (v) => updateStyle({ textColor: v })
              )}
            </div>
          )}

          {/* ============ TAB: KEDUDUKAN ============ */}
          {!isGlobal && tab === 'kedudukan' && (
            <div className="space-y-4">
              {/* Hero layout options */}
              {target === 'home' && (
                <div className="p-4 border-2 bg-white space-y-3" style={{ borderColor: 'var(--il-navy)' }}>
                  <p className="text-xs font-extrabold uppercase" style={{ color: 'var(--il-red)' }}>
                    Susun Atur Hero
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                    {(
                      [
                        { id: 'text-left', label: 'Teks Kiri · Maskot Kanan' },
                        { id: 'mascot-left', label: 'Maskot Kiri · Teks Kanan' },
                        { id: 'centered', label: 'Tengah (Centered)' },
                      ] as const
                    ).map((opt) => (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => updateStyle({ heroLayout: opt.id })}
                        className="p-2.5 text-xs font-bold border-2"
                        style={{
                          backgroundColor:
                            currentStyle.heroLayout === opt.id ? 'var(--il-navy)' : 'var(--il-cream)',
                          color:
                            currentStyle.heroLayout === opt.id ? 'var(--il-yellow)' : 'var(--il-navy)',
                          borderColor: 'var(--il-navy)',
                        }}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                  <label className="block text-xs font-bold">
                    Saiz Maskot Hero: {Math.round(currentStyle.mascotScale * 100)}%
                    <input
                      type="range"
                      min={0.7}
                      max={1.3}
                      step={0.05}
                      value={currentStyle.mascotScale}
                      onChange={(e) => updateStyle({ mascotScale: Number(e.target.value) })}
                      className="mt-1 w-full accent-[#D71935]"
                    />
                  </label>
                  <label className="block text-xs font-bold">
                    Kedudukan Menegak Maskot: {currentStyle.mascotOffsetY}px
                    <input
                      type="range"
                      min={-60}
                      max={60}
                      step={5}
                      value={currentStyle.mascotOffsetY}
                      onChange={(e) => updateStyle({ mascotOffsetY: Number(e.target.value) })}
                      className="mt-1 w-full accent-[#168DE2]"
                    />
                  </label>
                </div>
              )}

              {/* Text alignment */}
              <div className="p-4 border-2 bg-white space-y-2.5" style={{ borderColor: 'var(--il-navy)' }}>
                <p className="text-xs font-extrabold uppercase" style={{ color: 'var(--il-red)' }}>
                  Penjajaran Teks
                </p>
                <div className="grid grid-cols-3 gap-2">
                  {(
                    [
                      { id: 'left', label: 'Kiri' },
                      { id: 'center', label: 'Tengah' },
                      { id: 'right', label: 'Kanan' },
                    ] as const
                  ).map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => updateStyle({ textAlign: opt.id })}
                      className="py-2 text-xs font-bold border-2"
                      style={{
                        backgroundColor:
                          currentStyle.textAlign === opt.id ? 'var(--il-blue)' : 'var(--il-cream)',
                        color:
                          currentStyle.textAlign === opt.id ? 'var(--il-white)' : 'var(--il-navy)',
                        borderColor: 'var(--il-navy)',
                      }}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Media side */}
              {(target === 'kenali' ||
                target === 'pembelajaran' ||
                target === 'tutorial' ||
                target === 'tentang' ||
                target === 'menu') && (
                <div className="p-4 border-2 bg-white space-y-2.5" style={{ borderColor: 'var(--il-navy)' }}>
                  <p className="text-xs font-extrabold uppercase" style={{ color: 'var(--il-red)' }}>
                    Kedudukan Gambar / Maskot
                  </p>
                  <div className="grid grid-cols-3 gap-2">
                    {(
                      [
                        { id: 'left', label: 'Kiri' },
                        { id: 'right', label: 'Kanan' },
                        { id: 'top', label: 'Atas' },
                      ] as const
                    ).map((opt) => (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => updateStyle({ mediaPosition: opt.id })}
                        className="py-2 text-xs font-bold border-2"
                        style={{
                          backgroundColor:
                            currentStyle.mediaPosition === opt.id ? 'var(--il-navy)' : 'var(--il-cream)',
                          color:
                            currentStyle.mediaPosition === opt.id ? 'var(--il-yellow)' : 'var(--il-navy)',
                          borderColor: 'var(--il-navy)',
                        }}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Spacing */}
              <div className="p-4 border-2 bg-white space-y-2.5" style={{ borderColor: 'var(--il-navy)' }}>
                <p className="text-xs font-extrabold uppercase" style={{ color: 'var(--il-red)' }}>
                  Jarak Ruang Halaman
                </p>
                <div className="grid grid-cols-3 gap-2">
                  {(
                    [
                      { id: 'compact', label: 'Padat' },
                      { id: 'normal', label: 'Sederhana' },
                      { id: 'spacious', label: 'Lega' },
                    ] as const
                  ).map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => updateStyle({ spacing: opt.id })}
                      className="py-2 text-xs font-bold border-2"
                      style={{
                        backgroundColor:
                          currentStyle.spacing === opt.id ? 'var(--il-yellow)' : 'var(--il-cream)',
                        color: 'var(--il-navy)',
                        borderColor: 'var(--il-navy)',
                      }}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Section reordering */}
              {DEFAULT_SECTIONS[target] && (
                <div className="p-4 border-2 bg-white space-y-2.5" style={{ borderColor: 'var(--il-navy)' }}>
                  <p className="text-xs font-extrabold uppercase" style={{ color: 'var(--il-red)' }}>
                    Susunan Bahagian (Naik / Turun)
                  </p>
                  <div className="space-y-2">
                    {orderSections(DEFAULT_SECTIONS[target]!, currentStyle.sectionOrder).map(
                      (secId, idx, list) => (
                        <div
                          key={secId}
                          className="p-2.5 border flex items-center justify-between gap-2 bg-[#FFF1D6]"
                          style={{ borderColor: 'var(--il-navy)' }}
                        >
                          <span className="text-xs font-bold" style={{ color: 'var(--il-navy)' }}>
                            {idx + 1}. {SECTION_LABELS[secId] || secId}
                          </span>
                          {renderReorderBtns(idx, list.length, (d) =>
                            updateStyle({ sectionOrder: moveItem(list, idx, d) })
                          )}
                        </div>
                      )
                    )}
                  </div>
                </div>
              )}

              {/* Item reordering for Gallery / Menu / Tentang photos */}
              {target === 'galeri' && (
                <div className="p-4 border-2 bg-white space-y-2" style={{ borderColor: 'var(--il-navy)' }}>
                  <p className="text-xs font-extrabold uppercase" style={{ color: 'var(--il-red)' }}>
                    Susunan Karya Galeri
                  </p>
                  {draft.galleryItems.map((g, idx) => (
                    <div
                      key={g.id}
                      className="p-2.5 border flex items-center justify-between gap-2 bg-[#FFF1D6]"
                      style={{ borderColor: 'var(--il-navy)' }}
                    >
                      <span className="text-xs font-bold truncate">{idx + 1}. {g.title}</span>
                      {renderReorderBtns(idx, draft.galleryItems.length, (d) =>
                        setDraft({ ...draft, galleryItems: moveItem(draft.galleryItems, idx, d) })
                      )}
                    </div>
                  ))}
                </div>
              )}

              {target === 'tentang' && draft.about.galleryPhotos.length > 0 && (
                <div className="p-4 border-2 bg-white space-y-2" style={{ borderColor: 'var(--il-navy)' }}>
                  <p className="text-xs font-extrabold uppercase" style={{ color: 'var(--il-red)' }}>
                    Susunan Foto Perjalanan Seni
                  </p>
                  {draft.about.galleryPhotos.map((p, idx) => (
                    <div
                      key={p.id}
                      className="p-2.5 border flex items-center justify-between gap-2 bg-[#FFF1D6]"
                      style={{ borderColor: 'var(--il-navy)' }}
                    >
                      <span className="text-xs font-bold truncate">{idx + 1}. {p.caption}</span>
                      {renderReorderBtns(idx, draft.about.galleryPhotos.length, (d) =>
                        setDraft({
                          ...draft,
                          about: {
                            ...draft.about,
                            galleryPhotos: moveItem(draft.about.galleryPhotos, idx, d),
                          },
                        })
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>

        {/* Footer Actions */}
        <div
          className="px-5 py-3.5 border-t-2 flex flex-wrap items-center justify-between gap-2 shrink-0"
          style={{ backgroundColor: 'var(--il-white)', borderColor: 'var(--il-navy)' }}
        >
          <button
            type="button"
            disabled={saving}
            onClick={handleReset}
            className="poly-btn px-3.5 py-2 text-xs font-bold border-2 flex items-center gap-1.5 disabled:opacity-50"
            style={{
              backgroundColor: 'var(--il-cream)',
              color: 'var(--il-navy)',
              borderColor: 'var(--il-navy)',
            }}
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Set Semula</span>
          </button>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onClose}
              className="poly-btn px-4 py-2 text-xs font-bold border-2 bg-white"
              style={{ borderColor: 'var(--il-navy)', color: 'var(--il-navy)' }}
            >
              Tutup
            </button>
            <button
              type="button"
              disabled={saving || uploadingKey !== null}
              onClick={handleSave}
              className="poly-btn px-5 py-2 text-xs sm:text-sm font-bold flex items-center gap-1.5 disabled:opacity-50"
              style={{
                backgroundColor: 'var(--il-red)',
                color: 'var(--il-white)',
                boxShadow: '3px 3px 0 var(--il-navy)',
              }}
            >
              <Save className="w-4 h-4" />
              <span>{saving ? 'Menyimpan...' : 'Simpan & Terbit'}</span>
            </button>
          </div>
        </div>
      </aside>
    </div>
  );
};
