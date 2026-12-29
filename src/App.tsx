/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { AboutInfo, PageId, SiteConfig, TutorialVideo } from './types';
import { DEFAULT_CONFIG, STORAGE_KEY } from './data/defaultContent';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { MenuPage } from './components/MenuPage';
import { KenaliSection } from './components/KenaliSection';
import { PembelajaranSection } from './components/PembelajaranSection';
import { TutorialSection } from './components/TutorialSection';
import { AktivitiSection } from './components/AktivitiSection';
import { KuizSection } from './components/KuizSection';
import { GaleriSection } from './components/GaleriSection';
import { TentangSection } from './components/TentangSection';
import { AdminEditModal, AdminTab } from './components/AdminEditModal';
import { Footer } from './components/Footer';

function loadConfig(): SiteConfig {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_CONFIG;
    const parsed = JSON.parse(raw) as Partial<SiteConfig>;

    const parsedAbout = parsed.about as Partial<AboutInfo> | undefined;
    // Upgrade legacy placeholder About values automatically while keeping custom user edits
    const hasLegacyPlaceholder =
      !parsedAbout ||
      parsedAbout.developerName === '[MASUKKAN NAMA PEMBANGUN]' ||
      !parsedAbout.profilePhoto;

    const mergedAbout: AboutInfo = hasLegacyPlaceholder
      ? {
          ...DEFAULT_CONFIG.about,
          ...(parsedAbout && parsedAbout.supervisor !== '[MASUKKAN NAMA PENSYARAH PEMBIMBING]'
            ? { supervisor: parsedAbout.supervisor || DEFAULT_CONFIG.about.supervisor }
            : {}),
          ...(parsedAbout &&
          parsedAbout.googleSitesUrl !== '[MASUKKAN URL LAMAN WEB YANG DIHOSKAN]'
            ? { googleSitesUrl: parsedAbout.googleSitesUrl || DEFAULT_CONFIG.about.googleSitesUrl }
            : {}),
        }
      : {
          ...DEFAULT_CONFIG.about,
          ...parsedAbout,
          galleryPhotos:
            Array.isArray(parsedAbout.galleryPhotos)
              ? parsedAbout.galleryPhotos
              : DEFAULT_CONFIG.about.galleryPhotos,
        };

    const cleanedSteps = Array.isArray(parsed.tutorialSteps)
      ? parsed.tutorialSteps.map((s) => ({
          ...s,
          markerPlaceholderLabel: s.markerPlaceholderLabel
            ? s.markerPlaceholderLabel
                .replace(/^Ruang Gambar:\s*/i, '')
                .replace(/\s*\(boleh [^)]*\)/i, '')
            : s.markerPlaceholderLabel,
        }))
      : DEFAULT_CONFIG.tutorialSteps;

    return {
      ...DEFAULT_CONFIG,
      ...parsed,
      colors: { ...DEFAULT_CONFIG.colors, ...(parsed.colors || {}) },
      images: { ...DEFAULT_CONFIG.images, ...(parsed.images || {}) },
      navLabels: { ...DEFAULT_CONFIG.navLabels, ...(parsed.navLabels || {}) },
      hero: { ...DEFAULT_CONFIG.hero, ...(parsed.hero || {}) },
      curriculum: { ...DEFAULT_CONFIG.curriculum, ...(parsed.curriculum || {}) },
      kenali: { ...DEFAULT_CONFIG.kenali, ...(parsed.kenali || {}) },
      tutorialSteps: cleanedSteps,
      arAppLinkPlaceholder:
        parsed.arAppLinkPlaceholder === '[MASUKKAN PAUTAN APLIKASI AR]'
          ? ''
          : parsed.arAppLinkPlaceholder ?? DEFAULT_CONFIG.arAppLinkPlaceholder,
      activities: { ...DEFAULT_CONFIG.activities, ...(parsed.activities || {}) },
      tutorialVideos: Array.isArray(parsed.tutorialVideos)
        ? parsed.tutorialVideos
        : DEFAULT_CONFIG.tutorialVideos,
      about: mergedAbout,
    };
  } catch {
    return DEFAULT_CONFIG;
  }
}

export default function App() {
  const [config, setConfig] = useState<SiteConfig>(() => loadConfig());
  const [activePage, setActivePage] = useState<PageId>('home');
  const [adminOpen, setAdminOpen] = useState(false);
  const [adminTab, setAdminTab] = useState<AdminTab>('teks');

  // Sync editable color theme to CSS custom properties
  useEffect(() => {
    const root = document.documentElement;
    root.style.setProperty('--il-navy', config.colors.navy);
    root.style.setProperty('--il-deep-navy', config.colors.deepNavy);
    root.style.setProperty('--il-red', config.colors.red);
    root.style.setProperty('--il-yellow', config.colors.yellow);
    root.style.setProperty('--il-blue', config.colors.blue);
    root.style.setProperty('--il-light-blue', config.colors.lightBlue);
    root.style.setProperty('--il-cream', config.colors.cream);
    root.style.setProperty('--il-white', config.colors.white);
    root.style.setProperty('--il-text', config.colors.text);
    root.style.setProperty('--il-orange', config.colors.orange);
  }, [config.colors]);

  const handleSaveConfig = (next: SiteConfig) => {
    setConfig(next);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // ignore quota exceeded error gracefully
    }
  };

  const handleUpdateAbout = (nextAbout: AboutInfo) => {
    handleSaveConfig({ ...config, about: nextAbout });
  };

  const handleUpdateVideos = (nextVideos: TutorialVideo[]) => {
    handleSaveConfig({ ...config, tutorialVideos: nextVideos });
  };

  const openAdminAtTab = (tab: AdminTab) => {
    setAdminTab(tab);
    setAdminOpen(true);
  };

  const handleResetDefault = () => {
    setConfig(DEFAULT_CONFIG);
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // ignore storage errors
    }
  };

  return (
    <div
      className="min-h-screen flex flex-col"
      style={{ backgroundColor: 'var(--il-cream)', color: 'var(--il-text)' }}
    >
      <Navbar
        brandName={config.brandName}
        navLabels={config.navLabels}
        activePage={activePage}
        onNavigate={setActivePage}
        onOpenAdmin={() => openAdminAtTab('teks')}
      />

      <main className="flex-1">
        {activePage === 'home' && (
          <HeroSection
            hero={config.hero}
            images={config.images}
            onNavigate={setActivePage}
          />
        )}
        {activePage === 'menu' && (
          <MenuPage images={config.images} onNavigate={setActivePage} />
        )}
        {activePage === 'kenali' && (
          <KenaliSection config={config} onNavigate={setActivePage} />
        )}
        {activePage === 'pembelajaran' && (
          <PembelajaranSection
            config={config}
            onNavigate={setActivePage}
          />
        )}
        {activePage === 'tutorial' && (
          <TutorialSection
            config={config}
            onNavigate={setActivePage}
            onUpdateVideos={handleUpdateVideos}
          />
        )}
        {activePage === 'aktiviti' && (
          <AktivitiSection config={config} onNavigate={setActivePage} />
        )}
        {activePage === 'kuiz' && (
          <KuizSection config={config} onNavigate={setActivePage} />
        )}
        {activePage === 'galeri' && (
          <GaleriSection
            config={config}
            onOpenAdmin={() => openAdminAtTab('imej')}
          />
        )}
        {activePage === 'tentang' && (
          <TentangSection
            config={config}
            onUpdateAbout={handleUpdateAbout}
            onOpenAdminTab={openAdminAtTab}
          />
        )}
      </main>

      <Footer
        brandName={config.brandName}
        subjectLine={config.subjectLine}
        onNavigate={setActivePage}
        onOpenAdmin={() => openAdminAtTab('teks')}
      />

      <AdminEditModal
        open={adminOpen}
        config={config}
        initialTab={adminTab}
        onClose={() => setAdminOpen(false)}
        onSave={handleSaveConfig}
        onResetDefault={handleResetDefault}
      />
    </div>
  );
}
