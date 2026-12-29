import React from 'react';
import { Lock, LogOut, Pencil } from 'lucide-react';
import { PageId } from '../types';
import { useAuth } from '../contexts/AuthContext';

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
  const { user, isAdmin, authBusy, authError, loginWithGoogle, logout } = useAuth();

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
          <button type="button" onClick={() => go('kuiz')} className="hover:underline">Kuiz</button>
          <button type="button" onClick={() => go('galeri')} className="hover:underline">Galeri</button>
          <button type="button" onClick={() => go('tentang')} className="hover:underline">Tentang Saya</button>
        </div>

        <div className="md:text-right space-y-2">
          {isAdmin ? (
            <div className="flex flex-wrap md:justify-end gap-2">
              <button
                type="button"
                onClick={onOpenAdmin}
                className="poly-btn px-4 py-2 text-xs font-bold inline-flex items-center gap-1.5 transition-transform hover:-translate-y-0.5"
                style={{
                  backgroundColor: 'var(--il-yellow)',
                  color: 'var(--il-navy)',
                }}
              >
                <Pencil className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Edit Halaman Ini</span>
              </button>
              <button
                type="button"
                disabled={authBusy}
                onClick={logout}
                className="px-3 py-2 text-xs font-semibold border border-white/30 text-white/85 inline-flex items-center gap-1.5 hover:bg-white/10 disabled:opacity-50"
              >
                <LogOut className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Log Keluar Admin</span>
              </button>
            </div>
          ) : user ? (
            <div className="space-y-1.5">
              <p className="text-[11px] text-white/75">
                Log masuk sebagai pelawat ({user.email}). Hanya pemilik laman boleh menyunting kandungan.
              </p>
              <button
                type="button"
                disabled={authBusy}
                onClick={logout}
                className="px-3 py-1.5 text-[11px] font-semibold border border-white/30 text-white/80 inline-flex items-center gap-1 hover:bg-white/10"
              >
                <LogOut className="w-3 h-3" aria-hidden="true" />
                <span>Log Keluar</span>
              </button>
            </div>
          ) : (
            <button
              type="button"
              disabled={authBusy}
              onClick={loginWithGoogle}
              className="px-3.5 py-1.5 text-[11px] font-semibold text-white/70 hover:text-white border border-white/25 hover:border-white/50 inline-flex items-center gap-1.5 transition-colors disabled:opacity-50"
            >
              <Lock className="w-3 h-3" aria-hidden="true" />
              <span>{authBusy ? 'Memeriksa...' : 'Log Masuk Admin'}</span>
            </button>
          )}

          {authError && (
            <p className="text-[11px] text-amber-300 leading-relaxed md:max-w-xs md:ml-auto">
              {authError}
            </p>
          )}

          <p className="text-[11px] leading-relaxed text-white/55">
            Pelawat boleh meneroka semua nota, kuiz dan video tanpa akaun. Perubahan kandungan hanya dibuka kepada pemilik laman.
          </p>
        </div>
      </div>
    </footer>
  );
};
