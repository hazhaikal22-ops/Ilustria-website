import React, { useState, useEffect, useRef } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  CheckCircle2,
  AlertCircle,
  ExternalLink,
  RotateCcw,
  Video,
  Upload,
  Link2,
  Trash2,
  Plus,
} from 'lucide-react';
import { PageId, SiteConfig, TutorialVideo } from '../types';
import {
  saveVideoBlob,
  getVideoBlob,
  deleteVideoBlob,
  parseVideoUrl,
} from '../utils/videoStorage';
import { GeometricBg } from './GeometricBg';

interface TutorialSectionProps {
  config: SiteConfig;
  onNavigate: (page: PageId) => void;
  onUpdateVideos: (nextVideos: TutorialVideo[]) => void;
}

const REFLECTION_KEY = 'ilustria_ar_reflection_v1';

export const TutorialSection: React.FC<TutorialSectionProps> = ({
  config,
  onNavigate,
  onUpdateVideos,
}) => {
  const steps = config.tutorialSteps;
  const videos = config.tutorialVideos || [];
  const [currentIdx, setCurrentIdx] = useState(0);
  const [reflectionText, setReflectionText] = useState('');
  const [reflectionMood, setReflectionMood] = useState<'mudah' | 'sederhana' | 'mencabar' | ''>('');
  const [savedNotice, setSavedNotice] = useState(false);

  // Video manager states
  const [showAddVideo, setShowAddVideo] = useState(false);
  const [addMode, setAddMode] = useState<'upload' | 'url'>('upload');
  const [videoTitle, setVideoTitle] = useState('');
  const [videoDesc, setVideoDesc] = useState('');
  const [videoUrlInput, setVideoUrlInput] = useState('');
  const [pendingFile, setPendingFile] = useState<File | null>(null);
  const [videoStatus, setVideoStatus] = useState('');
  const [videoError, setVideoError] = useState('');
  const [activeVideoId, setActiveVideoId] = useState<string>(videos[0]?.id ?? '');
  const [blobUrls, setBlobUrls] = useState<Record<string, string>>({});
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(REFLECTION_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        setReflectionText(parsed.text || '');
        setReflectionMood(parsed.mood || '');
      }
    } catch {
      // ignore storage errors
    }
  }, []);

  // Load any locally uploaded video blobs from IndexedDB
  useEffect(() => {
    let active = true;
    const created: string[] = [];

    async function hydrateBlobs() {
      const nextMap: Record<string, string> = {};
      for (const vid of videos) {
        if (vid.sourceType === 'upload') {
          const blob = await getVideoBlob(vid.id);
          if (blob && active) {
            const url = URL.createObjectURL(blob);
            created.push(url);
            nextMap[vid.id] = url;
          }
        }
      }
      if (active) {
        setBlobUrls((prev) => {
          Object.values(prev).forEach((u) => URL.revokeObjectURL(u));
          return nextMap;
        });
      }
    }

    hydrateBlobs();
    return () => {
      active = false;
      created.forEach((u) => URL.revokeObjectURL(u));
    };
  }, [videos]);

  useEffect(() => {
    if (!activeVideoId && videos.length > 0) {
      setActiveVideoId(videos[0].id);
    } else if (activeVideoId && !videos.some((v) => v.id === activeVideoId)) {
      setActiveVideoId(videos[0]?.id ?? '');
    }
  }, [videos, activeVideoId]);

  const step = steps[currentIdx] || steps[0];
  const progressPct = Math.round(((currentIdx + 1) / Math.max(steps.length, 1)) * 100);
  const isRealUrl =
    config.arAppLinkPlaceholder.startsWith('http://') ||
    config.arAppLinkPlaceholder.startsWith('https://');

  const activeVideo = videos.find((v) => v.id === activeVideoId) || videos[0] || null;

  const saveReflection = () => {
    try {
      localStorage.setItem(
        REFLECTION_KEY,
        JSON.stringify({ text: reflectionText, mood: reflectionMood })
      );
      setSavedNotice(true);
      setTimeout(() => setSavedNotice(false), 2600);
    } catch {
      // ignore storage errors
    }
  };

  const handleSubmitVideo = async (e: React.FormEvent) => {
    e.preventDefault();
    setVideoError('');
    setVideoStatus('');

    const title = videoTitle.trim() || 'Video Tutorial Kit AR';
    const description = videoDesc.trim();

    if (addMode === 'upload') {
      if (!pendingFile) {
        setVideoError('Sila pilih fail video (MP4, WebM atau MOV) dari peranti anda.');
        return;
      }
      if (!pendingFile.type.startsWith('video/')) {
        setVideoError('Fail yang dipilih bukan fail video yang sah.');
        return;
      }
      const id = `vid-${Date.now()}`;
      try {
        await saveVideoBlob(id, pendingFile);
        const newVid: TutorialVideo = {
          id,
          title,
          description,
          sourceType: 'upload',
          fileName: pendingFile.name,
          fileSizeMB: (pendingFile.size / (1024 * 1024)).toFixed(1),
          addedAt: new Date().toLocaleDateString('ms-MY'),
        };
        const nextList = [newVid, ...videos];
        onUpdateVideos(nextList);
        setActiveVideoId(id);
        setVideoTitle('');
        setVideoDesc('');
        setPendingFile(null);
        if (fileInputRef.current) fileInputRef.current.value = '';
        setShowAddVideo(false);
        setVideoStatus('Video berjaya dimuat naik dan disimpan pada pelayar ini.');
        setTimeout(() => setVideoStatus(''), 4000);
      } catch {
        setVideoError('Gagal menyimpan video dalam pelayar. Cuba fail lebih kecil atau gunakan pautan YouTube/Google Drive.');
      }
      return;
    }

    // URL mode (YouTube / Google Drive / Direct MP4)
    const parsed = parseVideoUrl(videoUrlInput);
    if (parsed.kind === 'invalid') {
      setVideoError('Masukkan pautan YouTube, Google Drive atau URL video (https://...) yang sah.');
      return;
    }
    const id = `vid-${Date.now()}`;
    const newVid: TutorialVideo = {
      id,
      title,
      description,
      sourceType: 'url',
      url: videoUrlInput.trim(),
      addedAt: new Date().toLocaleDateString('ms-MY'),
    };
    const nextList = [newVid, ...videos];
    onUpdateVideos(nextList);
    setActiveVideoId(id);
    setVideoTitle('');
    setVideoDesc('');
    setVideoUrlInput('');
    setShowAddVideo(false);
    setVideoStatus('Pautan video tutorial berjaya ditambah.');
    setTimeout(() => setVideoStatus(''), 4000);
  };

  const handleDeleteVideo = async (vid: TutorialVideo) => {
    if (vid.sourceType === 'upload') {
      await deleteVideoBlob(vid.id);
    }
    const nextList = videos.filter((v) => v.id !== vid.id);
    onUpdateVideos(nextList);
    setVideoStatus('Video telah dipadam daripada senarai tutorial.');
    setTimeout(() => setVideoStatus(''), 3000);
  };

  const renderVideoPlayer = (vid: TutorialVideo) => {
    if (vid.sourceType === 'upload') {
      const src = blobUrls[vid.id];
      if (!src) {
        return (
          <div className="aspect-video w-full flex items-center justify-center p-6 text-center text-white/80 text-sm bg-[#061126]">
            Fail video tempatan tidak ditemui dalam pelayar ini. Muat naik semula video atau guna pautan YouTube/Google Drive.
          </div>
        );
      }
      return (
        <video
          key={src}
          src={src}
          controls
          playsInline
          className="w-full aspect-video bg-black"
        />
      );
    }

    const parsed = parseVideoUrl(vid.url || '');
    if (parsed.kind === 'youtube' || parsed.kind === 'gdrive') {
      return (
        <iframe
          key={parsed.embedUrl}
          src={parsed.embedUrl}
          title={vid.title}
          className="w-full aspect-video border-0 bg-black"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      );
    }
    if (parsed.kind === 'direct') {
      return (
        <video
          key={parsed.src}
          src={parsed.src}
          controls
          playsInline
          className="w-full aspect-video bg-black"
        />
      );
    }
    return (
      <div className="aspect-video w-full flex items-center justify-center text-white/75 text-sm bg-[#061126]">
        Pautan video tidak dapat dipaparkan.
      </div>
    );
  };

  return (
    <GeometricBg variant="section" className="py-14 sm:py-20 px-5 sm:px-8">
      <div className="max-w-[1200px] mx-auto space-y-10">
        {/* Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          <div className="lg:col-span-8 animate-slide-up">
            <p
              className="text-xs sm:text-sm font-bold uppercase tracking-[0.14em]"
              style={{ color: 'var(--il-red)' }}
            >
              Bahagian 03 · Manual Digital Interaktif
            </p>
            <h2
              className="mt-2 font-display text-4xl sm:text-6xl uppercase leading-none"
              style={{ color: 'var(--il-navy)' }}
            >
              TUTORIAL <span style={{ color: 'var(--il-blue)' }}>KIT AR</span>
            </h2>
            <p className="mt-2 text-sm sm:text-base max-w-2xl" style={{ color: 'var(--il-text)' }}>
              Tonton video demonstrasi serta ikuti 6 langkah panduan interaktif ini bersama Penjaga Geometri untuk menggunakan Kit AR Ilustrasi dengan betul.
            </p>
          </div>

          <div className="lg:col-span-4 flex flex-col items-center lg:items-end">
            <img
              src={config.images.mascotAr}
              alt="Penjaga Geometri memegang tablet AR"
              referrerPolicy="no-referrer"
              className="w-36 sm:w-44 h-auto object-contain animate-float-hero drop-shadow-[0_12px_18px_rgba(7,23,47,0.3)]"
            />
          </div>
        </div>

        {/* VIDEO TUTORIAL KIT AR SECTION */}
        <section
          className="border-2 overflow-hidden"
          style={{
            backgroundColor: 'var(--il-white)',
            borderColor: 'var(--il-navy)',
            boxShadow: '8px 8px 0 var(--il-navy)',
          }}
        >
          <div
            className="px-6 py-4 flex flex-wrap items-center justify-between gap-3 border-b-2"
            style={{
              backgroundColor: 'var(--il-deep-navy)',
              borderColor: 'var(--il-navy)',
              color: 'var(--il-white)',
            }}
          >
            <div className="flex items-center gap-2.5">
              <Video className="w-5 h-5" style={{ color: 'var(--il-yellow)' }} aria-hidden="true" />
              <div>
                <h3 className="font-display text-2xl uppercase leading-none" style={{ color: 'var(--il-yellow)' }}>
                  Video Tutorial Kit AR
                </h3>
                <p className="text-[11px] text-white/75 mt-0.5">
                  Muat naik fail video (MP4/WebM) atau masukkan pautan YouTube / Google Drive.
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => {
                setShowAddVideo((prev) => !prev);
                setVideoError('');
              }}
              className="poly-btn px-4 py-2 text-xs font-bold flex items-center gap-1.5"
              style={{
                backgroundColor: showAddVideo ? 'var(--il-white)' : 'var(--il-red)',
                color: showAddVideo ? 'var(--il-navy)' : 'var(--il-white)',
              }}
            >
              <Plus className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{showAddVideo ? 'Tutup Borang' : 'Tambah / Hantar Video'}</span>
            </button>
          </div>

          {videoStatus && (
            <div
              className="px-6 py-2.5 text-xs font-bold border-b"
              style={{ backgroundColor: '#dcfce7', borderColor: '#15803d', color: '#14532d' }}
            >
              {videoStatus}
            </div>
          )}

          {/* Add Video Form */}
          {showAddVideo && (
            <form
              onSubmit={handleSubmitVideo}
              className="p-6 border-b-2 space-y-4 animate-pop-in"
              style={{ backgroundColor: 'var(--il-cream)', borderColor: 'var(--il-navy)' }}
            >
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => setAddMode('upload')}
                  className="poly-btn px-4 py-2 text-xs font-bold flex items-center gap-1.5 border-2"
                  style={{
                    backgroundColor: addMode === 'upload' ? 'var(--il-navy)' : 'var(--il-white)',
                    color: addMode === 'upload' ? 'var(--il-yellow)' : 'var(--il-navy)',
                    borderColor: 'var(--il-navy)',
                  }}
                >
                  <Upload className="w-3.5 h-3.5" aria-hidden="true" />
                  Muat Naik Fail Video
                </button>
                <button
                  type="button"
                  onClick={() => setAddMode('url')}
                  className="poly-btn px-4 py-2 text-xs font-bold flex items-center gap-1.5 border-2"
                  style={{
                    backgroundColor: addMode === 'url' ? 'var(--il-navy)' : 'var(--il-white)',
                    color: addMode === 'url' ? 'var(--il-yellow)' : 'var(--il-navy)',
                    borderColor: 'var(--il-navy)',
                  }}
                >
                  <Link2 className="w-3.5 h-3.5" aria-hidden="true" />
                  Pautan YouTube / Google Drive
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <label className="block text-xs font-bold" style={{ color: 'var(--il-navy)' }}>
                  Tajuk Video
                  <input
                    type="text"
                    required
                    value={videoTitle}
                    onChange={(e) => setVideoTitle(e.target.value)}
                    placeholder="Contoh: Demo Imbas Kad AR Ilustrasi"
                    className="mt-1 w-full p-2.5 text-sm border-2 bg-white font-normal"
                    style={{ borderColor: 'var(--il-navy)' }}
                  />
                </label>
                <label className="block text-xs font-bold" style={{ color: 'var(--il-navy)' }}>
                  Penerangan Ringkas (Pilihan)
                  <input
                    type="text"
                    value={videoDesc}
                    onChange={(e) => setVideoDesc(e.target.value)}
                    placeholder="Contoh: Cara pegang peranti dan jarak imbasan marker."
                    className="mt-1 w-full p-2.5 text-sm border-2 bg-white font-normal"
                    style={{ borderColor: 'var(--il-navy)' }}
                  />
                </label>
              </div>

              {addMode === 'upload' ? (
                <div className="space-y-2">
                  <label className="block text-xs font-bold" style={{ color: 'var(--il-navy)' }}>
                    Pilih Fail Video (MP4, WebM, MOV)
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept="video/*"
                      onChange={(e) => setPendingFile(e.target.files?.[0] || null)}
                      className="mt-1.5 block w-full text-xs file:mr-3 file:py-2 file:px-4 file:border-2 file:border-[#07172F] file:font-bold file:bg-[#FFC629] file:text-[#07172F] bg-white p-2 border-2"
                      style={{ borderColor: 'var(--il-navy)' }}
                    />
                  </label>
                  {pendingFile && (
                    <p className="text-xs font-semibold" style={{ color: 'var(--il-blue)' }}>
                      Fail dipilih: {pendingFile.name} ({(pendingFile.size / (1024 * 1024)).toFixed(1)} MB)
                    </p>
                  )}
                  <p className="text-[11px] leading-relaxed" style={{ color: 'var(--il-text)' }}>
                    Nota: Fail video tempatan disimpan dalam storan pelayar peranti ini (IndexedDB). Untuk berkongsi video kepada murid atau membenamkan ke Google Sites, disyorkan menggunakan tab <strong>Pautan YouTube / Google Drive</strong>.
                  </p>
                </div>
              ) : (
                <label className="block text-xs font-bold" style={{ color: 'var(--il-navy)' }}>
                  Pautan Video (YouTube, Google Drive atau URL MP4)
                  <input
                    type="url"
                    required
                    value={videoUrlInput}
                    onChange={(e) => setVideoUrlInput(e.target.value)}
                    placeholder="https://www.youtube.com/watch?v=... atau https://drive.google.com/file/d/.../view"
                    className="mt-1 w-full p-2.5 text-sm border-2 bg-white font-normal"
                    style={{ borderColor: 'var(--il-navy)' }}
                  />
                </label>
              )}

              {videoError && (
                <p
                  className="p-2.5 text-xs font-bold border"
                  style={{ backgroundColor: '#fee2e2', borderColor: '#b91c1c', color: '#7f1d1d' }}
                >
                  {videoError}
                </p>
              )}

              <div className="flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setShowAddVideo(false)}
                  className="poly-btn px-4 py-2 text-xs font-bold border-2 bg-white"
                  style={{ borderColor: 'var(--il-navy)', color: 'var(--il-navy)' }}
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="poly-btn px-5 py-2 text-xs font-bold flex items-center gap-1.5"
                  style={{
                    backgroundColor: 'var(--il-blue)',
                    color: 'var(--il-white)',
                    boxShadow: '3px 3px 0 var(--il-navy)',
                  }}
                >
                  <Upload className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Hantar & Simpan Video</span>
                </button>
              </div>
            </form>
          )}

          {/* Player & Playlist */}
          <div className="p-6">
            {activeVideo ? (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                <div className="lg:col-span-8 space-y-3">
                  <div
                    className="border-2 overflow-hidden bg-black"
                    style={{ borderColor: 'var(--il-navy)' }}
                  >
                    {renderVideoPlayer(activeVideo)}
                  </div>
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <h4 className="font-display text-2xl uppercase" style={{ color: 'var(--il-navy)' }}>
                        {activeVideo.title}
                      </h4>
                      {activeVideo.description && (
                        <p className="text-sm mt-1" style={{ color: 'var(--il-text)' }}>
                          {activeVideo.description}
                        </p>
                      )}
                      <p className="text-[11px] mt-1 font-semibold" style={{ color: 'var(--il-blue)' }}>
                        {activeVideo.sourceType === 'upload'
                          ? `Fail tempatan: ${activeVideo.fileName || 'video'} ${activeVideo.fileSizeMB ? `(${activeVideo.fileSizeMB} MB)` : ''}`
                          : 'Sumber: Pautan luar'}
                        {' · '}Ditambah {activeVideo.addedAt}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleDeleteVideo(activeVideo)}
                      className="px-3 py-1.5 text-xs font-bold border border-red-700 text-red-700 bg-red-50 flex items-center gap-1 hover:bg-red-100"
                    >
                      <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                      Padam Video
                    </button>
                  </div>
                </div>

                {/* Video List */}
                <div className="lg:col-span-4 space-y-2.5">
                  <p className="text-xs font-bold uppercase tracking-wider" style={{ color: 'var(--il-red)' }}>
                    Senarai Video ({videos.length})
                  </p>
                  <div className="space-y-2 max-h-[360px] overflow-y-auto custom-scroll pr-1">
                    {videos.map((v, idx) => {
                      const isActive = v.id === activeVideo.id;
                      return (
                        <button
                          key={v.id}
                          type="button"
                          onClick={() => setActiveVideoId(v.id)}
                          className="w-full text-left p-3 border-2 flex items-start gap-2.5 transition-colors"
                          style={{
                            backgroundColor: isActive ? 'var(--il-navy)' : 'var(--il-cream)',
                            color: isActive ? 'var(--il-yellow)' : 'var(--il-navy)',
                            borderColor: 'var(--il-navy)',
                          }}
                        >
                          <span className="font-display text-lg shrink-0 tabular-nums">
                            0{idx + 1}
                          </span>
                          <div className="min-w-0">
                            <p className="text-xs sm:text-sm font-bold truncate">{v.title}</p>
                            <p className="text-[11px] opacity-80">
                              {v.sourceType === 'upload' ? 'Fail Dimuat Naik' : 'Pautan Video'}
                            </p>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            ) : (
              <div
                className="p-8 sm:p-10 border-2 border-dashed text-center flex flex-col items-center gap-4"
                style={{
                  backgroundColor: 'var(--il-cream)',
                  borderColor: 'var(--il-navy)',
                }}
              >
                <div
                  className="w-14 h-14 flex items-center justify-center"
                  style={{
                    backgroundColor: 'var(--il-yellow)',
                    color: 'var(--il-navy)',
                    clipPath: 'polygon(14% 0, 100% 0, 86% 100%, 0 100%)',
                  }}
                >
                  <Video className="w-7 h-7" aria-hidden="true" />
                </div>
                <div className="max-w-md space-y-1">
                  <h4 className="font-display text-2xl uppercase" style={{ color: 'var(--il-navy)' }}>
                    Belum Ada Video Tutorial
                  </h4>
                  <p className="text-xs sm:text-sm" style={{ color: 'var(--il-text)' }}>
                    Muat naik rakaman demonstrasi Kit AR Ilustrasi anda (MP4/WebM) atau masukkan pautan YouTube / Google Drive supaya murid boleh menonton terus di sini.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setShowAddVideo(true)}
                  className="poly-btn px-6 py-3 font-display text-lg uppercase flex items-center gap-2"
                  style={{
                    backgroundColor: 'var(--il-red)',
                    color: 'var(--il-white)',
                    boxShadow: '4px 4px 0 var(--il-navy)',
                  }}
                >
                  <Upload className="w-4 h-4" aria-hidden="true" />
                  <span>Hantar Video Pertama</span>
                </button>
              </div>
            )}
          </div>
        </section>

        {/* Honest AR Capability Notice & Editable App Link */}
        <div
          className="p-4 sm:p-5 border-2 flex flex-col md:flex-row md:items-center justify-between gap-4"
          style={{
            backgroundColor: 'var(--il-white)',
            borderColor: 'var(--il-navy)',
            boxShadow: '4px 4px 0 var(--il-blue)',
          }}
        >
          <div className="flex items-start gap-3">
            <AlertCircle
              className="w-5 h-5 shrink-0 mt-0.5"
              style={{ color: 'var(--il-red)' }}
              aria-hidden="true"
            />
            <p className="text-xs sm:text-sm leading-relaxed" style={{ color: 'var(--il-navy)' }}>
              {config.arMarkerNote}
            </p>
          </div>
          {isRealUrl && (
            <a
              href={config.arAppLinkPlaceholder}
              target="_blank"
              rel="noopener noreferrer"
              className="poly-btn px-4 py-2.5 text-xs font-bold whitespace-nowrap shrink-0 flex items-center gap-1.5"
              style={{ backgroundColor: 'var(--il-blue)', color: 'var(--il-white)' }}
            >
              <span>Buka Aplikasi AR</span>
              <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          )}
        </div>

        {/* Step selector strip & Progress bar */}
        <div className="space-y-3">
          <div className="flex items-center justify-between text-xs font-bold uppercase tracking-wider" style={{ color: 'var(--il-navy)' }}>
            <span>
              Kemajuan: {step.stepNumber} daripada {steps.length}
            </span>
            <span className="tabular-nums">{progressPct}%</span>
          </div>
          <div
            className="w-full h-3.5 border-2 overflow-hidden"
            style={{ backgroundColor: 'var(--il-white)', borderColor: 'var(--il-navy)' }}
          >
            <div
              className="h-full transition-all duration-300"
              style={{
                width: `${progressPct}%`,
                background: 'linear-gradient(90deg, var(--il-red) 0%, var(--il-yellow) 55%, var(--il-blue) 100%)',
              }}
            />
          </div>

          <div className="grid grid-cols-3 sm:grid-cols-6 gap-2 pt-1">
            {steps.map((s, idx) => {
              const active = idx === currentIdx;
              const visited = idx < currentIdx;
              return (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => setCurrentIdx(idx)}
                  className="px-2 py-2.5 text-[11px] sm:text-xs font-bold border-2 transition-transform hover:-translate-y-0.5 text-center"
                  style={{
                    backgroundColor: active
                      ? 'var(--il-navy)'
                      : visited
                      ? 'var(--il-yellow)'
                      : 'var(--il-white)',
                    color: active ? 'var(--il-yellow)' : 'var(--il-navy)',
                    borderColor: 'var(--il-navy)',
                    boxShadow: active ? '3px 3px 0 var(--il-red)' : 'none',
                  }}
                >
                  <span className="block font-display text-sm sm:text-base">{s.stepNumber}</span>
                  <span className="hidden sm:block truncate">{s.title}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Active Step Manual Panel */}
        <article
          key={step.id}
          className="border-2 grid grid-cols-1 lg:grid-cols-12 overflow-hidden animate-pop-in"
          style={{
            backgroundColor: 'var(--il-white)',
            borderColor: 'var(--il-navy)',
            boxShadow: '8px 8px 0 var(--il-navy)',
          }}
        >
          {/* Left: Visual guide / editable marker image */}
          <div
            className="lg:col-span-5 p-6 flex flex-col justify-between border-b-2 lg:border-b-0 lg:border-r-2"
            style={{
              backgroundColor: 'var(--il-deep-navy)',
              borderColor: 'var(--il-navy)',
              color: 'var(--il-white)',
            }}
          >
            <div className="flex items-center justify-between gap-2">
              <span
                className="poly-btn px-3 py-1 font-display text-lg uppercase"
                style={{ backgroundColor: 'var(--il-yellow)', color: 'var(--il-navy)' }}
              >
                {step.stepNumber}
              </span>
              <span className="text-[11px] font-semibold text-white/70">
                Panduan Visual
              </span>
            </div>

            <div
              className="my-6 aspect-[4/3] w-full flex items-center justify-center p-3 border-2 overflow-hidden"
              style={{
                backgroundColor: 'var(--il-cream)',
                borderColor: 'var(--il-yellow)',
              }}
            >
              <img
                src={step.imageUrl}
                alt={`${step.stepNumber} - ${step.title}`}
                referrerPolicy="no-referrer"
                className="w-full h-full object-contain"
              />
            </div>

            <p className="text-[11px] leading-relaxed text-white/80">
              {step.markerPlaceholderLabel}
            </p>
          </div>

          {/* Right: Instructions & Tip */}
          <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between gap-6">
            <div>
              <h3
                className="font-display text-3xl sm:text-4xl uppercase leading-tight"
                style={{ color: 'var(--il-navy)' }}
              >
                {step.title}
              </h3>
              <p className="mt-2 text-sm sm:text-base font-medium" style={{ color: 'var(--il-text)' }}>
                {step.summary}
              </p>

              <ol className="mt-6 space-y-3">
                {step.instructions.map((ins, i) => (
                  <li
                    key={i}
                    className="flex items-start gap-3 p-3.5 border"
                    style={{
                      backgroundColor: 'var(--il-cream)',
                      borderColor: 'rgba(7,23,47,0.18)',
                    }}
                  >
                    <span
                      className="w-7 h-7 shrink-0 flex items-center justify-center font-display text-base tabular-nums"
                      style={{
                        backgroundColor: 'var(--il-blue)',
                        color: 'var(--il-white)',
                        clipPath: 'polygon(14% 0, 100% 0, 86% 100%, 0 100%)',
                      }}
                    >
                      {i + 1}
                    </span>
                    <span className="text-sm leading-relaxed" style={{ color: 'var(--il-navy)' }}>
                      {ins}
                    </span>
                  </li>
                ))}
              </ol>

              <div
                className="mt-5 p-4 border-2"
                style={{
                  backgroundColor: 'rgba(255, 198, 41, 0.24)',
                  borderColor: 'var(--il-navy)',
                }}
              >
                <p className="text-xs font-extrabold uppercase tracking-wider" style={{ color: 'var(--il-red)' }}>
                  Tip Penjaga Geometri
                </p>
                <p className="mt-1 text-sm font-medium" style={{ color: 'var(--il-navy)' }}>
                  {step.tip}
                </p>
              </div>
            </div>

            {/* Interactive Reflection Box on final step */}
            {currentIdx === steps.length - 1 && (
              <div
                className="p-5 border-2 space-y-3"
                style={{
                  backgroundColor: 'var(--il-cream)',
                  borderColor: 'var(--il-navy)',
                }}
              >
                <p className="font-display text-xl uppercase" style={{ color: 'var(--il-navy)' }}>
                  Refleksi Ringkas Murid
                </p>
                <div className="flex flex-wrap gap-2">
                  {(
                    [
                      { id: 'mudah', label: 'Mudah Difahami' },
                      { id: 'sederhana', label: 'Sederhana' },
                      { id: 'mencabar', label: 'Mencabar' },
                    ] as const
                  ).map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setReflectionMood(opt.id)}
                      className="px-3 py-1.5 text-xs font-bold border-2 transition-colors"
                      style={{
                        backgroundColor: reflectionMood === opt.id ? 'var(--il-navy)' : 'var(--il-white)',
                        color: reflectionMood === opt.id ? 'var(--il-yellow)' : 'var(--il-navy)',
                        borderColor: 'var(--il-navy)',
                      }}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
                <textarea
                  value={reflectionText}
                  onChange={(e) => setReflectionText(e.target.value)}
                  rows={2}
                  placeholder="Tulis satu perkara baharu yang kamu pelajari selepas menggunakan Kit AR..."
                  className="w-full p-3 text-sm border-2 bg-white"
                  style={{ borderColor: 'var(--il-navy)', color: 'var(--il-navy)' }}
                />
                <div className="flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={saveReflection}
                    className="poly-btn px-4 py-2 text-xs font-bold flex items-center gap-1.5"
                    style={{ backgroundColor: 'var(--il-blue)', color: 'var(--il-white)' }}
                  >
                    <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Simpan Refleksi (Pelayar Ini)</span>
                  </button>
                  {savedNotice && (
                    <span className="text-xs font-bold" style={{ color: 'var(--il-navy)' }}>
                      Refleksi disimpan pada peranti ini!
                    </span>
                  )}
                </div>
              </div>
            )}

            {/* Prev / Next Navigation */}
            <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t-2" style={{ borderColor: 'rgba(7,23,47,0.12)' }}>
              <button
                type="button"
                onClick={() => setCurrentIdx((i) => Math.max(0, i - 1))}
                disabled={currentIdx === 0}
                className="poly-btn px-5 py-2.5 text-sm font-bold flex items-center gap-1.5 border-2 disabled:opacity-40"
                style={{
                  backgroundColor: 'var(--il-white)',
                  color: 'var(--il-navy)',
                  borderColor: 'var(--il-navy)',
                }}
              >
                <ChevronLeft className="w-4 h-4" aria-hidden="true" />
                <span>Sebelumnya</span>
              </button>

              {currentIdx < steps.length - 1 ? (
                <button
                  type="button"
                  onClick={() => setCurrentIdx((i) => Math.min(steps.length - 1, i + 1))}
                  className="poly-btn px-6 py-2.5 text-sm font-bold flex items-center gap-1.5"
                  style={{
                    backgroundColor: 'var(--il-red)',
                    color: 'var(--il-white)',
                    boxShadow: '3px 3px 0 var(--il-navy)',
                  }}
                >
                  <span>Langkah Seterusnya</span>
                  <ChevronRight className="w-4 h-4" aria-hidden="true" />
                </button>
              ) : (
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => setCurrentIdx(0)}
                    className="poly-btn px-4 py-2.5 text-xs font-bold flex items-center gap-1.5 border-2"
                    style={{
                      backgroundColor: 'var(--il-yellow)',
                      color: 'var(--il-navy)',
                      borderColor: 'var(--il-navy)',
                    }}
                  >
                    <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Ulang Langkah</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      onNavigate('aktiviti');
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className="poly-btn px-5 py-2.5 text-xs sm:text-sm font-bold flex items-center gap-1.5"
                    style={{ backgroundColor: 'var(--il-navy)', color: 'var(--il-yellow)' }}
                  >
                    <span>Pergi ke Aktiviti</span>
                    <ChevronRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              )}
            </div>
          </div>
        </article>
      </div>
    </GeometricBg>
  );
};
