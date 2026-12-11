import { useEffect, useState } from 'react';
import { PWAInstallButton } from './PWAInstallButton';

interface HeaderProps {
  onStartTour: () => void;
}

export function Header({ onStartTour }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 36);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 h-14 transition-colors duration-300 ${
        scrolled
          ? 'border-b border-teal-950/10 bg-white/90 backdrop-blur-md'
          : 'bg-gradient-to-b from-white/90 to-white/0 backdrop-blur-xs'
      }`}
    >
      <div className="mx-auto flex h-full max-w-[1440px] items-center justify-between gap-8 px-6 lg:px-10">
        {/* Zone 1: Single-line Wordmark */}
        <a
          href="#hero"
          className="whitespace-nowrap shrink-0 text-base font-bold tracking-wide text-teal-950 transition-colors hover:text-teal-700"
        >
          寶盈生技 × 台新生物科技
        </a>

        {/* Zone 2: Clean single-line navigation links */}
        <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-teal-900/80">
          <a
            href="#ecosystem"
            className="whitespace-nowrap shrink-0 border-b border-transparent py-1 transition-colors hover:border-teal-700 hover:text-teal-800"
          >
            五大生態
          </a>
          <a
            href="#biotech-foods"
            className="whitespace-nowrap shrink-0 border-b border-transparent py-1 transition-colors hover:border-teal-700 hover:text-teal-800"
          >
            生技食品
          </a>
          <a
            href="#pet-scene"
            className="whitespace-nowrap shrink-0 border-b border-transparent py-1 transition-colors hover:border-teal-700 hover:text-teal-800"
          >
            寵物保健
          </a>
          <a
            href="#agri-aqua"
            className="whitespace-nowrap shrink-0 border-b border-transparent py-1 transition-colors hover:border-teal-700 hover:text-teal-800"
          >
            農畜水產
          </a>
          <a
            href="#oem-odm"
            className="whitespace-nowrap shrink-0 border-b border-transparent py-1 transition-colors hover:border-teal-700 hover:text-teal-800"
          >
            專業代工
          </a>
        </nav>

        {/* Zone 3: Single primary action */}
        <div className="flex items-center shrink-0">
          <PWAInstallButton onFallbackAction={onStartTour} />
        </div>
      </div>
    </header>
  );
}
