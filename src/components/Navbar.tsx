import React, { useState } from 'react';
import { Menu, X, Pencil } from 'lucide-react';
import { NavLabels, PageId } from '../types';

interface NavbarProps {
  brandName: string;
  navLabels: NavLabels;
  activePage: PageId;
  isAdmin: boolean;
  onNavigate: (page: PageId) => void;
  onOpenAdmin: () => void;
}

const NAV_ORDER: { id: PageId; key: keyof NavLabels }[] = [
  { id: 'menu', key: 'menu' },
  { id: 'kenali', key: 'kenali' },
  { id: 'pembelajaran', key: 'pembelajaran' },
  { id: 'tutorial', key: 'tutorial' },
  { id: 'kuiz', key: 'kuiz' },
  { id: 'galeri', key: 'galeri' },
  { id: 'tentang', key: 'tentang' },
];

export const Navbar: React.FC<NavbarProps> = ({
  brandName,
  navLabels,
  activePage,
  isAdmin,
  onNavigate,
  onOpenAdmin,
}) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNavClick = (id: PageId) => {
    onNavigate(id);
    setMobileOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header
      className="sticky top-0 z-40 w-full backdrop-blur-md border-b-2"
      style={{
        backgroundColor: 'rgba(255, 241, 214, 0.94)',
        borderColor: 'rgba(7, 23, 47, 0.14)',
      }}
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        {/* Brand wordmark (Home) */}
        <button
          type="button"
          onClick={() => handleNavClick('home')}
          className="font-display text-2xl sm:text-3xl tracking-wide whitespace-nowrap shrink-0 flex items-center gap-2 transition-transform duration-150 hover:scale-[1.03]"
          style={{ color: 'var(--il-navy)' }}
          aria-label={`Utama ${brandName}`}
        >
          <span
            className="inline-block w-3.5 h-3.5 shrink-0"
            aria-hidden="true"
            style={{
              backgroundColor: 'var(--il-red)',
              clipPath: 'polygon(50% 0%, 100% 100%, 0% 100%)',
            }}
          />
          <span>{brandName}</span>
        </button>

        {/* Desktop navigation links */}
        <nav
          aria-label="Navigasi utama"
          className="hidden lg:flex items-center gap-1 xl:gap-2 overflow-x-auto no-scrollbar"
        >
          <button
            type="button"
            onClick={() => handleNavClick('home')}
            className="relative px-2.5 xl:px-3 py-2 text-[12px] xl:text-[13px] font-bold whitespace-nowrap shrink-0 transition-colors"
            style={{
              color: activePage === 'home' ? 'var(--il-red)' : 'var(--il-navy)',
            }}
          >
            {navLabels.home}
            {activePage === 'home' && (
              <span
                aria-hidden="true"
                className="absolute left-2 right-2 bottom-0 h-1"
                style={{
                  backgroundColor: 'var(--il-blue)',
                  clipPath: 'polygon(4px 0, 100% 0, calc(100% - 4px) 100%, 0 100%)',
                }}
              />
            )}
          </button>

          {NAV_ORDER.map(({ id, key }) => {
            const isActive = activePage === id;
            return (
              <button
                key={id}
                type="button"
                onClick={() => handleNavClick(id)}
                className="relative px-2.5 xl:px-3 py-2 text-[12px] xl:text-[13px] font-bold whitespace-nowrap shrink-0 transition-colors hover:opacity-80"
                style={{
                  color: isActive ? 'var(--il-red)' : 'var(--il-navy)',
                }}
              >
                {navLabels[key]}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute left-2 right-2 bottom-0 h-1"
                    style={{
                      backgroundColor: 'var(--il-blue)',
                      clipPath: 'polygon(4px 0, 100% 0, calc(100% - 4px) 100%, 0 100%)',
                    }}
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Right action: Owner-only Edit button + Mobile menu toggle */}
        <div className="flex items-center gap-2 shrink-0">
          {isAdmin && (
            <button
              type="button"
              onClick={onOpenAdmin}
              className="poly-btn flex items-center gap-1.5 px-3.5 sm:px-4 py-2 text-xs font-bold whitespace-nowrap shrink-0 transition-transform duration-150 hover:-translate-y-0.5 active:translate-y-0"
              style={{
                backgroundColor: 'var(--il-red)',
                color: 'var(--il-white)',
              }}
              aria-label="Edit halaman ini"
            >
              <Pencil className="w-3.5 h-3.5" aria-hidden="true" />
              <span className="hidden sm:inline">Edit Halaman Ini</span>
              <span className="sm:hidden">Edit</span>
            </button>
          )}

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden flex items-center justify-center w-10 h-10 border-2"
            style={{
              borderColor: 'var(--il-navy)',
              color: 'var(--il-navy)',
              backgroundColor: 'var(--il-white)',
            }}
            aria-label={mobileOpen ? 'Tutup menu' : 'Buka menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <nav
          aria-label="Navigasi mudah alih"
          className="lg:hidden border-t-2 px-4 py-4 grid grid-cols-2 sm:grid-cols-3 gap-2 animate-pop-in"
          style={{
            backgroundColor: 'var(--il-cream)',
            borderColor: 'var(--il-navy)',
          }}
        >
          <button
            type="button"
            onClick={() => handleNavClick('home')}
            className="text-left px-3 py-2.5 text-sm font-bold border-2 transition-colors"
            style={{
              borderColor: activePage === 'home' ? 'var(--il-red)' : 'rgba(7,23,47,0.2)',
              backgroundColor: activePage === 'home' ? 'var(--il-navy)' : 'var(--il-white)',
              color: activePage === 'home' ? 'var(--il-yellow)' : 'var(--il-navy)',
            }}
          >
            {navLabels.home}
          </button>
          {NAV_ORDER.map(({ id, key }) => {
            const isActive = activePage === id;
            return (
              <button
                key={id}
                type="button"
                onClick={() => handleNavClick(id)}
                className="text-left px-3 py-2.5 text-sm font-bold border-2 transition-colors"
                style={{
                  borderColor: isActive ? 'var(--il-red)' : 'rgba(7,23,47,0.2)',
                  backgroundColor: isActive ? 'var(--il-navy)' : 'var(--il-white)',
                  color: isActive ? 'var(--il-yellow)' : 'var(--il-navy)',
                }}
              >
                {navLabels[key]}
              </button>
            );
          })}
        </nav>
      )}
    </header>
  );
};
