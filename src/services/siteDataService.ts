import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  limit,
  onSnapshot,
  query,
  serverTimestamp,
  setDoc,
  Timestamp,
  updateDoc,
  where,
} from 'firebase/firestore';
import {
  ALL_PAGE_IDS,
  CloudVideoType,
  NavLabels,
  PageId,
  PageStyle,
  SiteConfig,
  SiteImages,
  ThemeColors,
  TutorialVideo,
} from '../types';
import { DEFAULT_CONFIG, DEFAULT_PAGE_STYLES } from '../data/defaultContent';
import { db, handleFirestoreError, OperationType } from '../firebase';
import { estimateJsonBytes } from '../utils/imageCompressor';

const SITE_CONFIG_COL = 'site_config';
const THEME_DOC_ID = 'theme';
const SITE_PAGES_COL = 'site_pages';
const VIDEOS_COL = 'tutorial_videos';

const MAX_SAFE_DOC_BYTES = 850_000;

function formatTimestamp(ts: unknown): string {
  if (ts instanceof Timestamp) {
    return ts.toDate().toLocaleDateString('ms-MY');
  }
  return new Date().toLocaleDateString('ms-MY');
}

export function extractPageContent(config: SiteConfig, pageId: PageId): Record<string, unknown> {
  switch (pageId) {
    case 'home':
      return {
        hero: config.hero,
        heroBg: config.images.heroBg,
        mascotHero: config.images.mascotHero,
      };
    case 'menu':
      return {
        heading: config.pageHeadings.menu,
        menuItems: config.menuItems,
        mascotBust: config.images.mascotBust,
      };
    case 'kenali':
      return {
        heading: config.pageHeadings.kenali,
        kenali: config.kenali,
        mascotFront: config.images.mascotFront,
      };
    case 'pembelajaran':
      return {
        heading: config.pageHeadings.pembelajaran,
        learningTopics: config.learningTopics,
        mascotAlert: config.images.mascotAlert,
      };
    case 'tutorial':
      return {
        heading: config.pageHeadings.tutorial,
        arAppLinkPlaceholder: config.arAppLinkPlaceholder,
        arMarkerNote: config.arMarkerNote,
        tutorialSteps: config.tutorialSteps,
        mascotAr: config.images.mascotAr,
      };
    case 'kuiz':
      return {
        heading: config.pageHeadings.kuiz,
        quizQuestions: config.quizQuestions,
      };
    case 'galeri':
      return {
        galleryEyebrow: config.galleryEyebrow,
        galleryTitle: config.galleryTitle,
        galleryDescription: config.galleryDescription,
        galleryItems: config.galleryItems,
      };
    case 'tentang':
      return {
        heading: config.pageHeadings.tentang,
        about: config.about,
      };
  }
}

function mergePageIntoConfig(
  base: SiteConfig,
  pageId: PageId,
  pageStyleRaw: Partial<PageStyle> | undefined,
  contentRaw: Record<string, unknown> | undefined
): SiteConfig {
  const next: SiteConfig = {
    ...base,
    pageStyles: {
      ...base.pageStyles,
      [pageId]: {
        ...DEFAULT_PAGE_STYLES[pageId],
        ...(pageStyleRaw || {}),
      },
    },
  };

  if (!contentRaw) return next;

  switch (pageId) {
    case 'home': {
      if (contentRaw.hero && typeof contentRaw.hero === 'object') {
        next.hero = { ...base.hero, ...(contentRaw.hero as SiteConfig['hero']) };
      }
      if (typeof contentRaw.heroBg === 'string' && contentRaw.heroBg.trim()) {
        next.images = { ...next.images, heroBg: contentRaw.heroBg };
      }
      if (typeof contentRaw.mascotHero === 'string' && contentRaw.mascotHero.trim()) {
        next.images = { ...next.images, mascotHero: contentRaw.mascotHero };
      }
      break;
    }
    case 'menu': {
      if (contentRaw.heading && typeof contentRaw.heading === 'object') {
        next.pageHeadings = {
          ...next.pageHeadings,
          menu: { ...base.pageHeadings.menu, ...(contentRaw.heading as SiteConfig['pageHeadings']['menu']) },
        };
      }
      if (Array.isArray(contentRaw.menuItems)) {
        next.menuItems = (contentRaw.menuItems as SiteConfig['menuItems']).filter(
          (item) => (item.id as string) !== 'aktiviti'
        );
      }
      if (typeof contentRaw.mascotBust === 'string' && contentRaw.mascotBust.trim()) {
        next.images = { ...next.images, mascotBust: contentRaw.mascotBust };
      }
      break;
    }
    case 'kenali': {
      if (contentRaw.heading && typeof contentRaw.heading === 'object') {
        next.pageHeadings = {
          ...next.pageHeadings,
          kenali: {
            ...base.pageHeadings.kenali,
            ...(contentRaw.heading as SiteConfig['pageHeadings']['kenali']),
          },
        };
      }
      if (contentRaw.kenali && typeof contentRaw.kenali === 'object') {
        next.kenali = { ...base.kenali, ...(contentRaw.kenali as SiteConfig['kenali']) };
      }
      if (typeof contentRaw.mascotFront === 'string' && contentRaw.mascotFront.trim()) {
        next.images = { ...next.images, mascotFront: contentRaw.mascotFront };
      }
      break;
    }
    case 'pembelajaran': {
      if (contentRaw.heading && typeof contentRaw.heading === 'object') {
        next.pageHeadings = {
          ...next.pageHeadings,
          pembelajaran: {
            ...base.pageHeadings.pembelajaran,
            ...(contentRaw.heading as SiteConfig['pageHeadings']['pembelajaran']),
          },
        };
      }
      if (Array.isArray(contentRaw.learningTopics)) {
        next.learningTopics = contentRaw.learningTopics as SiteConfig['learningTopics'];
      }
      if (typeof contentRaw.mascotAlert === 'string' && contentRaw.mascotAlert.trim()) {
        next.images = { ...next.images, mascotAlert: contentRaw.mascotAlert };
      }
      break;
    }
    case 'tutorial': {
      if (contentRaw.heading && typeof contentRaw.heading === 'object') {
        next.pageHeadings = {
          ...next.pageHeadings,
          tutorial: {
            ...base.pageHeadings.tutorial,
            ...(contentRaw.heading as SiteConfig['pageHeadings']['tutorial']),
          },
        };
      }
      if (typeof contentRaw.arAppLinkPlaceholder === 'string') {
        next.arAppLinkPlaceholder = contentRaw.arAppLinkPlaceholder;
      }
      if (typeof contentRaw.arMarkerNote === 'string') {
        next.arMarkerNote = contentRaw.arMarkerNote;
      }
      if (Array.isArray(contentRaw.tutorialSteps)) {
        next.tutorialSteps = contentRaw.tutorialSteps as SiteConfig['tutorialSteps'];
      }
      if (typeof contentRaw.mascotAr === 'string' && contentRaw.mascotAr.trim()) {
        next.images = { ...next.images, mascotAr: contentRaw.mascotAr };
      }
      break;
    }
    case 'kuiz': {
      if (contentRaw.heading && typeof contentRaw.heading === 'object') {
        next.pageHeadings = {
          ...next.pageHeadings,
          kuiz: {
            ...base.pageHeadings.kuiz,
            ...(contentRaw.heading as SiteConfig['pageHeadings']['kuiz']),
          },
        };
      }
      if (Array.isArray(contentRaw.quizQuestions)) {
        next.quizQuestions = contentRaw.quizQuestions as SiteConfig['quizQuestions'];
      }
      break;
    }
    case 'galeri': {
      if (typeof contentRaw.galleryEyebrow === 'string') {
        next.galleryEyebrow = contentRaw.galleryEyebrow;
      }
      if (typeof contentRaw.galleryTitle === 'string') {
        next.galleryTitle = contentRaw.galleryTitle;
      }
      if (typeof contentRaw.galleryDescription === 'string') {
        next.galleryDescription = contentRaw.galleryDescription;
      }
      if (Array.isArray(contentRaw.galleryItems)) {
        next.galleryItems = contentRaw.galleryItems as SiteConfig['galleryItems'];
      }
      break;
    }
    case 'tentang': {
      if (contentRaw.heading && typeof contentRaw.heading === 'object') {
        next.pageHeadings = {
          ...next.pageHeadings,
          tentang: {
            ...base.pageHeadings.tentang,
            ...(contentRaw.heading as SiteConfig['pageHeadings']['tentang']),
          },
        };
      }
      if (contentRaw.about && typeof contentRaw.about === 'object') {
        next.about = { ...base.about, ...(contentRaw.about as SiteConfig['about']) };
      }
      break;
    }
  }
  return next;
}

export async function fetchSiteConfigFromCloud(): Promise<SiteConfig> {
  let merged: SiteConfig = {
    ...DEFAULT_CONFIG,
    pageStyles: { ...DEFAULT_PAGE_STYLES },
  };

  // 1) Fetch global theme config doc
  try {
    const themeRef = doc(db, SITE_CONFIG_COL, THEME_DOC_ID);
    const themeSnap = await getDoc(themeRef);
    if (themeSnap.exists()) {
      const data = themeSnap.data();
      merged = {
        ...merged,
        brandName: typeof data.brandName === 'string' && data.brandName.trim() ? data.brandName : merged.brandName,
        subjectLine: typeof data.subjectLine === 'string' ? data.subjectLine : merged.subjectLine,
        colors: { ...merged.colors, ...((data.colors as Partial<ThemeColors>) || {}) },
        images: { ...merged.images, ...((data.images as Partial<SiteImages>) || {}) },
        navLabels: { ...merged.navLabels, ...((data.navLabels as Partial<NavLabels>) || {}) },
      };
    }
  } catch (error) {
    console.warn('Could not load theme config, using defaults:', error);
  }

  // 2) Fetch all 8 per-page documents in one bounded query matching firestore.rules
  try {
    const pagesQuery = query(
      collection(db, SITE_PAGES_COL),
      where('pageId', 'in', ALL_PAGE_IDS),
      limit(15)
    );
    const pagesSnap = await getDocs(pagesQuery);
    pagesSnap.forEach((docSnap) => {
      const data = docSnap.data();
      const pageId = data.pageId as PageId;
      if (ALL_PAGE_IDS.includes(pageId)) {
        merged = mergePageIntoConfig(
          merged,
          pageId,
          data.pageStyle as Partial<PageStyle> | undefined,
          data.content as Record<string, unknown> | undefined
        );
      }
    });
  } catch (error) {
    console.warn('Could not load page documents in batch, retrying per page:', error);
    const results = await Promise.allSettled(
      ALL_PAGE_IDS.map((pid) => getDoc(doc(db, SITE_PAGES_COL, pid)))
    );
    results.forEach((res) => {
      if (res.status === 'fulfilled' && res.value.exists()) {
        const data = res.value.data();
        const pageId = data.pageId as PageId;
        if (ALL_PAGE_IDS.includes(pageId)) {
          merged = mergePageIntoConfig(
            merged,
            pageId,
            data.pageStyle as Partial<PageStyle> | undefined,
            data.content as Record<string, unknown> | undefined
          );
        }
      }
    });
  }

  return merged;
}

/**
 * Live subscription to global theme and per-page documents so every visitor
 * automatically sees saved images and text updates, with per-page getDoc
 * fallback if the bounded batch listener fails.
 */
export function subscribeSiteConfig(onConfig: (config: SiteConfig) => void): () => void {
  let themeData: Record<string, unknown> | null = null;
  const pagesMap = new Map<PageId, { pageStyle?: Partial<PageStyle>; content?: Record<string, unknown> }>();

  const emit = () => {
    let merged: SiteConfig = {
      ...DEFAULT_CONFIG,
      pageStyles: { ...DEFAULT_PAGE_STYLES },
    };

    if (themeData) {
      merged = {
        ...merged,
        brandName:
          typeof themeData.brandName === 'string' && themeData.brandName.trim()
            ? themeData.brandName
            : merged.brandName,
        subjectLine: typeof themeData.subjectLine === 'string' ? themeData.subjectLine : merged.subjectLine,
        colors: { ...merged.colors, ...((themeData.colors as Partial<ThemeColors>) || {}) },
        images: { ...merged.images, ...((themeData.images as Partial<SiteImages>) || {}) },
        navLabels: { ...merged.navLabels, ...((themeData.navLabels as Partial<NavLabels>) || {}) },
      };
    }

    ALL_PAGE_IDS.forEach((pageId) => {
      const entry = pagesMap.get(pageId);
      if (entry) {
        merged = mergePageIntoConfig(merged, pageId, entry.pageStyle, entry.content);
      }
    });

    onConfig(merged);
  };

  let cancelled = false;

  const unsubTheme = onSnapshot(
    doc(db, SITE_CONFIG_COL, THEME_DOC_ID),
    (snap) => {
      if (cancelled) return;
      themeData = snap.exists() ? (snap.data() as Record<string, unknown>) : null;
      emit();
    },
    (error) => {
      console.warn('Theme listener error, falling back to default theme:', error);
    }
  );

  const pagesQuery = query(
    collection(db, SITE_PAGES_COL),
    where('pageId', 'in', ALL_PAGE_IDS),
    limit(15)
  );

  const unsubPages = onSnapshot(
    pagesQuery,
    (snapshot) => {
      if (cancelled) return;
      pagesMap.clear();
      snapshot.forEach((docSnap) => {
        const data = docSnap.data();
        const pageId = data.pageId as PageId;
        if (ALL_PAGE_IDS.includes(pageId)) {
          pagesMap.set(pageId, {
            pageStyle: data.pageStyle as Partial<PageStyle> | undefined,
            content: data.content as Record<string, unknown> | undefined,
          });
        }
      });
      emit();
    },
    async (error) => {
      console.warn('Pages listener error, falling back to per-page reads:', error);
      const results = await Promise.allSettled(
        ALL_PAGE_IDS.map((pid) => getDoc(doc(db, SITE_PAGES_COL, pid)))
      );
      if (cancelled) return;
      let loadedAny = false;
      results.forEach((res) => {
        if (res.status === 'fulfilled' && res.value.exists()) {
          const data = res.value.data();
          const pageId = data.pageId as PageId;
          if (ALL_PAGE_IDS.includes(pageId)) {
            pagesMap.set(pageId, {
              pageStyle: data.pageStyle as Partial<PageStyle> | undefined,
              content: data.content as Record<string, unknown> | undefined,
            });
            loadedAny = true;
          }
        }
      });
      if (loadedAny) emit();
    }
  );

  return () => {
    cancelled = true;
    unsubTheme();
    unsubPages();
  };
}

export async function saveGlobalThemeToCloud(
  userId: string,
  payload: {
    brandName: string;
    subjectLine: string;
    colors: ThemeColors;
    images: SiteImages;
    navLabels: NavLabels;
  }
): Promise<void> {
  const cleanPayload = {
    brandName: payload.brandName.trim().slice(0, 80) || DEFAULT_CONFIG.brandName,
    subjectLine: payload.subjectLine.trim().slice(0, 200),
    colors: payload.colors,
    images: payload.images,
    navLabels: payload.navLabels,
    updatedBy: userId,
    updatedAt: serverTimestamp(),
  };

  if (estimateJsonBytes(cleanPayload) > MAX_SAFE_DOC_BYTES) {
    throw new Error(
      'Saiz tetapan global terlalu besar (melebihi had Firestore). Gunakan gambar yang lebih kecil atau pautan URL gambar (https://...).'
    );
  }

  const path = `${SITE_CONFIG_COL}/${THEME_DOC_ID}`;
  try {
    await setDoc(doc(db, SITE_CONFIG_COL, THEME_DOC_ID), cleanPayload);
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function savePageToCloud(
  userId: string,
  pageId: PageId,
  config: SiteConfig
): Promise<void> {
  const pageStyle = {
    ...DEFAULT_PAGE_STYLES[pageId],
    ...(config.pageStyles[pageId] || {}),
  };
  const content = extractPageContent(config, pageId);

  const sizeCheck = { pageId, pageStyle, content, updatedBy: userId };
  if (estimateJsonBytes(sizeCheck) > MAX_SAFE_DOC_BYTES) {
    throw new Error(
      'Saiz data halaman ini terlalu besar kerana gambar yang dimuat naik. Sila mampatkan gambar atau guna pautan URL gambar (https://...).'
    );
  }

  const path = `${SITE_PAGES_COL}/${pageId}`;
  try {
    await setDoc(doc(db, SITE_PAGES_COL, pageId), {
      pageId,
      pageStyle,
      content,
      updatedBy: userId,
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function deletePageOverrideInCloud(pageId: PageId): Promise<void> {
  const path = `${SITE_PAGES_COL}/${pageId}`;
  try {
    await deleteDoc(doc(db, SITE_PAGES_COL, pageId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

export function subscribeTutorialVideos(
  onVideos: (videos: TutorialVideo[]) => void,
  onError?: (message: string) => void
): () => void {
  const videosQuery = query(
    collection(db, VIDEOS_COL),
    where('videoType', 'in', ['youtube', 'gdrive', 'direct']),
    limit(50)
  );

  return onSnapshot(
    videosQuery,
    (snapshot) => {
      const list: TutorialVideo[] = [];
      snapshot.forEach((docSnap) => {
        const d = docSnap.data();
        list.push({
          id: docSnap.id,
          title: String(d.title || 'Video Tutorial Kit AR'),
          description: String(d.description || ''),
          url: String(d.url || ''),
          videoType: (d.videoType as CloudVideoType) || 'youtube',
          order: typeof d.order === 'number' ? d.order : 0,
          ownerId: String(d.ownerId || ''),
          createdAt: d.createdAt,
          updatedAt: d.updatedAt,
          createdAtLabel: formatTimestamp(d.createdAt),
        });
      });
      list.sort((a, b) => a.order - b.order);
      onVideos(list);
    },
    (error) => {
      console.error('Video listener error:', error);
      onError?.('Tidak dapat memuatkan senarai video tutorial buat masa ini.');
    }
  );
}

export async function createTutorialVideoInCloud(
  userId: string,
  input: {
    title: string;
    description: string;
    url: string;
    videoType: CloudVideoType;
    order: number;
  }
): Promise<string> {
  const id = `vid_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;
  const path = `${VIDEOS_COL}/${id}`;
  try {
    await setDoc(doc(db, VIDEOS_COL, id), {
      title: input.title.trim().slice(0, 160),
      description: input.description.trim().slice(0, 600),
      url: input.url.trim().slice(0, 1000),
      videoType: input.videoType,
      order: Math.max(0, Math.min(10000, Math.round(input.order))),
      ownerId: userId,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
    return id;
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function updateTutorialVideoInCloud(
  videoId: string,
  patch: {
    title: string;
    description: string;
    url: string;
    videoType: CloudVideoType;
    order: number;
  }
): Promise<void> {
  const path = `${VIDEOS_COL}/${videoId}`;
  try {
    await updateDoc(doc(db, VIDEOS_COL, videoId), {
      title: patch.title.trim().slice(0, 160),
      description: patch.description.trim().slice(0, 600),
      url: patch.url.trim().slice(0, 1000),
      videoType: patch.videoType,
      order: Math.max(0, Math.min(10000, Math.round(patch.order))),
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function deleteTutorialVideoInCloud(videoId: string): Promise<void> {
  const path = `${VIDEOS_COL}/${videoId}`;
  try {
    await deleteDoc(doc(db, VIDEOS_COL, videoId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}
