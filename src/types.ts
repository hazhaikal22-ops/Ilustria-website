export type PageId =
  | 'home'
  | 'menu'
  | 'kenali'
  | 'pembelajaran'
  | 'tutorial'
  | 'kuiz'
  | 'galeri'
  | 'tentang';

export interface ThemeColors {
  navy: string;
  deepNavy: string;
  red: string;
  yellow: string;
  blue: string;
  lightBlue: string;
  cream: string;
  white: string;
  text: string;
  orange: string;
}

export interface SiteImages {
  heroBg: string;
  mascotHero: string;
  mascotFront: string;
  mascotAr: string;
  mascotBust: string;
  mascotAlert: string;
  mascotSheet: string;
}

export interface NavLabels {
  home: string;
  menu: string;
  kenali: string;
  pembelajaran: string;
  tutorial: string;
  kuiz: string;
  galeri: string;
  tentang: string;
}

export interface HeroContent {
  titleTop: string;
  titleHighlight: string;
  subtitle: string;
  description: string;
  ctaLabel: string;
  secondaryCtaLabel: string;
}

export interface CurriculumMeta {
  sk: string;
  sp: string;
  objektif: string;
  kriteria: string;
}

export interface IllustrationFeature {
  id: string;
  title: string;
  description: string;
  accent: 'red' | 'blue' | 'yellow' | 'navy';
}

export interface IllustrationTypeItem {
  id: string;
  category: string;
  title: string;
  summary: string;
  exampleNote: string;
  imageUrl: string;
  accent: 'red' | 'blue' | 'yellow' | 'navy';
}

export interface LearningTopic {
  id: string;
  number: string;
  title: string;
  summary: string;
  detail: string;
  keyPoints: string[];
  accent: 'red' | 'blue' | 'yellow' | 'navy';
  imageUrl?: string;
}

export interface TutorialStep {
  id: string;
  stepNumber: string;
  title: string;
  summary: string;
  instructions: string[];
  tip: string;
  imageUrl: string;
  markerPlaceholderLabel: string;
}

export interface McqActivityItem {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  feedback: string;
}

export interface TrueFalseItem {
  id: string;
  statement: string;
  answer: boolean;
  explanation: string;
}

export interface MatchPair {
  id: string;
  term: string;
  description: string;
}

export interface RevealCard {
  id: string;
  frontTitle: string;
  backContent: string;
  accent: 'red' | 'blue' | 'yellow' | 'navy';
}

export interface CreativePrompt {
  id: string;
  title: string;
  theme: string;
  style: string;
  brief: string;
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: string;
  artist: string;
  description: string;
  imageUrl: string;
  span: 'normal' | 'wide' | 'tall';
  accent: 'red' | 'blue' | 'yellow' | 'navy';
}

export interface AboutPhoto {
  id: string;
  imageUrl: string;
  caption: string;
  objectPosition?: 'top' | 'center' | 'bottom';
}

export const ALL_PAGE_IDS: PageId[] = [
  'home',
  'menu',
  'kenali',
  'pembelajaran',
  'tutorial',
  'kuiz',
  'galeri',
  'tentang',
];

export type CloudVideoType = 'youtube' | 'gdrive' | 'direct';

export interface TutorialVideo {
  id: string;
  title: string;
  description: string;
  url: string;
  videoType: CloudVideoType;
  order: number;
  ownerId: string;
  createdAt?: unknown;
  updatedAt?: unknown;
  createdAtLabel?: string;
}

export interface PageStyle {
  bgColor: string;
  headingColor: string;
  accentColor: string;
  textColor: string;
  textAlign: 'left' | 'center' | 'right';
  mediaPosition: 'left' | 'right' | 'top';
  heroLayout: 'text-left' | 'mascot-left' | 'centered';
  mascotScale: number;
  mascotOffsetY: number;
  spacing: 'compact' | 'normal' | 'spacious';
  sectionOrder: string[];
}

export interface PageHeadingMeta {
  eyebrow: string;
  titlePrefix: string;
  titleHighlight: string;
  description: string;
}

export interface MenuCardItem {
  id: PageId;
  num: string;
  title: string;
  desc: string;
  accent: 'red' | 'navy' | 'yellow' | 'blue' | 'white' | 'deepNavy';
}

export interface AboutInfo {
  developerName: string;
  institution: string;
  program: string;
  supervisor: string;
  artInvolvement: string;
  artPhilosophy: string;
  artInspiration: string;
  profilePhoto: string;
  galleryPhotos: AboutPhoto[];
  purpose: string;
  acknowledgement: string;
  googleSitesUrl: string;
}

export interface SiteConfig {
  brandName: string;
  subjectLine: string;
  colors: ThemeColors;
  images: SiteImages;
  navLabels: NavLabels;
  pageStyles: Record<PageId, PageStyle>;
  pageHeadings: Record<Exclude<PageId, 'home' | 'galeri'>, PageHeadingMeta>;
  menuItems: MenuCardItem[];
  hero: HeroContent;
  curriculum: CurriculumMeta;
  kenali: {
    definitionTitle: string;
    definitionText: string;
    functions: IllustrationFeature[];
    characteristics: IllustrationFeature[];
    types: IllustrationTypeItem[];
  };
  learningTopics: LearningTopic[];
  arAppLinkPlaceholder: string;
  arMarkerNote: string;
  tutorialSteps: TutorialStep[];
  tutorialVideos: TutorialVideo[];
  quizQuestions: QuizQuestion[];
  galleryTitle: string;
  galleryDescription: string;
  galleryEyebrow: string;
  galleryItems: GalleryItem[];
  about: AboutInfo;
}
