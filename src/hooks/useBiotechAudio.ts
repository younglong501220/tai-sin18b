import { useCallback, useEffect, useRef, useState } from 'react';
import { clearCustomTrack, loadCustomTrack, saveCustomTrack } from '../utils/audioStorage';

const DEFAULT_TRACK_URL = `${import.meta.env.BASE_URL}assets/aistudio/_____ae28d444.mp3`;
const DEFAULT_TRACK_NAME = '原創主題配樂（長笛・鋼琴・弦樂）';

const CHORDS = [
  [261.63, 329.63, 392.0, 523.25],
  [220.0, 261.63, 329.63, 440.0],
  [174.61, 261.63, 349.23, 440.0],
  [196.0, 293.66, 392.0, 493.88],
];

const FLUTE_MELODY = [
  659.25, 783.99, 880.0, 783.99,
  659.25, 587.33, 523.25, 587.33,
  659.25, 880.0, 783.99, 659.25,
  587.33, 659.25, 523.25, 392.0,
];

export function useBiotechAudio() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [useCustomFile, setUseCustomFile] = useState(false);
  const [trackName, setTrackName] = useState(DEFAULT_TRACK_NAME);

  const audioCtxRef = useRef<AudioContext | null>(null);
  const analyserRef = useRef<AnalyserNode | null>(null);
  const dataArrayRef = useRef<Uint8Array<ArrayBuffer> | null>(null);
  const audioElRef = useRef<HTMLAudioElement | null>(null);
  const mediaSourceRef = useRef<MediaElementAudioSourceNode | null>(null);
  const objectUrlRef = useRef<string | null>(null);
  const synthTimerRef = useRef<number | null>(null);
  const beatStepRef = useRef(0);
  const useSynthFallbackRef = useRef(false);

  const ensureAudioContext = useCallback(() => {
    if (!audioCtxRef.current) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      const ctx = new AudioCtx();
      const analyser = ctx.createAnalyser();
      analyser.fftSize = 64;
      analyser.connect(ctx.destination);
      audioCtxRef.current = ctx;
      analyserRef.current = analyser;
      dataArrayRef.current = new Uint8Array(new ArrayBuffer(analyser.frequencyBinCount));
    }
    if (audioCtxRef.current.state === 'suspended') {
      void audioCtxRef.current.resume();
    }
  }, []);

  const stopSynth = useCallback(() => {
    if (synthTimerRef.current !== null) {
      window.clearInterval(synthTimerRef.current);
      synthTimerRef.current = null;
    }
  }, []);

  const triggerNote = useCallback(
    (freq: number, type: OscillatorType, duration: number, gainVal: number, attack = 0.04) => {
      const ctx = audioCtxRef.current;
      const analyser = analyserRef.current;
      if (!ctx || !analyser) return;
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, now);
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(gainVal, now + attack);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
      osc.connect(gain);
      gain.connect(analyser);
      osc.start(now);
      osc.stop(now + duration + 0.05);
    },
    []
  );

  const startSynth = useCallback(() => {
    stopSynth();
    const stepMs = 357;
    synthTimerRef.current = window.setInterval(() => {
      if (!useSynthFallbackRef.current) return;
      const step = beatStepRef.current;
      const chordIdx = Math.floor(step / 4) % CHORDS.length;
      const arpIdx = step % 4;
      const chord = CHORDS[chordIdx];

      triggerNote(chord[arpIdx], 'sine', 1.3, 0.055, 0.02);
      if (arpIdx === 0) {
        triggerNote(chord[0] / 2, 'triangle', 2.2, 0.045, 0.35);
      }
      if (step % 2 === 0) {
        const melFreq = FLUTE_MELODY[(step / 2) % FLUTE_MELODY.length];
        triggerNote(melFreq, 'sine', 0.95, 0.048, 0.14);
      }
      beatStepRef.current = step + 1;
    }, stepMs);
  }, [stopSynth, triggerNote]);

  const attachAudioElement = useCallback((el: HTMLAudioElement | null) => {
    audioElRef.current = el;
    if (el && !el.src) {
      el.src = DEFAULT_TRACK_URL;
    }
  }, []);

  // Restore user-uploaded override from IndexedDB if present; otherwise keep embedded original MP3
  useEffect(() => {
    let active = true;
    loadCustomTrack().then((stored) => {
      if (!active || !audioElRef.current) return;
      if (stored) {
        if (objectUrlRef.current) URL.revokeObjectURL(objectUrlRef.current);
        const url = URL.createObjectURL(stored.blob);
        objectUrlRef.current = url;
        audioElRef.current.src = url;
        setUseCustomFile(true);
        setTrackName(stored.name);
      } else {
        audioElRef.current.src = DEFAULT_TRACK_URL;
        setUseCustomFile(false);
        setTrackName(DEFAULT_TRACK_NAME);
      }
    });
    return () => {
      active = false;
      stopSynth();
      if (objectUrlRef.current) URL.revokeObjectURL(objectUrlRef.current);
    };
  }, [stopSynth]);

  const startPlayback = useCallback(async () => {
    ensureAudioContext();
    const el = audioElRef.current;
    if (el) {
      try {
        if (!el.src) {
          el.src = DEFAULT_TRACK_URL;
        }
        if (!mediaSourceRef.current && audioCtxRef.current && analyserRef.current) {
          mediaSourceRef.current = audioCtxRef.current.createMediaElementSource(el);
          mediaSourceRef.current.connect(analyserRef.current);
        }
        useSynthFallbackRef.current = false;
        stopSynth();
        await el.play();
        setIsPlaying(true);
        return;
      } catch {
        // Fallback to Web Audio synth if media element playback fails
      }
    }
    useSynthFallbackRef.current = true;
    startSynth();
    setIsPlaying(true);
  }, [ensureAudioContext, startSynth, stopSynth]);

  const pausePlayback = useCallback(() => {
    if (audioElRef.current) {
      audioElRef.current.pause();
    }
    useSynthFallbackRef.current = false;
    stopSynth();
    setIsPlaying(false);
  }, [stopSynth]);

  const togglePlay = useCallback(() => {
    if (isPlaying) {
      pausePlayback();
    } else {
      void startPlayback();
    }
  }, [isPlaying, pausePlayback, startPlayback]);

  const loadCustomFile = useCallback(
    async (file: File) => {
      ensureAudioContext();
      stopSynth();
      useSynthFallbackRef.current = false;

      const el = audioElRef.current;
      if (!el) return;

      if (!mediaSourceRef.current && audioCtxRef.current && analyserRef.current) {
        mediaSourceRef.current = audioCtxRef.current.createMediaElementSource(el);
        mediaSourceRef.current.connect(analyserRef.current);
      }

      if (objectUrlRef.current) {
        URL.revokeObjectURL(objectUrlRef.current);
      }
      const cleanName = file.name.replace(/\.[^/.]+$/, '');
      const url = URL.createObjectURL(file);
      objectUrlRef.current = url;
      el.src = url;
      setUseCustomFile(true);
      setTrackName(cleanName);

      await saveCustomTrack(cleanName, file);
      await el.play();
      setIsPlaying(true);
    },
    [ensureAudioContext, stopSynth]
  );

  const resetToBuiltInAudio = useCallback(async () => {
    await clearCustomTrack();
    if (objectUrlRef.current) {
      URL.revokeObjectURL(objectUrlRef.current);
      objectUrlRef.current = null;
    }
    useSynthFallbackRef.current = false;
    setUseCustomFile(false);
    setTrackName(DEFAULT_TRACK_NAME);
    if (audioElRef.current) {
      audioElRef.current.src = DEFAULT_TRACK_URL;
      if (isPlaying) {
        await audioElRef.current.play();
      }
    }
  }, [isPlaying]);

  const sampleEnergy = useCallback((): { energy: number; bands: number[] } => {
    const analyser = analyserRef.current;
    const data = dataArrayRef.current;
    if (!analyser || !data || !isPlaying) {
      return { energy: 0.08, bands: [12, 16, 14, 18, 15, 12, 16, 14] };
    }
    analyser.getByteFrequencyData(data);
    let sum = 0;
    for (let i = 0; i < data.length; i++) {
      sum += data[i];
    }
    const energy = Math.min(1, sum / (data.length * 140) + 0.12);
    const bands = Array.from({ length: 8 }, (_, idx) => data[idx % data.length] || 18);
    return { energy, bands };
  }, [isPlaying]);

  return {
    isPlaying,
    useCustomFile,
    trackName,
    attachAudioElement,
    togglePlay,
    startPlayback,
    loadCustomFile,
    resetToBuiltInAudio,
    sampleEnergy,
  };
}
