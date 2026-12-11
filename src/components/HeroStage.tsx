import { Music, Play } from 'lucide-react';
import { useEffect, useRef } from 'react';
import { SCENES } from '../data/biotechData';

interface HeroStageProps {
  isPlaying: boolean;
  tourActive: boolean;
  onStartExperience: () => void;
  onSelectAudioFile: (file: File) => void;
  sampleEnergy: () => { energy: number; bands: number[] };
}

export function HeroStage({
  isPlaying,
  tourActive,
  onStartExperience,
  onSelectAudioFile,
  sampleEnergy,
}: HeroStageProps) {
  const orbitRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    let rafId = 0;
    const pulse = () => {
      if (orbitRef.current) {
        const { energy } = sampleEnergy();
        const scale = 1 + energy * 0.085;
        orbitRef.current.style.transform = `scale(${scale.toFixed(3)})`;
      }
      rafId = window.requestAnimationFrame(pulse);
    };
    pulse();
    return () => window.cancelAnimationFrame(rafId);
  }, [sampleEnergy]);

  return (
    <section
      id="hero"
      className="relative flex min-h-screen items-center overflow-hidden pt-24 pb-16 px-6 lg:px-12"
    >
      {/* Full-bleed Bright Biotech Lab Scene */}
      <div className="absolute inset-0 -z-20 bg-gradient-to-br from-teal-50 via-white to-sky-50">
        <img
          src={SCENES.lab}
          alt="陽光灑落的現代化生物科技研發實驗室實景"
          referrerPolicy="no-referrer"
          className="animate-ken-burns h-full w-full object-cover object-center brightness-105 saturate-105"
        />
      </div>

      {/* Measured Luminous Scrim for WCAG AA Legibility */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-gradient-to-r from-white/95 via-white/88 to-white/30"
      />

      <div className="relative z-20 mx-auto w-full max-w-[1360px]">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="mb-4 text-xs font-semibold tracking-[0.18em] text-teal-700">
              台灣生技研製 · 全方位微生態研發中心
            </p>
            <h1 className="max-w-2xl text-[clamp(2.25rem,4.5vw,3.85rem)] font-bold leading-[1.18] tracking-tight text-teal-950 [text-wrap:balance]">
              以科研微生態
              <br />
              <span className="bg-gradient-to-r from-teal-700 via-sky-600 to-emerald-600 bg-clip-text text-transparent">
                守護每一份純淨生命
              </span>
            </h1>
            <p className="mt-6 max-w-[58ch] text-base leading-relaxed text-teal-900/85 md:text-lg">
              寶盈生技事業攜手台新生物科技，結合專利菌株發酵、植物菁華萃取與教授群研發技術，從人體健康調理、毛孩骨骼活力，到農牧水產永續生態，打造明亮健康的生技未來。
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onStartExperience}
                className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 rounded-full bg-gradient-to-r from-teal-700 to-sky-600 px-7 py-3.5 text-sm font-semibold tracking-wide text-white shadow-lg shadow-teal-700/20 transition hover:-translate-y-0.5 hover:shadow-teal-700/30"
              >
                <Play className="h-4 w-4 fill-current" />
                <span>{tourActive ? '導覽進行中' : '開啟音樂聲光導覽'}</span>
              </button>

              <label
                htmlFor="heroAudioUpload"
                className="inline-flex cursor-pointer items-center gap-2 whitespace-nowrap shrink-0 rounded-full border border-teal-950/20 bg-white/75 px-6 py-3.5 text-sm font-medium text-teal-950 backdrop-blur-md transition hover:border-teal-700 hover:bg-white"
              >
                <Music className="h-4 w-4 text-teal-700" />
                <span>更換其他配樂</span>
              </label>
              <input
                id="heroAudioUpload"
                type="file"
                accept="audio/*"
                className="hidden"
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (file) onSelectAudioFile(file);
                }}
              />
            </div>
          </div>

          {/* Right: Audio-Reactive Bio-Resonance Orbit (Zero Card Box) */}
          <div className="flex items-center justify-center lg:col-span-5">
            <div
              ref={orbitRef}
              className="relative grid h-72 w-72 place-items-center rounded-full border border-teal-700/25 bg-white/65 backdrop-blur-md transition-transform duration-150 md:h-80 md:w-80"
            >
              <div
                aria-hidden="true"
                className="animate-spin-slow absolute -inset-4 rounded-full border border-dashed border-amber-600/45"
              />
              <div
                aria-hidden="true"
                className="animate-spin-reverse absolute inset-3 rounded-full border border-sky-500/25"
              />
              <div className="relative z-10 px-6 text-center">
                <div className="font-[var(--font-serif-display)] text-5xl font-semibold tracking-wider text-teal-800">
                  Bio · Life
                </div>
                <p className="mt-2 text-sm text-teal-900/80">五大功能・全方位守護</p>
                <p className="mt-1 text-xs font-medium text-teal-700">
                  {isPlaying ? '原創音樂與微生態共振中' : '原創配樂已內建・點擊播放'}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Full-Width 4-Column Metric Strip Below Hero Split */}
        <div className="mt-14 grid max-w-4xl grid-cols-2 gap-8 border-t border-teal-950/12 pt-8 sm:grid-cols-4">
          <div>
            <div className="font-mono text-2xl font-semibold tabular-nums text-teal-800">18+</div>
            <div className="mt-1 text-xs text-teal-900/70">機能生技保健配方</div>
          </div>
          <div>
            <div className="font-mono text-2xl font-semibold tabular-nums text-teal-800">5 大領域</div>
            <div className="mt-1 text-xs text-teal-900/70">生態與生命全方位守護</div>
          </div>
          <div>
            <div className="font-mono text-2xl font-semibold tabular-nums text-teal-800">200 億+</div>
            <div className="mt-1 text-xs text-teal-900/70">CFU/g 高單位活菌技術</div>
          </div>
          <div>
            <div className="font-mono text-2xl font-semibold tabular-nums text-teal-800">金牌品質</div>
            <div className="mt-1 text-xs text-teal-900/70">教授群認證 · 台灣研製</div>
          </div>
        </div>
      </div>
    </section>
  );
}
