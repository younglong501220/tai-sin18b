/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useRef, useState } from 'react';
import { BioCanvas } from './components/BioCanvas';
import { BiotechFoodsStage } from './components/BiotechFoodsStage';
import { EcosystemPanorama } from './components/EcosystemPanorama';
import { Header } from './components/Header';
import { HeroStage } from './components/HeroStage';
import { MusicDock } from './components/MusicDock';
import { OemHorizon } from './components/OemHorizon';
import { OfflineIndicator } from './components/OfflineIndicator';
import { StorySceneBands } from './components/StorySceneBands';
import { useBiotechAudio } from './hooks/useBiotechAudio';

export default function App() {
  const [ecoIndex, setEcoIndex] = useState(0);
  const [selectedFoodId, setSelectedFoodId] = useState(1);
  const [petIndex, setPetIndex] = useState(0);
  const [ecoBioIndex, setEcoBioIndex] = useState(0);
  const [tourActive, setTourActive] = useState(false);

  const tourTimerRef = useRef<number | null>(null);

  const {
    isPlaying,
    useCustomFile,
    trackName,
    attachAudioElement,
    togglePlay,
    startPlayback,
    loadCustomFile,
    resetToBuiltInAudio,
    sampleEnergy,
  } = useBiotechAudio();

  const stopAutoTour = useCallback(() => {
    setTourActive(false);
    if (tourTimerRef.current !== null) {
      window.clearInterval(tourTimerRef.current);
      tourTimerRef.current = null;
    }
  }, []);

  const startAutoTour = useCallback(() => {
    stopAutoTour();
    setTourActive(true);
    if (!isPlaying) {
      void startPlayback();
    }

    const scrollTo = (id: string) => {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    };

    const steps: (() => void)[] = [
      () => {
        setEcoIndex(0);
        scrollTo('ecosystem');
      },
      () => setEcoIndex(1),
      () => setEcoIndex(3),
      () => {
        setSelectedFoodId(1);
        scrollTo('biotech-foods');
      },
      () => setSelectedFoodId(4),
      () => setSelectedFoodId(7),
      () => setSelectedFoodId(14),
      () => {
        setPetIndex(0);
        scrollTo('pet-scene');
      },
      () => setPetIndex(1),
      () => {
        setEcoBioIndex(0);
        scrollTo('agri-aqua');
      },
      () => setEcoBioIndex(2),
      () => scrollTo('oem-odm'),
    ];

    let stepIdx = 0;
    steps[0]();
    tourTimerRef.current = window.setInterval(() => {
      stepIdx = (stepIdx + 1) % steps.length;
      steps[stepIdx]();
    }, 4200);
  }, [isPlaying, startPlayback, stopAutoTour]);

  const handleToggleTour = useCallback(() => {
    if (tourActive) {
      stopAutoTour();
    } else {
      startAutoTour();
    }
  }, [startAutoTour, stopAutoTour, tourActive]);

  const handleStartExperience = useCallback(() => {
    if (!isPlaying) {
      void startPlayback();
    }
    if (!tourActive) {
      startAutoTour();
    }
  }, [isPlaying, startAutoTour, startPlayback, tourActive]);

  useEffect(() => {
    return () => {
      if (tourTimerRef.current !== null) {
        window.clearInterval(tourTimerRef.current);
      }
    };
  }, []);

  return (
    <div className="relative min-h-screen bg-[#f7fbf9] text-teal-950">
      <BioCanvas sampleEnergy={sampleEnergy} />
      <Header onStartTour={handleStartExperience} />
      <OfflineIndicator />

      <main className="relative z-20">
        <HeroStage
          isPlaying={isPlaying}
          tourActive={tourActive}
          onStartExperience={handleStartExperience}
          onSelectAudioFile={(file) => {
            void loadCustomFile(file);
          }}
          sampleEnergy={sampleEnergy}
        />

        <EcosystemPanorama activeIndex={ecoIndex} onSelectIndex={setEcoIndex} />

        <BiotechFoodsStage
          selectedFoodId={selectedFoodId}
          onSelectFoodId={setSelectedFoodId}
        />

        <StorySceneBands
          petIndex={petIndex}
          onSelectPet={setPetIndex}
          ecoBioIndex={ecoBioIndex}
          onSelectEcoBio={setEcoBioIndex}
        />

        <OemHorizon />
      </main>

      <footer className="relative z-20 flex flex-wrap items-center justify-between gap-4 border-t border-teal-950/10 bg-white px-6 pt-8 pb-24 text-xs text-teal-900/65 lg:px-12">
        <div>© 2026 寶盈生技事業 ProWin × 台新生物科技 Taisin Biotechnology · 專業生技研發製程</div>
        <div>台灣製造 · 生態與生命全方位守護</div>
      </footer>

      <MusicDock
        isPlaying={isPlaying}
        useCustomFile={useCustomFile}
        trackName={trackName}
        tourActive={tourActive}
        onTogglePlay={togglePlay}
        onSelectAudioFile={(file) => {
          void loadCustomFile(file);
        }}
        onResetAudio={() => {
          void resetToBuiltInAudio();
        }}
        onToggleTour={handleToggleTour}
        sampleEnergy={sampleEnergy}
      />

      {/* Hidden HTML5 Audio element bound to Web Audio Analyser */}
      <audio ref={attachAudioElement} crossOrigin="anonymous" loop className="hidden" />
    </div>
  );
}
