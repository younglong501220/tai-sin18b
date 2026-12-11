import { ArrowRight } from 'lucide-react';
import { ECOSYSTEMS } from '../data/biotechData';

interface EcosystemPanoramaProps {
  activeIndex: number;
  onSelectIndex: (idx: number) => void;
}

export function EcosystemPanorama({ activeIndex, onSelectIndex }: EcosystemPanoramaProps) {
  const activeEco = ECOSYSTEMS[activeIndex] || ECOSYSTEMS[0];

  return (
    <section
      id="ecosystem"
      className="relative flex min-h-[88vh] items-center overflow-hidden border-t border-teal-950/10 py-24 px-6 lg:px-12"
    >
      {/* Cross-fading Real Scene Backgrounds */}
      <div className="absolute inset-0 -z-20 bg-gradient-to-br from-teal-50 via-white to-emerald-50">
        {ECOSYSTEMS.map((eco, idx) => (
          <img
            key={eco.id}
            src={eco.image}
            alt={eco.alt}
            referrerPolicy="no-referrer"
            className={`absolute inset-0 h-full w-full object-cover transition-all duration-1000 ${
              idx === activeIndex ? 'scale-100 opacity-100' : 'scale-105 opacity-0'
            }`}
          />
        ))}
      </div>

      {/* Measured Luminous Scrim */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-gradient-to-r from-white/95 via-white/90 to-white/30 max-lg:bg-white/90"
      />

      <div className="relative z-20 mx-auto grid w-full max-w-[1360px] grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
        {/* Left Hairline Selector Rail */}
        <div className="lg:col-span-5">
          <p className="mb-2 text-xs font-semibold tracking-[0.2em] text-teal-700">
            01. 全域微生態版圖
          </p>
          <h2 className="mb-8 text-3xl font-bold tracking-tight text-teal-950 md:text-4xl">
            五大核心機能領域
          </h2>

          <ul className="border-t border-teal-950/12">
            {ECOSYSTEMS.map((eco, idx) => {
              const isActive = idx === activeIndex;
              return (
                <li key={eco.id} className="border-b border-teal-950/12">
                  <button
                    type="button"
                    onClick={() => onSelectIndex(idx)}
                    className={`flex w-full items-baseline justify-between gap-4 py-4 text-left transition-all duration-300 ${
                      isActive
                        ? 'pl-3 text-teal-800'
                        : 'text-teal-950/80 hover:pl-2 hover:text-teal-700'
                    }`}
                  >
                    <span className="flex items-baseline gap-3">
                      <span className="font-mono text-xs font-semibold tabular-nums text-teal-700/80">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <span className="text-lg font-semibold">{eco.title}</span>
                    </span>
                    <span className="hidden font-[var(--font-serif-display)] text-sm text-teal-900/55 sm:inline">
                      {eco.en}
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>

        {/* Right Open Editorial Stage (Zero Card Boxes) */}
        <div key={activeEco.id} className="animate-fade-slide lg:col-span-7">
          <p className="mb-3 text-xs font-semibold tracking-[0.14em] text-teal-700">
            {activeEco.tag}
          </p>
          <h3 className="text-3xl font-bold leading-tight text-teal-950 md:text-4xl [text-wrap:balance]">
            {activeEco.title}
          </h3>
          <p className="mt-5 max-w-[58ch] text-base leading-relaxed text-teal-900/85 md:text-lg">
            {activeEco.desc}
          </p>

          <div className="mt-8 grid grid-cols-1 gap-6 border-t border-teal-950/12 pt-6 sm:grid-cols-2">
            {activeEco.highlights.map((item) => (
              <div key={item.k}>
                <div className="text-sm font-semibold text-teal-950">{item.k}</div>
                <div className="mt-1 text-sm leading-relaxed text-teal-900/75">{item.v}</div>
              </div>
            ))}
          </div>

          <div className="mt-8">
            <a
              href={activeEco.ctaHref}
              className="inline-flex items-center gap-2 whitespace-nowrap rounded-full border border-teal-950/20 bg-white/80 px-6 py-2.5 text-sm font-medium text-teal-950 backdrop-blur-sm transition hover:border-teal-700 hover:bg-white"
            >
              <span>{activeEco.ctaText}</span>
              <ArrowRight className="h-4 w-4 text-teal-700" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
