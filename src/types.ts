export type PageId =
  | 'home'
  | 'menu'
  | 'kenali'
  | 'pembelajaran'
  | 'tutorial'
  | 'aktiviti'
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
  aktiviti: string;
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

export interface TutorialVideo {
  id: string;
  title: string;
  description: string;
  sourceType: 'upload' | 'url';
  url?: string;
  fileName?: string;
  fileSizeMB?: string;
  addedAt: string;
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
  activities: {
    mcq: McqActivityItem[];
    trueFalse: TrueFalseItem[];
    matchPairs: MatchPair[];
    revealCards: RevealCard[];
    creativePrompts: CreativePrompt[];
  };
  quizQuestions: QuizQuestion[];
  galleryTitle: string;
  galleryItems: GalleryItem[];
  about: AboutInfo;
}
