import React, { useCallback, useEffect, useRef, useState } from 'react';
import { CHAPTERS } from './data/personalization';
import { MEMORIES } from './data/memories';
import { soundEngine } from './utils/soundEngine';
import { ErrorBoundary } from './components/ErrorBoundary';
import { LoadingScreen } from './components/LoadingScreen';
import { SceneCanvas } from './components/SceneCanvas';
import { UIOverlay } from './components/UIOverlay';
import {
  FirstMessageModal,
  ConfessionModal,
  MemoryModal,
  BirthdayLetterModal,
  ProposalLetterModal,
} from './components/ui/StoryModals';

export default function App() {
  const [loading, setLoading] = useState(true);
  const [chapterIndex, setChapterIndex] = useState(0);
  const [soundEnabled, setSoundEnabled] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  // Interactive scene states
  const [phoneOpen, setPhoneOpen] = useState(false);
  const [confessionOpen, setConfessionOpen] = useState(false);
  const [selectedMemory, setSelectedMemory] = useState(null);
  const [cameraOverride, setCameraOverride] = useState(null);
  const [candlesLit, setCandlesLit] = useState(true);
  const [birthdayMessageRevealed, setBirthdayMessageRevealed] = useState(false);
  const [birthdayLetterOpen, setBirthdayLetterOpen] = useState(false);
  const [celebrationActive, setCelebrationActive] = useState(false);
  const [nightMix, setNightMix] = useState(0);
  const [proposalLetterOpen, setProposalLetterOpen] = useState(false);
  const [proposalResponse, setProposalResponse] = useState(null);

  const transitionTimerRef = useRef(null);
  const chapter = CHAPTERS[chapterIndex];

  // Clear loading screen gracefully once canvas mounts
  const handleCanvasCreated = useCallback(() => {
    setTimeout(() => setLoading(false), 650);
  }, []);

  // Sync sound engine mood with current chapter
  useEffect(() => {
    soundEngine.setMood(chapter.mood);
  }, [chapter.mood]);

  // Auto-animate the seamless Birthday -> Moonlit Proposal transformation
  useEffect(() => {
    if (chapter.id !== 'proposalTransition') {
      if (transitionTimerRef.current) clearInterval(transitionTimerRef.current);
      return;
    }
    if (reducedMotion) {
      setNightMix(1);
      return;
    }
    setNightMix(0);
    let progress = 0;
    transitionTimerRef.current = setInterval(() => {
      progress += 0.015;
      if (progress >= 1) {
        setNightMix(1);
        clearInterval(transitionTimerRef.current);
      } else {
        setNightMix(progress);
      }
    }, 65);
    return () => {
      if (transitionTimerRef.current) clearInterval(transitionTimerRef.current);
    };
  }, [chapter.id, reducedMotion]);

  // Activate confetti celebration softly when entering birthday or final celebration
  useEffect(() => {
    if (chapter.id === 'birthday') {
      setCelebrationActive(true);
    } else if (chapter.id === 'finalCelebration') {
      setCelebrationActive(proposalResponse !== 'talk');
    } else {
      setCelebrationActive(false);
    }
  }, [chapter.id, proposalResponse]);

  const clearModals = () => {
    setPhoneOpen(false);
    setConfessionOpen(false);
    setSelectedMemory(null);
    setCameraOverride(null);
    setBirthdayLetterOpen(false);
    setProposalLetterOpen(false);
  };

  const goToChapter = useCallback(
    (index) => {
      const clamped = Math.max(0, Math.min(CHAPTERS.length - 1, index));
      clearModals();
      setChapterIndex(clamped);
      const target = CHAPTERS[clamped];
      if (target.id === 'proposal' || target.id === 'finalCelebration') {
        soundEngine.playProposalGlow();
      } else if (target.id === 'birthday') {
        soundEngine.playCelebration();
      } else {
        soundEngine.playTransitionChime();
      }
    },
    []
  );

  const handleToggleSound = () => {
    const next = !soundEnabled;
    setSoundEnabled(next);
    soundEngine.setEnabled(next);
    if (next) {
      soundEngine.playTap();
    }
  };

  const handleOpenPhone = () => {
    soundEngine.playMessageNotification();
    setPhoneOpen(true);
  };

  const handleOpenConfession = () => {
    soundEngine.playTap();
    setConfessionOpen(true);
  };

  const handleSelectMemory = (memory, position) => {
    soundEngine.playTap();
    setSelectedMemory(memory);
    setCameraOverride({
      pos: [position[0] * 0.72, position[1] + 0.25, position[2] + 3.4],
      target: [position[0], position[1], position[2]],
    });
  };

  const handleCloseMemory = () => {
    setSelectedMemory(null);
    setCameraOverride(null);
  };

  const handleToggleCandles = () => {
    if (candlesLit) {
      soundEngine.playCandleBlow();
      setCandlesLit(false);
      setBirthdayMessageRevealed(true);
      setCelebrationActive(true);
    } else {
      soundEngine.playCandleLight();
      setCandlesLit(true);
    }
  };

  const handleProposalRespond = (answer) => {
    setProposalResponse(answer);
    setProposalLetterOpen(false);
    if (answer === 'yes') {
      soundEngine.playCelebration();
      setCelebrationActive(true);
    } else {
      soundEngine.playProposalGlow();
    }
    setChapterIndex(CHAPTERS.length - 1);
  };

  return (
    <ErrorBoundary>
      <main className="relative h-screen w-screen overflow-hidden bg-[#07140f]">
        <SceneCanvas
          chapter={chapter}
          memories={MEMORIES}
          nightMix={nightMix}
          candlesLit={candlesLit}
          celebrationActive={celebrationActive}
          reducedMotion={reducedMotion}
          cameraOverride={cameraOverride}
          onInteractPhone={handleOpenPhone}
          onOpenConfession={handleOpenConfession}
          onSelectMemory={handleSelectMemory}
          onToggleCandles={handleToggleCandles}
          onCreated={handleCanvasCreated}
        />

        <UIOverlay
          chapterIndex={chapterIndex}
          chapter={chapter}
          soundEnabled={soundEnabled}
          onToggleSound={handleToggleSound}
          reducedMotion={reducedMotion}
          onToggleReducedMotion={() => setReducedMotion((v) => !v)}
          onPrev={() => goToChapter(chapterIndex - 1)}
          onNext={() => goToChapter(chapterIndex + 1)}
          onJump={goToChapter}
          onOpenPhone={handleOpenPhone}
          onOpenConfession={handleOpenConfession}
          candlesLit={candlesLit}
          onToggleCandles={handleToggleCandles}
          birthdayMessageRevealed={birthdayMessageRevealed}
          onOpenBirthdayLetter={() => {
            soundEngine.playTap();
            setBirthdayLetterOpen(true);
          }}
          onOpenProposalLetter={() => {
            soundEngine.playProposalGlow();
            setProposalLetterOpen(true);
          }}
          proposalResponse={proposalResponse}
          nightMix={nightMix}
          onScrubNightMix={(val) => {
            if (transitionTimerRef.current) clearInterval(transitionTimerRef.current);
            setNightMix(val);
          }}
        />

        <FirstMessageModal open={phoneOpen} onClose={() => setPhoneOpen(false)} />
        <ConfessionModal open={confessionOpen} onClose={() => setConfessionOpen(false)} />
        <MemoryModal memory={selectedMemory} onClose={handleCloseMemory} />
        <BirthdayLetterModal open={birthdayLetterOpen} onClose={() => setBirthdayLetterOpen(false)} />
        <ProposalLetterModal
          open={proposalLetterOpen}
          onClose={() => setProposalLetterOpen(false)}
          onRespond={handleProposalRespond}
        />

        <LoadingScreen visible={loading} />
      </main>
    </ErrorBoundary>
  );
}
