import React from 'react';
import {
  Palette,
  BookOpen,
  ScanLine,
  Puzzle,
  Award,
  Image as ImageIcon,
  UserCheck,
  ArrowRight,
} from 'lucide-react';
import { PageId, SiteImages } from '../types';
import { GeometricBg } from './GeometricBg';

interface MenuPageProps {
  images: SiteImages;
  onNavigate: (page: PageId) => void;
}

const MENU_ITEMS: {
  id: PageId;
  num: string;
  title: string;
  desc: string;
  bg: string;
  text: string;
  numColor: string;
  clipClass: string;
  icon: React.FC<{ className?: string }>;
}[] = [
  {
    id: 'kenali',
    num: '01',
    title: 'Kenali Ilustrasi',
    desc: 'Definisi, fungsi, ciri-ciri dan jenis ilustrasi melalui kad interaktif.',
    bg: 'var(--il-red)',
    text: 'var(--il-white)',
    numColor: 'var(--il-yellow)',
    clipClass: 'poly-card-a',
    icon: Palette,
  },
  {
    id: 'pembelajaran',
    num: '02',
    title: 'Pembelajaran',
    desc: 'Nota visual berstruktur, konsep asas, teknik Low Poly dan teknologi AR.',
    bg: 'var(--il-navy)',
    text: 'var(--il-white)',
    numColor: 'var(--il-light-blue)',
    clipClass: 'poly-card-b',
    icon: BookOpen,
  },
  {
    id: 'tutorial',
    num: '03',
    title: 'Tutorial',
    desc: 'Manual 6 langkah interaktif menggunakan Kit AR Ilustrasi bersama maskot.',
    bg: 'var(--il-yellow)',
    text: 'var(--il-navy)',
    numColor: 'var(--il-red)',
    clipClass: 'poly-card-a',
    icon: ScanLine,
  },
  {
    id: 'aktiviti',
    num: '04',
    title: 'Aktiviti',
    desc: 'Pilihan berganda, betul/salah, padanan konsep, kad dedah dan cabaran lakaran.',
    bg: 'var(--il-blue)',
    text: 'var(--il-white)',
    numColor: 'var(--il-yellow)',
    clipClass: 'poly-card-b',
    icon: Puzzle,
  },
  {
    id: 'kuiz',
    num: '05',
    title: 'Kuiz',
    desc: 'Uji kefahaman kamu dengan pemarkahan automatik dan maklum balas segera.',
    bg: 'var(--il-white)',
    text: 'var(--il-navy)',
    numColor: 'var(--il-red)',
    clipClass: 'poly-card-a',
    icon: Award,
  },
  {
    id: 'galeri',
    num: '06',
    title: 'Galeri',
    desc: 'Koleksi karya ilustrasi berbingkai geometri dengan paparan penuh interaktif.',
    bg: 'var(--il-deep-navy)',
    text: 'var(--il-white)',
    numColor: 'var(--il-yellow)',
    clipClass: 'poly-card-b',
    icon: ImageIcon,
  },
];

export const MenuPage: React.FC<MenuPageProps> = ({ images, onNavigate }) => {
  const go = (page: PageId) => {
    onNavigate(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <GeometricBg variant="section" className="py-14 sm:py-20 px-5 sm:px-8">
      <div className="max-w-[1200px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center mb-12">
          <div className="lg:col-span-8 animate-slide-up">
            <p
              className="text-xs sm:text-sm font-bold uppercase tracking-[0.14em]"
              style={{ color: 'var(--il-red)' }}
            >
              Peta Pembelajaran Digital · Tingkatan 4
            </p>
            <h2
              className="mt-2 font-display text-4xl sm:text-6xl uppercase leading-none"
              style={{ color: 'var(--il-navy)' }}
            >
              MENU <span style={{ color: 'var(--il-blue)' }}>ILUSTRIA</span>
            </h2>
            <p className="mt-3 text-sm sm:text-base max-w-xl" style={{ color: 'var(--il-text)' }}>
              Pilih mana-mana panel komik geometri di bawah untuk memulakan penerokaan dunia ilustrasi dan Kit AR mengikut langkah kamu sendiri.
            </p>
          </div>
          <div className="lg:col-span-4 flex justify-center lg:justify-end">
            <div className="flex items-center gap-4">
              <img
                src={images.mascotBust}
                alt="Penjaga Geometri"
                referrerPolicy="no-referrer"
                className="w-24 sm:w-28 h-auto object-contain animate-float-hero drop-shadow-[0_8px_12px_rgba(7,23,47,0.28)]"
              />
              <button
                type="button"
                onClick={() => go('tentang')}
                className="poly-btn px-5 py-3 text-xs sm:text-sm font-bold flex items-center gap-2 border-2 transition-transform hover:-translate-y-0.5"
                style={{
                  backgroundColor: 'var(--il-white)',
                  color: 'var(--il-navy)',
                  borderColor: 'var(--il-navy)',
                  boxShadow: '4px 4px 0 var(--il-navy)',
                }}
              >
                <UserCheck className="w-4 h-4" aria-hidden="true" />
                <span>Tentang Saya</span>
              </button>
            </div>
          </div>
        </div>

        {/* Polygon comic-panel menu grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {MENU_ITEMS.map((item, idx) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => go(item.id)}
                className="group relative text-left transition-transform duration-200 hover:-translate-y-2 focus-visible:outline-offset-4 animate-pop-in"
                style={{ animationDelay: `${idx * 55}ms` }}
              >
                {/* Offset angular shadow layer */}
                <div
                  aria-hidden="true"
                  className={`${item.clipClass} absolute inset-0 translate-x-2 translate-y-2`}
                  style={{ backgroundColor: item.bg === 'var(--il-navy)' || item.bg === 'var(--il-deep-navy)' ? 'var(--il-red)' : 'var(--il-navy)' }}
                />
                {/* Main geometric panel */}
                <div
                  className={`${item.clipClass} relative p-7 min-h-[220px] flex flex-col justify-between border-2`}
                  style={{
                    backgroundColor: item.bg,
                    color: item.text,
                    borderColor: 'var(--il-navy)',
                  }}
                >
                  <div className="flex items-start justify-between gap-4">
                    <span
                      className="font-display text-5xl leading-none tabular-nums"
                      style={{ color: item.numColor }}
                    >
                      {item.num}
                    </span>
                    <div
                      className="w-11 h-11 flex items-center justify-center shrink-0 transition-transform duration-200 group-hover:rotate-6 group-hover:scale-110"
                      style={{
                        backgroundColor: 'rgba(255,255,255,0.16)',
                        clipPath: 'polygon(15% 0%, 100% 0%, 85% 100%, 0% 100%)',
                      }}
                    >
                      <Icon className="w-5 h-5" />
                    </div>
                  </div>

                  <div className="mt-6">
                    <h3 className="font-display text-2xl sm:text-[1.7rem] uppercase tracking-wide">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-xs sm:text-sm opacity-90 leading-relaxed">
                      {item.desc}
                    </p>
                  </div>

                  <div className="mt-5 flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider">
                    <span>Teroka</span>
                    <ArrowRight
                      className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1.5"
                      aria-hidden="true"
                    />
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </GeometricBg>
  );
};
