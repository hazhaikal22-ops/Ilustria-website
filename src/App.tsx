/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { AboutInfo, CloudVideoType, PageId, SiteConfig, TutorialVideo } from './types';
import { DEFAULT_CONFIG, DEFAULT_PAGE_STYLES } from './data/defaultContent';
import { useAuth } from './contexts/AuthContext';
import {
  createTutorialVideoInCloud,
  deletePageOverrideInCloud,
  deleteTutorialVideoInCloud,
  fetchSiteConfigFromCloud,
  saveGlobalThemeToCloud,
  savePageToCloud,
  subscribeTutorialVideos,
  updateTutorialVideoInCloud,
} from './services/siteDataService';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { MenuPage } from './components/MenuPage';
import { KenaliSection } from './components/KenaliSection';
import { PembelajaranSection } from './components/PembelajaranSection';
import { TutorialSection } from './components/TutorialSection';
import { KuizSection } from './components/KuizSection';
import { GaleriSection } from './components/GaleriSection';
import { TentangSection } from './components/TentangSection';
import { EditorTarget, PageEditorDrawer } from './components/PageEditorDrawer';
import { Footer } from './components/Footer';

export default function App() {
  const { user, isAdmin } = useAuth();
  const [config, setConfig] = useState<SiteConfig>(DEFAULT_CONFIG);
  const [videos, setVideos] = useState<TutorialVideo[]>([]);
  const [videosError, setVideosError] = useState('');
  const [activePage, setActivePage] = useState<PageId>('home');
  const [editorOpen, setEditorOpen] = useState(false);
  const [editorTarget, setEditorTarget] = useState<EditorTarget>('home');
  const [saving, setSaving] = useState(false);

  // Sync editable global color theme to CSS custom properties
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

  // One-time load of public site theme and all 9 per-page documents from Firestore
  useEffect(() => {
    let active = true;
    fetchSiteConfigFromCloud().then((cloudConfig) => {
      if (active) setConfig(cloudConfig);
    });
    return () => {
      active = false;
    };
  }, []);

  // Live subscription to shared tutorial videos so all visitors see updates immediately
  useEffect(() => {
    const unsub = subscribeTutorialVideos(
      (list) => {
        setVideos(list);
        setVideosError('');
      },
      (errMsg) => setVideosError(errMsg)
    );
    return unsub;
  }, []);

  // Automatically close editor drawer if admin signs out
  useEffect(() => {
    if (!isAdmin && editorOpen) {
      setEditorOpen(false);
    }
  }, [isAdmin, editorOpen]);

  const openPageEditor = (target?: EditorTarget) => {
    if (!isAdmin) return;
    setEditorTarget(target || activePage);
    setEditorOpen(true);
  };

  const handleSavePage = async (pageId: PageId, nextConfig: SiteConfig) => {
    if (!isAdmin || !user) throw new Error('Sila log masuk sebagai pentadbir untuk menyimpan perubahan.');
    setSaving(true);
    try {
      await savePageToCloud(user.uid, pageId, nextConfig);
      setConfig(nextConfig);
    } finally {
      setSaving(false);
    }
  };

  const handleSaveGlobal = async (nextConfig: SiteConfig) => {
    if (!isAdmin || !user) throw new Error('Sila log masuk sebagai pentadbir untuk menyimpan perubahan.');
    setSaving(true);
    try {
      await saveGlobalThemeToCloud(user.uid, {
        brandName: nextConfig.brandName,
        subjectLine: nextConfig.subjectLine,
        colors: nextConfig.colors,
        images: nextConfig.images,
        navLabels: nextConfig.navLabels,
      });
      setConfig(nextConfig);
    } finally {
      setSaving(false);
    }
  };

  const handleResetPage = async (pageId: PageId) => {
    if (!isAdmin || !user) throw new Error('Sila log masuk sebagai pentadbir.');
    setSaving(true);
    try {
      await deletePageOverrideInCloud(pageId);
      setConfig((prev) => {
        const next: SiteConfig = {
          ...prev,
          pageStyles: {
            ...prev.pageStyles,
            [pageId]: { ...DEFAULT_PAGE_STYLES[pageId] },
          },
        };
        if (pageId === 'home') {
          next.hero = { ...DEFAULT_CONFIG.hero };
          next.images = {
            ...next.images,
            heroBg: DEFAULT_CONFIG.images.heroBg,
            mascotHero: DEFAULT_CONFIG.images.mascotHero,
          };
        } else if (pageId === 'menu') {
          next.pageHeadings = { ...next.pageHeadings, menu: DEFAULT_CONFIG.pageHeadings.menu };
          next.menuItems = DEFAULT_CONFIG.menuItems;
        } else if (pageId === 'kenali') {
          next.pageHeadings = { ...next.pageHeadings, kenali: DEFAULT_CONFIG.pageHeadings.kenali };
          next.kenali = DEFAULT_CONFIG.kenali;
        } else if (pageId === 'pembelajaran') {
          next.pageHeadings = {
            ...next.pageHeadings,
            pembelajaran: DEFAULT_CONFIG.pageHeadings.pembelajaran,
          };
          next.learningTopics = DEFAULT_CONFIG.learningTopics;
        } else if (pageId === 'tutorial') {
          next.pageHeadings = {
            ...next.pageHeadings,
            tutorial: DEFAULT_CONFIG.pageHeadings.tutorial,
          };
          next.arAppLinkPlaceholder = DEFAULT_CONFIG.arAppLinkPlaceholder;
          next.arMarkerNote = DEFAULT_CONFIG.arMarkerNote;
          next.tutorialSteps = DEFAULT_CONFIG.tutorialSteps;
        } else if (pageId === 'kuiz') {
          next.pageHeadings = { ...next.pageHeadings, kuiz: DEFAULT_CONFIG.pageHeadings.kuiz };
          next.quizQuestions = DEFAULT_CONFIG.quizQuestions;
        } else if (pageId === 'galeri') {
          next.galleryEyebrow = DEFAULT_CONFIG.galleryEyebrow;
          next.galleryTitle = DEFAULT_CONFIG.galleryTitle;
          next.galleryDescription = DEFAULT_CONFIG.galleryDescription;
          next.galleryItems = DEFAULT_CONFIG.galleryItems;
        } else if (pageId === 'tentang') {
          next.pageHeadings = {
            ...next.pageHeadings,
            tentang: DEFAULT_CONFIG.pageHeadings.tentang,
          };
          next.about = DEFAULT_CONFIG.about;
        }
        return next;
      });
    } finally {
      setSaving(false);
    }
  };

  const handleUpdateAbout = async (nextAbout: AboutInfo) => {
    const nextConfig: SiteConfig = { ...config, about: nextAbout };
    await handleSavePage('tentang', nextConfig);
  };

  const handleAddVideo = async (input: {
    title: string;
    description: string;
    url: string;
    videoType: CloudVideoType;
  }): Promise<string> => {
    if (!isAdmin || !user) throw new Error('Hanya pentadbir boleh menambah video tutorial.');
    const nextOrder = videos.length > 0 ? Math.max(...videos.map((v) => v.order)) + 1 : 0;
    return createTutorialVideoInCloud(user.uid, { ...input, order: nextOrder });
  };

  const handleDeleteVideo = async (videoId: string) => {
    if (!isAdmin || !user) throw new Error('Hanya pentadbir boleh memadam video tutorial.');
    await deleteTutorialVideoInCloud(videoId);
  };

  const handleSwapVideoOrder = async (a: TutorialVideo, b: TutorialVideo) => {
    if (!isAdmin || !user) throw new Error('Hanya pentadbir boleh menyusun semula video.');
    await Promise.all([
      updateTutorialVideoInCloud(a.id, {
        title: a.title,
        description: a.description,
        url: a.url,
        videoType: a.videoType,
        order: b.order,
      }),
      updateTutorialVideoInCloud(b.id, {
        title: b.title,
        description: b.description,
        url: b.url,
        videoType: b.videoType,
        order: a.order,
      }),
    ]);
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
        isAdmin={isAdmin}
        onNavigate={setActivePage}
        onOpenAdmin={() => openPageEditor(activePage)}
      />

      <main className="flex-1">
        {activePage === 'home' && (
          <HeroSection
            hero={config.hero}
            images={config.images}
            pageStyle={config.pageStyles.home}
            onNavigate={setActivePage}
          />
        )}
        {activePage === 'menu' && (
          <MenuPage
            images={config.images}
            heading={config.pageHeadings.menu}
            items={config.menuItems}
            pageStyle={config.pageStyles.menu}
            onNavigate={setActivePage}
          />
        )}
        {activePage === 'kenali' && (
          <KenaliSection config={config} onNavigate={setActivePage} />
        )}
        {activePage === 'pembelajaran' && (
          <PembelajaranSection config={config} onNavigate={setActivePage} />
        )}
        {activePage === 'tutorial' && (
          <TutorialSection
            config={config}
            videos={videos}
            videosError={videosError}
            isAdmin={isAdmin}
            onNavigate={setActivePage}
            onAddVideo={handleAddVideo}
            onDeleteVideo={handleDeleteVideo}
            onSwapVideoOrder={handleSwapVideoOrder}
          />
        )}
        {activePage === 'kuiz' && (
          <KuizSection config={config} onNavigate={setActivePage} />
        )}
        {activePage === 'galeri' && (
          <GaleriSection
            config={config}
            isAdmin={isAdmin}
            onOpenAdmin={() => openPageEditor('galeri')}
          />
        )}
        {activePage === 'tentang' && (
          <TentangSection
            config={config}
            isAdmin={isAdmin}
            onUpdateAbout={handleUpdateAbout}
            onOpenPageEditor={() => openPageEditor('tentang')}
          />
        )}
      </main>

      <Footer
        brandName={config.brandName}
        subjectLine={config.subjectLine}
        onNavigate={setActivePage}
        onOpenAdmin={() => openPageEditor(activePage)}
      />

      {isAdmin && (
        <PageEditorDrawer
          open={editorOpen}
          config={config}
          initialTarget={editorTarget}
          saving={saving}
          onClose={() => setEditorOpen(false)}
          onSwitchPage={setActivePage}
          onSavePage={handleSavePage}
          onSaveGlobal={handleSaveGlobal}
          onResetPage={handleResetPage}
        />
      )}
    </div>
  );
}
