import { Compass, Pause, Play, RotateCcw, Upload } from 'lucide-react';
import { useEffect, useRef } from 'react';

interface MusicDockProps {
  isPlaying: boolean;
  useCustomFile: boolean;
  trackName: string;
  tourActive: boolean;
  onTogglePlay: () => void;
  onSelectAudioFile: (file: File) => void;
  onResetAudio: () => void;
  onToggleTour: () => void;
  sampleEnergy: () => { energy: number; bands: number[] };
}

export function MusicDock({
  isPlaying,
  useCustomFile,
  trackName,
  tourActive,
  onTogglePlay,
  onSelectAudioFile,
  onResetAudio,
  onToggleTour,
  sampleEnergy,
}: MusicDockProps) {
  const barRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    let rafId = 0;
    let tick = 0;
    const animateBars = () => {
      const { bands } = sampleEnergy();
      barRefs.current.forEach((el, idx) => {
        if (!el) return;
        const height = isPlaying
          ? Math.max(4, (bands[idx] / 255) * 18)
          : 4 + Math.sin(tick * 0.08 + idx) * 2;
        el.style.height = `${height.toFixed(1)}px`;
      });
      tick++;
      rafId = window.requestAnimationFrame(animateBars);
    };
    animateBars();
    return () => window.cancelAnimationFrame(rafId);
  }, [isPlaying, sampleEnergy]);

  return (
    <div
      className="fixed right-3 bottom-3 left-3 z-40 flex h-12 items-center justify-between gap-2.5 rounded-full border border-teal-700/20 bg-white/90 px-3 shadow-lg shadow-teal-950/10 backdrop-blur-lg sm:left-auto sm:right-5 sm:bottom-5 sm:h-14 sm:gap-3 sm:px-4"
      role="region"
      aria-label="原創音樂與導覽控制器"
    >
      <div className="flex min-w-0 items-center gap-2.5">
        <button
          type="button"
          onClick={onTogglePlay}
          aria-label={isPlaying ? '暫停音樂' : '播放音樂'}
          className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-gradient-to-br from-teal-700 to-sky-600 text-white transition hover:scale-105"
        >
          {isPlaying ? (
            <Pause className="h-4 w-4 fill-current" />
          ) : (
            <Play className="h-4 w-4 translate-x-0.5 fill-current" />
          )}
        </button>

        <div className="min-w-0">
          <div className="max-w-[140px] truncate text-xs font-semibold text-teal-950 sm:max-w-[190px]">
            {trackName}
          </div>
          <div className="hidden text-[11px] text-teal-700 sm:block">
            {isPlaying
              ? '原創配樂同步律動中'
              : '原創音樂已內建・點擊播放'}
          </div>
        </div>
      </div>

      {/* Real-time Equalizer */}
      <div className="hidden h-5 items-end gap-0.5 px-1 md:flex" aria-hidden="true">
        {Array.from({ length: 8 }).map((_, idx) => (
          <div
            key={idx}
            ref={(el) => {
              barRefs.current[idx] = el;
            }}
            className="w-0.5 rounded-full bg-gradient-to-t from-teal-700 to-sky-500 transition-[height] duration-75"
            style={{ height: '5px' }}
          />
        ))}
      </div>

      <div className="flex shrink-0 items-center gap-1.5">
        <label
          htmlFor="dockAudioUpload"
          className="inline-flex cursor-pointer items-center gap-1 whitespace-nowrap rounded-full border border-teal-700/20 bg-teal-50/75 px-3 py-1.5 text-xs font-semibold text-teal-800 transition hover:bg-teal-700 hover:text-white"
          title="更換其他 MP3 / WAV / M4A 音樂"
        >
          <Upload className="h-3.5 w-3.5" />
          <span>更換配樂</span>
        </label>
        <input
          id="dockAudioUpload"
          type="file"
          accept="audio/*"
          className="hidden"
          onChange={(e) => {
            const file = e.target.files?.[0];
            if (file) onSelectAudioFile(file);
          }}
        />

        {useCustomFile && (
          <button
            type="button"
            onClick={onResetAudio}
            aria-label="切換回內建療癒配樂"
            title="切換回內建療癒配樂"
            className="grid h-8 w-8 place-items-center rounded-full border border-teal-950/15 text-teal-900/70 transition hover:bg-teal-50 hover:text-teal-950"
          >
            <RotateCcw className="h-3.5 w-3.5" />
          </button>
        )}

        <button
          type="button"
          onClick={onToggleTour}
          className={`inline-flex items-center gap-1 whitespace-nowrap rounded-full border px-3 py-1.5 text-xs font-semibold transition ${
            tourActive
              ? 'border-teal-700 bg-teal-700 text-white'
              : 'border-teal-700/20 bg-teal-50/75 text-teal-800 hover:bg-teal-700 hover:text-white'
          }`}
        >
          <Compass className="h-3.5 w-3.5" />
          <span>{tourActive ? '停止導覽' : '自動導覽'}</span>
        </button>
      </div>
    </div>
  );
}
