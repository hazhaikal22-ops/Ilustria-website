import React from 'react';
import { PageId } from '../types';

interface FooterProps {
  brandName: string;
  subjectLine: string;
  onNavigate: (page: PageId) => void;
  onOpenAdmin: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  brandName,
  subjectLine,
  onNavigate,
  onOpenAdmin,
}) => {
  const go = (page: PageId) => {
    onNavigate(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer
      className="relative w-full border-t-4"
      style={{
        backgroundColor: 'var(--il-deep-navy)',
        borderColor: 'var(--il-yellow)',
        color: 'var(--il-white)',
      }}
    >
      <div className="max-w-[1280px] mx-auto px-6 py-10 grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
        <div>
          <button
            type="button"
            onClick={() => go('home')}
            className="font-display text-3xl tracking-wide flex items-center gap-2"
            style={{ color: 'var(--il-yellow)' }}
          >
            <span
              className="inline-block w-3.5 h-3.5"
              aria-hidden="true"
              style={{
                backgroundColor: 'var(--il-red)',
                clipPath: 'polygon(50% 0%, 100% 100%, 0% 100%)',
              }}
            />
            {brandName}
          </button>
          <p className="mt-2 text-xs leading-relaxed text-white/75 max-w-xs">
            {subjectLine}
          </p>
        </div>

        <div className="flex flex-wrap gap-x-5 gap-y-2.5 text-xs font-semibold text-white/85">
          <button type="button" onClick={() => go('menu')} className="hover:underline">Menu</button>
          <button type="button" onClick={() => go('kenali')} className="hover:underline">Kenali Ilustrasi</button>
          <button type="button" onClick={() => go('pembelajaran')} className="hover:underline">Pembelajaran</button>
          <button type="button" onClick={() => go('tutorial')} className="hover:underline">Tutorial AR</button>
          <button type="button" onClick={() => go('aktiviti')} className="hover:underline">Aktiviti</button>
          <button type="button" onClick={() => go('kuiz')} className="hover:underline">Kuiz</button>
          <button type="button" onClick={() => go('galeri')} className="hover:underline">Galeri</button>
          <button type="button" onClick={() => go('tentang')} className="hover:underline">Tentang Saya</button>
        </div>

        <div className="md:text-right space-y-2">
          <button
            type="button"
            onClick={onOpenAdmin}
            className="poly-btn px-4 py-2 text-xs font-bold inline-flex items-center gap-1.5 transition-transform hover:-translate-y-0.5"
            style={{
              backgroundColor: 'var(--il-yellow)',
              color: 'var(--il-navy)',
            }}
          >
            Mod Suntingan Pentadbir
          </button>
          <p className="text-[11px] leading-relaxed text-white/60">
            Suntingan disimpan secara tempatan pada pelayar ini (localStorage) sahaja dan tidak mengumpul data peribadi murid.
          </p>
        </div>
      </div>
    </footer>
  );
};
