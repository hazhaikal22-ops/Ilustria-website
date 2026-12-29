import React, { useState } from 'react';
import {
  Pencil,
  Save,
  X,
  Upload,
  Plus,
  Trash2,
  Palette,
  Sparkles,
  BookOpen,
  ZoomIn,
} from 'lucide-react';
import { AboutInfo, AboutPhoto, SiteConfig } from '../types';
import { GeometricBg } from './GeometricBg';

interface TentangSectionProps {
  config: SiteConfig;
  onUpdateAbout: (nextAbout: AboutInfo) => void;
  onOpenAdminTab: (tab: 'tentang') => void;
}

export const TentangSection: React.FC<TentangSectionProps> = ({
  config,
  onUpdateAbout,
  onOpenAdminTab,
}) => {
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState<AboutInfo>(config.about);
  const [editNotice, setEditNotice] = useState('');
  const [lightboxPhoto, setLightboxPhoto] = useState<{ src: string; caption: string } | null>(null);

  const startEditing = () => {
    setDraft(JSON.parse(JSON.stringify(config.about)));
    setEditNotice('');
    setEditing(true);
  };

  const cancelEditing = () => {
    setEditing(false);
    setEditNotice('');
  };

  const saveEditing = () => {
    onUpdateAbout(draft);
    setEditing(false);
    setEditNotice('Maklumat Tentang Saya berjaya dikemas kini pada pelayar ini.');
    setTimeout(() => setEditNotice(''), 3500);
  };

  const handleUploadImage = (
    file: File | undefined,
    onLoaded: (dataUrl: string) => void
  ) => {
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      setEditNotice('Sila pilih fail gambar sahaja (PNG, JPG atau WEBP).');
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        onLoaded(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const addPhotoSlot = () => {
    const newPhoto: AboutPhoto = {
      id: `ab-photo-${Date.now()}`,
      imageUrl: config.images.mascotBust,
      caption: 'Keterangan gambar aktiviti atau karya seni.',
      objectPosition: 'center',
    };
    setDraft((prev) => ({
      ...prev,
      galleryPhotos: [...prev.galleryPhotos, newPhoto],
    }));
  };

  const removePhotoSlot = (id: string) => {
    setDraft((prev) => ({
      ...prev,
      galleryPhotos: prev.galleryPhotos.filter((p) => p.id !== id),
    }));
  };

  return (
    <GeometricBg variant="section" className="py-14 sm:py-20 px-5 sm:px-8">
      <div className="max-w-[1160px] mx-auto space-y-12">
        {/* Heading */}
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="animate-slide-up">
            <p
              className="text-xs sm:text-sm font-bold uppercase tracking-[0.14em]"
              style={{ color: 'var(--il-red)' }}
            >
              Bahagian 07 · Profil Pembangun
            </p>
            <h2
              className="mt-2 font-display text-4xl sm:text-6xl uppercase leading-none"
              style={{ color: 'var(--il-navy)' }}
            >
              TENTANG <span style={{ color: 'var(--il-blue)' }}>SAYA</span>
            </h2>
            <p className="mt-2 text-sm sm:text-base max-w-2xl" style={{ color: 'var(--il-text)' }}>
              Kenali pembangun di sebalik platform ILUSTRIA, perjalanan seni, falsafah serta inspirasi kreatif.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {!editing ? (
              <button
                type="button"
                onClick={startEditing}
                className="poly-btn px-5 py-2.5 text-xs sm:text-sm font-bold flex items-center gap-1.5 transition-transform hover:-translate-y-0.5"
                style={{
                  backgroundColor: 'var(--il-red)',
                  color: 'var(--il-white)',
                  boxShadow: '4px 4px 0 var(--il-navy)',
                }}
              >
                <Pencil className="w-4 h-4" aria-hidden="true" />
                <span>Sunting Bahagian Ini</span>
              </button>
            ) : (
              <>
                <button
                  type="button"
                  onClick={cancelEditing}
                  className="poly-btn px-4 py-2.5 text-xs font-bold border-2 flex items-center gap-1.5"
                  style={{
                    backgroundColor: 'var(--il-white)',
                    color: 'var(--il-navy)',
                    borderColor: 'var(--il-navy)',
                  }}
                >
                  <X className="w-4 h-4" aria-hidden="true" />
                  <span>Batal</span>
                </button>
                <button
                  type="button"
                  onClick={saveEditing}
                  className="poly-btn px-5 py-2.5 text-xs sm:text-sm font-bold flex items-center gap-1.5"
                  style={{
                    backgroundColor: 'var(--il-blue)',
                    color: 'var(--il-white)',
                    boxShadow: '4px 4px 0 var(--il-navy)',
                  }}
                >
                  <Save className="w-4 h-4" aria-hidden="true" />
                  <span>Simpan</span>
                </button>
              </>
            )}
          </div>
        </div>

        {/* Status feedback */}
        {editNotice && (
          <div
            className="p-3.5 text-xs sm:text-sm font-bold border-2"
            style={{
              backgroundColor: '#dcfce7',
              borderColor: '#15803d',
              color: '#14532d',
            }}
          >
            {editNotice}
          </div>
        )}

        {/* INLINE EDIT FORM */}
        {editing ? (
          <section
            className="border-2 p-6 sm:p-8 space-y-6 animate-pop-in"
            style={{
              backgroundColor: 'var(--il-white)',
              borderColor: 'var(--il-navy)',
              boxShadow: '8px 8px 0 var(--il-blue)',
            }}
          >
            <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b-2" style={{ borderColor: 'rgba(7,23,47,0.12)' }}>
              <div>
                <h3 className="font-display text-2xl sm:text-3xl uppercase" style={{ color: 'var(--il-navy)' }}>
                  Sunting Profil & Gambar Tentang Saya
                </h3>
                <p className="text-xs mt-0.5" style={{ color: 'var(--il-text)' }}>
                  Perubahan disimpan dalam localStorage pelayar ini. Tekan Simpan selepas selesai.
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  setEditing(false);
                  onOpenAdminTab('tentang');
                }}
                className="text-xs font-bold underline"
                style={{ color: 'var(--il-blue)' }}
              >
                Buka dalam Panel Admin Penuh
              </button>
            </div>

            {/* Profile Photo + Core Info */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              <div className="lg:col-span-4 space-y-3">
                <p className="text-xs font-bold uppercase tracking-wider" style={{ color: 'var(--il-red)' }}>
                  Foto Profil Utama
                </p>
                <div
                  className="aspect-[3/4] w-full max-w-[260px] border-2 overflow-hidden bg-[#FFF1D6]"
                  style={{ borderColor: 'var(--il-navy)' }}
                >
                  <img
                    src={draft.profilePhoto}
                    alt={draft.developerName}
                    className="w-full h-full object-cover object-top"
                  />
                </div>
                <label
                  className="poly-btn inline-flex items-center gap-1.5 px-4 py-2 text-xs font-bold cursor-pointer"
                  style={{ backgroundColor: 'var(--il-yellow)', color: 'var(--il-navy)' }}
                >
                  <Upload className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Muat Naik / Tukar Foto</span>
                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={(e) =>
                      handleUploadImage(e.target.files?.[0], (url) =>
                        setDraft((prev) => ({ ...prev, profilePhoto: url }))
                      )
                    }
                  />
                </label>
              </div>

              <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
                <label className="block text-xs font-bold sm:col-span-2">
                  Nama Pembangun
                  <input
                    type="text"
                    value={draft.developerName}
                    onChange={(e) => setDraft({ ...draft, developerName: e.target.value })}
                    className="mt-1 w-full p-2.5 text-sm border-2 bg-white font-normal"
                    style={{ borderColor: 'var(--il-navy)' }}
                  />
                </label>
                <label className="block text-xs font-bold">
                  Institusi
                  <input
                    type="text"
                    value={draft.institution}
                    onChange={(e) => setDraft({ ...draft, institution: e.target.value })}
                    className="mt-1 w-full p-2.5 text-sm border-2 bg-white font-normal"
                    style={{ borderColor: 'var(--il-navy)' }}
                  />
                </label>
                <label className="block text-xs font-bold">
                  Program Pengajian
                  <input
                    type="text"
                    value={draft.program}
                    onChange={(e) => setDraft({ ...draft, program: e.target.value })}
                    className="mt-1 w-full p-2.5 text-sm border-2 bg-white font-normal"
                    style={{ borderColor: 'var(--il-navy)' }}
                  />
                </label>
                <label className="block text-xs font-bold sm:col-span-2">
                  Pensyarah Pembimbing
                  <input
                    type="text"
                    value={draft.supervisor}
                    onChange={(e) => setDraft({ ...draft, supervisor: e.target.value })}
                    className="mt-1 w-full p-2.5 text-sm border-2 bg-white font-normal"
                    style={{ borderColor: 'var(--il-navy)' }}
                  />
                </label>
                <label className="block text-xs font-bold sm:col-span-2">
                  Penglibatan Seni
                  <textarea
                    rows={3}
                    value={draft.artInvolvement}
                    onChange={(e) => setDraft({ ...draft, artInvolvement: e.target.value })}
                    className="mt-1 w-full p-2.5 text-sm border-2 bg-white font-normal"
                    style={{ borderColor: 'var(--il-navy)' }}
                  />
                </label>
              </div>
            </div>

            {/* Philosophy, Inspiration, Purpose, Acknowledgement */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <label className="block text-xs font-bold">
                Falsafah Seni
                <textarea
                  rows={4}
                  value={draft.artPhilosophy}
                  onChange={(e) => setDraft({ ...draft, artPhilosophy: e.target.value })}
                  className="mt-1 w-full p-2.5 text-sm border-2 bg-white font-normal"
                  style={{ borderColor: 'var(--il-navy)' }}
                />
              </label>
              <label className="block text-xs font-bold">
                Inspirasi Seni
                <textarea
                  rows={4}
                  value={draft.artInspiration}
                  onChange={(e) => setDraft({ ...draft, artInspiration: e.target.value })}
                  className="mt-1 w-full p-2.5 text-sm border-2 bg-white font-normal"
                  style={{ borderColor: 'var(--il-navy)' }}
                />
              </label>
              <label className="block text-xs font-bold">
                Tujuan Pembangunan ILUSTRIA
                <textarea
                  rows={3}
                  value={draft.purpose}
                  onChange={(e) => setDraft({ ...draft, purpose: e.target.value })}
                  className="mt-1 w-full p-2.5 text-sm border-2 bg-white font-normal"
                  style={{ borderColor: 'var(--il-navy)' }}
                />
              </label>
              <label className="block text-xs font-bold">
                Penghargaan
                <textarea
                  rows={3}
                  value={draft.acknowledgement}
                  onChange={(e) => setDraft({ ...draft, acknowledgement: e.target.value })}
                  className="mt-1 w-full p-2.5 text-sm border-2 bg-white font-normal"
                  style={{ borderColor: 'var(--il-navy)' }}
                />
              </label>
              <label className="block text-xs font-bold md:col-span-2">
                URL Laman Web Dihoskan (Untuk Kod Iframe Google Sites)
                <input
                  type="text"
                  value={draft.googleSitesUrl}
                  onChange={(e) => setDraft({ ...draft, googleSitesUrl: e.target.value })}
                  className="mt-1 w-full p-2.5 text-sm border-2 bg-white font-normal"
                  style={{ borderColor: 'var(--il-navy)' }}
                />
              </label>
            </div>

            {/* Photos Editor */}
            <div className="pt-4 border-t-2 space-y-4" style={{ borderColor: 'rgba(7,23,47,0.12)' }}>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h4 className="font-display text-2xl uppercase" style={{ color: 'var(--il-navy)' }}>
                  Galeri Foto Tentang Saya
                </h4>
                <button
                  type="button"
                  onClick={addPhotoSlot}
                  className="poly-btn px-3.5 py-2 text-xs font-bold flex items-center gap-1"
                  style={{ backgroundColor: 'var(--il-yellow)', color: 'var(--il-navy)' }}
                >
                  <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                  Tambah Foto
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {draft.galleryPhotos.map((photo, idx) => (
                  <div
                    key={photo.id}
                    className="p-3 border-2 space-y-2.5"
                    style={{ backgroundColor: 'var(--il-cream)', borderColor: 'var(--il-navy)' }}
                  >
                    <div className="aspect-[4/3] w-full overflow-hidden border bg-white">
                      <img
                        src={photo.imageUrl}
                        alt={photo.caption}
                        className="w-full h-full object-cover object-center"
                      />
                    </div>
                    <textarea
                      rows={2}
                      value={photo.caption}
                      onChange={(e) => {
                        const next = [...draft.galleryPhotos];
                        next[idx] = { ...next[idx], caption: e.target.value };
                        setDraft({ ...draft, galleryPhotos: next });
                      }}
                      className="w-full p-2 text-xs border bg-white"
                      placeholder="Keterangan gambar..."
                    />
                    <div className="flex items-center justify-between gap-2">
                      <label
                        className="px-2.5 py-1.5 text-[11px] font-bold border cursor-pointer bg-white"
                        style={{ borderColor: 'var(--il-navy)' }}
                      >
                        Tukar Gambar
                        <input
                          type="file"
                          accept="image/*"
                          className="hidden"
                          onChange={(e) =>
                            handleUploadImage(e.target.files?.[0], (url) => {
                              const next = [...draft.galleryPhotos];
                              next[idx] = { ...next[idx], imageUrl: url };
                              setDraft({ ...draft, galleryPhotos: next });
                            })
                          }
                        />
                      </label>
                      <button
                        type="button"
                        onClick={() => removePhotoSlot(photo.id)}
                        aria-label="Padam foto"
                        className="p-1.5 text-red-700 hover:bg-red-50"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex justify-end gap-3 pt-2 border-t" style={{ borderColor: 'rgba(7,23,47,0.12)' }}>
              <button
                type="button"
                onClick={cancelEditing}
                className="poly-btn px-5 py-2.5 text-xs font-bold border-2"
                style={{ borderColor: 'var(--il-navy)', backgroundColor: 'var(--il-white)' }}
              >
                Batal
              </button>
              <button
                type="button"
                onClick={saveEditing}
                className="poly-btn px-6 py-2.5 text-sm font-bold flex items-center gap-1.5"
                style={{
                  backgroundColor: 'var(--il-red)',
                  color: 'var(--il-white)',
                  boxShadow: '4px 4px 0 var(--il-navy)',
                }}
              >
                <Save className="w-4 h-4" aria-hidden="true" />
                <span>Simpan Perubahan</span>
              </button>
            </div>
          </section>
        ) : (
          <>
            {/* MAIN PROFILE CARD WITH PORTRAIT */}
            <section
              className="poly-card-a border-2 overflow-hidden grid grid-cols-1 lg:grid-cols-12"
              style={{
                backgroundColor: 'var(--il-white)',
                borderColor: 'var(--il-navy)',
                boxShadow: '8px 8px 0 var(--il-navy)',
              }}
            >
              {/* Left Portrait */}
              <div
                className="lg:col-span-4 relative flex flex-col items-center justify-center p-6 border-b-2 lg:border-b-0 lg:border-r-2"
                style={{
                  backgroundColor: 'var(--il-deep-navy)',
                  borderColor: 'var(--il-navy)',
                }}
              >
                <button
                  type="button"
                  onClick={() =>
                    setLightboxPhoto({
                      src: config.about.profilePhoto,
                      caption: `${config.about.developerName} — ${config.about.program}`,
                    })
                  }
                  className="group relative w-full max-w-[280px] aspect-[3/4] overflow-hidden border-4"
                  style={{ borderColor: 'var(--il-yellow)' }}
                >
                  <img
                    src={config.about.profilePhoto}
                    alt={config.about.developerName}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover object-top transition-transform duration-300 group-hover:scale-105"
                  />
                  <span
                    className="opacity-0 group-hover:opacity-100 transition-opacity absolute bottom-2 right-2 px-2 py-1 text-[11px] font-bold flex items-center gap-1"
                    style={{ backgroundColor: 'var(--il-navy)', color: 'var(--il-yellow)' }}
                  >
                    <ZoomIn className="w-3 h-3" /> Lihat
                  </span>
                </button>
                <div
                  className="poly-btn -mt-4 relative z-10 px-4 py-1.5 text-xs font-extrabold uppercase tracking-wider border-2 text-center"
                  style={{
                    backgroundColor: 'var(--il-red)',
                    color: 'var(--il-white)',
                    borderColor: 'var(--il-white)',
                  }}
                >
                  Pembangun ILUSTRIA
                </div>
              </div>

              {/* Right Details */}
              <div className="lg:col-span-8 p-6 sm:p-9 flex flex-col justify-center space-y-6">
                <div>
                  <p
                    className="text-xs font-bold uppercase tracking-wider"
                    style={{ color: 'var(--il-red)' }}
                  >
                    Profil Pembangun
                  </p>
                  <h3
                    className="mt-1 font-display text-3xl sm:text-5xl uppercase leading-tight"
                    style={{ color: 'var(--il-navy)' }}
                  >
                    {config.about.developerName}
                  </h3>
                  <p
                    className="mt-1 text-sm sm:text-base font-semibold"
                    style={{ color: 'var(--il-blue)' }}
                  >
                    {config.about.program} · {config.about.institution}
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div
                    className={`p-3.5 border ${
                      !config.about.supervisor ||
                      config.about.supervisor.startsWith('[') ||
                      config.about.supervisor === '-'
                        ? 'sm:col-span-2'
                        : ''
                    }`}
                    style={{ backgroundColor: 'var(--il-cream)', borderColor: 'rgba(7,23,47,0.18)' }}
                  >
                    <p className="text-[11px] font-bold uppercase tracking-wider" style={{ color: 'var(--il-blue)' }}>
                      Institusi
                    </p>
                    <p className="mt-0.5 text-sm font-bold" style={{ color: 'var(--il-navy)' }}>
                      {config.about.institution}
                    </p>
                  </div>
                  {config.about.supervisor &&
                    !config.about.supervisor.startsWith('[') &&
                    config.about.supervisor !== '-' && (
                      <div
                        className="p-3.5 border"
                        style={{ backgroundColor: 'var(--il-cream)', borderColor: 'rgba(7,23,47,0.18)' }}
                      >
                        <p className="text-[11px] font-bold uppercase tracking-wider" style={{ color: 'var(--il-blue)' }}>
                          Pensyarah Pembimbing
                        </p>
                        <p className="mt-0.5 text-sm font-bold" style={{ color: 'var(--il-navy)' }}>
                          {config.about.supervisor}
                        </p>
                      </div>
                    )}
                </div>

                {/* Penglibatan Seni */}
                <div
                  className="p-4 sm:p-5 border-2"
                  style={{
                    backgroundColor: 'rgba(255, 198, 41, 0.18)',
                    borderColor: 'var(--il-navy)',
                  }}
                >
                  <div className="flex items-center gap-2 mb-1.5">
                    <Palette className="w-4 h-4 shrink-0" style={{ color: 'var(--il-red)' }} aria-hidden="true" />
                    <h4 className="font-display text-xl uppercase" style={{ color: 'var(--il-navy)' }}>
                      Penglibatan Seni
                    </h4>
                  </div>
                  <p className="text-sm leading-relaxed" style={{ color: 'var(--il-text)' }}>
                    {config.about.artInvolvement}
                  </p>
                </div>
              </div>
            </section>

            {/* FALSAFAH & INSPIRASI SENI */}
            <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <article
                className="poly-card-b p-6 sm:p-7 border-2"
                style={{
                  backgroundColor: 'var(--il-navy)',
                  color: 'var(--il-white)',
                  borderColor: 'var(--il-navy)',
                  boxShadow: '6px 6px 0 var(--il-red)',
                }}
              >
                <div className="flex items-center gap-2 mb-3">
                  <BookOpen className="w-5 h-5" style={{ color: 'var(--il-yellow)' }} aria-hidden="true" />
                  <h3 className="font-display text-2xl sm:text-3xl uppercase" style={{ color: 'var(--il-yellow)' }}>
                    Falsafah Seni
                  </h3>
                </div>
                <p className="text-sm sm:text-[15px] leading-relaxed text-white/90">
                  {config.about.artPhilosophy}
                </p>
              </article>

              <article
                className="poly-card-a p-6 sm:p-7 border-2"
                style={{
                  backgroundColor: 'var(--il-white)',
                  color: 'var(--il-navy)',
                  borderColor: 'var(--il-navy)',
                  boxShadow: '6px 6px 0 var(--il-blue)',
                }}
              >
                <div className="flex items-center gap-2 mb-3">
                  <Sparkles className="w-5 h-5" style={{ color: 'var(--il-red)' }} aria-hidden="true" />
                  <h3 className="font-display text-2xl sm:text-3xl uppercase" style={{ color: 'var(--il-blue)' }}>
                    Inspirasi Seni
                  </h3>
                </div>
                <p className="text-sm sm:text-[15px] leading-relaxed" style={{ color: 'var(--il-text)' }}>
                  {config.about.artInspiration}
                </p>
              </article>
            </section>

            {/* GALERI FOTO PERJALANAN SENI */}
            {config.about.galleryPhotos.length > 0 && (
              <section className="space-y-5">
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider" style={{ color: 'var(--il-red)' }}>
                    Dokumentasi & Personaliti
                  </p>
                  <h3 className="font-display text-3xl sm:text-4xl uppercase" style={{ color: 'var(--il-navy)' }}>
                    Momen & Penglibatan Seni
                  </h3>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {config.about.galleryPhotos.map((photo, idx) => {
                    const accentColors = ['var(--il-red)', 'var(--il-blue)', 'var(--il-yellow)'];
                    return (
                      <button
                        key={photo.id}
                        type="button"
                        onClick={() =>
                          setLightboxPhoto({ src: photo.imageUrl, caption: photo.caption })
                        }
                        className="group text-left relative flex flex-col transition-transform duration-200 hover:-translate-y-1.5"
                      >
                        <div
                          aria-hidden="true"
                          className="poly-frame absolute inset-0 translate-x-2 translate-y-2"
                          style={{ backgroundColor: accentColors[idx % accentColors.length] }}
                        />
                        <div
                          className="poly-frame relative flex-1 flex flex-col border-2 overflow-hidden"
                          style={{
                            backgroundColor: 'var(--il-white)',
                            borderColor: 'var(--il-navy)',
                          }}
                        >
                          <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#07172F]">
                            <img
                              src={photo.imageUrl}
                              alt={photo.caption}
                              referrerPolicy="no-referrer"
                              className={`w-full h-full object-cover transition-transform duration-300 group-hover:scale-105 ${
                                photo.objectPosition === 'top'
                                  ? 'object-top'
                                  : photo.objectPosition === 'bottom'
                                  ? 'object-bottom'
                                  : 'object-center'
                              }`}
                            />
                            <span
                              className="opacity-0 group-hover:opacity-100 transition-opacity absolute bottom-2.5 right-2.5 px-2.5 py-1 text-[11px] font-bold flex items-center gap-1"
                              style={{ backgroundColor: 'var(--il-navy)', color: 'var(--il-yellow)' }}
                            >
                              <ZoomIn className="w-3 h-3" /> Besarkan
                            </span>
                          </div>
                          <p className="p-4 text-xs sm:text-sm font-medium leading-relaxed" style={{ color: 'var(--il-navy)' }}>
                            {photo.caption}
                          </p>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </section>
            )}

            {/* TUJUAN & PENGHARGAAN */}
            <section
              className="border-2 p-6 sm:p-8 grid grid-cols-1 md:grid-cols-2 gap-6"
              style={{
                backgroundColor: 'var(--il-white)',
                borderColor: 'var(--il-navy)',
                boxShadow: '5px 5px 0 var(--il-navy)',
              }}
            >
              <div>
                <h4 className="font-display text-2xl uppercase" style={{ color: 'var(--il-red)' }}>
                  Tujuan Pembangunan ILUSTRIA
                </h4>
                <p className="mt-2 text-sm leading-relaxed" style={{ color: 'var(--il-text)' }}>
                  {config.about.purpose}
                </p>
              </div>
              <div>
                <h4 className="font-display text-2xl uppercase" style={{ color: 'var(--il-blue)' }}>
                  Penghargaan
                </h4>
                <p className="mt-2 text-sm leading-relaxed" style={{ color: 'var(--il-text)' }}>
                  {config.about.acknowledgement}
                </p>
              </div>
            </section>
          </>
        )}
      </div>

      {/* Lightbox Modal for Photos */}
      {lightboxPhoto && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          style={{ backgroundColor: 'rgba(6, 17, 38, 0.86)' }}
          onClick={() => setLightboxPhoto(null)}
        >
          <div
            className="poly-card-a relative max-w-3xl w-full p-5 sm:p-6 border-2 animate-pop-in"
            style={{
              backgroundColor: 'var(--il-cream)',
              borderColor: 'var(--il-navy)',
              boxShadow: '8px 8px 0 var(--il-yellow)',
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setLightboxPhoto(null)}
              aria-label="Tutup paparan foto"
              className="absolute top-3 right-3 w-9 h-9 flex items-center justify-center border-2"
              style={{
                backgroundColor: 'var(--il-white)',
                borderColor: 'var(--il-navy)',
                color: 'var(--il-navy)',
              }}
            >
              <X className="w-5 h-5" />
            </button>
            <div className="w-full max-h-[70vh] flex items-center justify-center overflow-hidden border-2 bg-[#07172F]" style={{ borderColor: 'var(--il-navy)' }}>
              <img
                src={lightboxPhoto.src}
                alt={lightboxPhoto.caption}
                className="max-h-[68vh] w-auto object-contain"
              />
            </div>
            <p className="mt-3 text-sm font-semibold text-center" style={{ color: 'var(--il-navy)' }}>
              {lightboxPhoto.caption}
            </p>
          </div>
        </div>
      )}
    </GeometricBg>
  );
};
