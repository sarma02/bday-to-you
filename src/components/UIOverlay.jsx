import React, { useState } from 'react';
import {
  Volume2,
  VolumeX,
  ChevronRight,
  ChevronLeft,
  Menu,
  X,
  Flame,
  Mail,
  MessageCircle,
  Sparkles,
  Heart,
  RotateCcw,
} from 'lucide-react';
import { CHAPTERS, PERSONALIZATION } from '../data/personalization';

/**
 * Mobile-first, translucent glass UI overlay guiding the visitor through
 * every chapter without cluttering the 3D enchanted forest world.
 */
export function UIOverlay({
  chapterIndex,
  chapter,
  soundEnabled,
  onToggleSound,
  reducedMotion,
  onToggleReducedMotion,
  onPrev,
  onNext,
  onJump,
  onOpenPhone,
  onOpenConfession,
  candlesLit,
  onToggleCandles,
  onOpenBirthdayLetter,
  onOpenProposalLetter,
  proposalResponse,
  birthdayMessageRevealed,
  nightMix,
  onScrubNightMix,
}) {
  const [menuOpen, setMenuOpen] = useState(false);

  const isFirst = chapterIndex === 0;
  const isLast = chapterIndex === CHAPTERS.length - 1;
  const progress = ((chapterIndex + 1) / CHAPTERS.length) * 100;

  return (
    <div className="pointer-events-none fixed inset-0 z-20 flex flex-col justify-between safe-top safe-bottom">
      {/* TOP BAR */}
      <header className="pointer-events-auto flex items-center justify-between px-4 sm:px-6 pt-2">
        <button
          type="button"
          onClick={() => setMenuOpen(true)}
          aria-label="Open chapter menu"
          className="glass-button flex items-center gap-2 rounded-full px-3.5 py-2 text-xs font-medium tracking-wider text-gold-soft uppercase"
        >
          <Menu className="h-4 w-4" />
          <span className="hidden sm:inline">{chapter.label}</span>
          <span className="sm:hidden">
            {chapterIndex + 1}/{CHAPTERS.length}
          </span>
        </button>

        {/* Minimal Center Progress Pill */}
        <div className="hidden md:flex flex-col items-center gap-1">
          <p className="text-[10px] uppercase tracking-[0.26em] text-gold-soft/75">
            {PERSONALIZATION.projectTitle}
          </p>
          <div className="h-[2px] w-40 overflow-hidden rounded-full bg-white/15">
            <div
              className="h-full rounded-full bg-gradient-to-r from-[#f5d89a] to-[#f4a28c] transition-all duration-700"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        {/* Right Utility Controls */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onToggleReducedMotion}
            aria-label="Toggle reduced motion"
            title={reducedMotion ? 'Enable full motion' : 'Skip / reduce animations'}
            className={`glass-button rounded-full px-3 py-2 text-[11px] font-medium ${
              reducedMotion ? 'text-gold-soft border-gold-soft/60' : 'text-[#e8dfcb]/80'
            }`}
          >
            {reducedMotion ? 'Motion: Calm' : 'Skip Anim'}
          </button>

          <button
            type="button"
            onClick={onToggleSound}
            aria-label={soundEnabled ? 'Mute sound effects' : 'Enable sound effects'}
            className="glass-button flex h-9 w-9 items-center justify-center rounded-full text-gold-soft"
          >
            {soundEnabled ? <Volume2 className="h-4 w-4" /> : <VolumeX className="h-4 w-4 opacity-75" />}
          </button>
        </div>
      </header>

      {/* BOTTOM NARRATIVE & CONTROLS */}
      <footer className="pointer-events-auto mx-auto w-full max-w-xl px-4 sm:px-6 pb-2">
        <div className="glass-panel rounded-3xl p-4 sm:p-6 animate-fade-in-up">
          {/* Chapter eyebrow */}
          <div className="flex items-center justify-between">
            <p className="text-[11px] uppercase tracking-[0.24em] text-gold-soft/80">
              {chapter.id === 'entrance'
                ? PERSONALIZATION.birthdayDate
                : `Chapter ${chapter.number} · ${chapter.label}`}
            </p>
            <p className="text-[11px] text-[#e8dfcb]/55">
              {chapterIndex + 1} / {CHAPTERS.length}
            </p>
          </div>

          <h2 className="font-display mt-1 text-2xl sm:text-3xl font-medium leading-tight text-[#fff7e8]">
            {chapter.id === 'finalCelebration' && proposalResponse === 'yes'
              ? PERSONALIZATION.proposal.yesCelebrationTitle
              : chapter.id === 'finalCelebration' && proposalResponse === 'talk'
              ? PERSONALIZATION.proposal.talkResponseTitle
              : chapter.title}
          </h2>

          <p className="mt-1.5 text-xs sm:text-sm leading-relaxed text-[#e8dfcb]/85">
            {chapter.id === 'finalCelebration' && proposalResponse === 'yes'
              ? PERSONALIZATION.proposal.yesCelebrationText
              : chapter.id === 'finalCelebration' && proposalResponse === 'talk'
              ? PERSONALIZATION.proposal.talkResponseText
              : chapter.subtitle}
          </p>

          {/* Context-specific interactive triggers */}
          {chapter.id === 'firstMessage' && (
            <button
              type="button"
              onClick={onOpenPhone}
              className="glass-button mt-3.5 flex w-full items-center justify-center gap-2 rounded-full py-2.5 text-xs sm:text-sm font-medium text-gold-soft"
            >
              <MessageCircle className="h-4 w-4" />
              Message-aa Open Pannu
            </button>
          )}

          {chapter.id === 'confession' && (
            <button
              type="button"
              onClick={onOpenConfession}
              className="glass-button mt-3.5 flex w-full items-center justify-center gap-2 rounded-full py-2.5 text-xs sm:text-sm font-medium text-gold-soft"
            >
              <Mail className="h-4 w-4" />
              Card-aa Padi
            </button>
          )}

          {chapter.id === 'birthday' && (
            <div className="mt-3.5 space-y-2.5">
              {birthdayMessageRevealed && (
                <div className="rounded-2xl border border-gold-soft/30 bg-gold-soft/10 px-4 py-2.5 text-xs sm:text-sm text-[#fff5df] animate-fade-in-up">
                  {PERSONALIZATION.birthday.shortMessage}
                </div>
              )}
              <div className="grid grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={onToggleCandles}
                  className="glass-button flex items-center justify-center gap-1.5 rounded-full py-2.5 text-xs font-medium text-gold-soft"
                >
                  <Flame className={`h-4 w-4 ${candlesLit ? 'text-amber-300' : 'text-white/50'}`} />
                  {candlesLit ? 'Candles Oodhu' : 'Candles Yeththu'}
                </button>
                <button
                  type="button"
                  onClick={onOpenBirthdayLetter}
                  className="glass-button flex items-center justify-center gap-1.5 rounded-full py-2.5 text-xs font-medium text-gold-soft"
                >
                  <Mail className="h-4 w-4" />
                  Birthday Letter
                </button>
              </div>
            </div>
          )}

          {chapter.id === 'proposalTransition' && (
            <div className="mt-3.5">
              <div className="flex items-center justify-between text-[11px] text-gold-soft/80 mb-1.5">
                <span>Birthday Maalai</span>
                <span>Nilaa Raathiri</span>
              </div>
              <input
                type="range"
                min={0}
                max={1}
                step={0.01}
                value={nightMix}
                onChange={(e) => onScrubNightMix(parseFloat(e.target.value))}
                aria-label="Evening to moonlight transition"
                className="w-full accent-[#f5d89a]"
              />
            </div>
          )}

          {chapter.id === 'proposal' && (
            <button
              type="button"
              onClick={onOpenProposalLetter}
              className="mt-3.5 flex w-full items-center justify-center gap-2 rounded-full border border-gold-soft/55 bg-gradient-to-r from-[#d49a52]/75 to-[#c86b82]/65 py-3 text-xs sm:text-sm font-medium text-white shadow-lg transition hover:brightness-110"
            >
              <Heart className="h-4 w-4" />
              Proposal Letter-aa Open Pannu
            </button>
          )}

          {/* Main Navigation Row */}
          <div className="mt-4 flex items-center gap-2.5">
            {!isFirst && (
              <button
                type="button"
                onClick={onPrev}
                aria-label="Previous chapter"
                className="glass-button flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-gold-soft"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
            )}

            <button
              type="button"
              onClick={isLast ? () => onJump(0) : onNext}
              className="flex h-11 flex-1 items-center justify-center gap-2 rounded-full border border-gold-soft/50 bg-gold-soft/18 px-5 text-sm font-medium text-[#fff6df] transition hover:bg-gold-soft/28 active:scale-[0.98]"
            >
              {isLast ? (
                <>
                  <RotateCcw className="h-4 w-4" />
                  <span>{chapter.actionLabel}</span>
                </>
              ) : (
                <>
                  <span>{chapter.actionLabel}</span>
                  <ChevronRight className="h-4 w-4" />
                </>
              )}
            </button>
          </div>
        </div>
      </footer>

      {/* CHAPTER DRAWER */}
      {menuOpen && (
        <div className="pointer-events-auto fixed inset-0 z-40 flex bg-black/60 backdrop-blur-sm">
          <div className="glass-panel flex h-full w-72 max-w-[82vw] flex-col p-5 animate-fade-in-up">
            <div className="flex items-center justify-between border-b border-gold-soft/15 pb-4">
              <div className="flex items-center gap-2">
                <Sparkles className="h-4 w-4 text-gold-soft" />
                <span className="font-display text-xl text-gold-soft">Namma Kadhai</span>
              </div>
              <button
                type="button"
                onClick={() => setMenuOpen(false)}
                aria-label="Close menu"
                className="rounded-full p-1.5 text-[#e8dfcb]/75 hover:bg-white/10"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <nav className="mt-4 flex-1 space-y-1.5 overflow-y-auto no-scrollbar">
              {CHAPTERS.map((c, idx) => {
                const active = idx === chapterIndex;
                return (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => {
                      onJump(idx);
                      setMenuOpen(false);
                    }}
                    className={`flex w-full items-center justify-between rounded-xl px-3.5 py-2.5 text-left text-sm transition ${
                      active
                        ? 'border border-gold-soft/45 bg-gold-soft/18 text-gold-soft'
                        : 'text-[#e8dfcb]/80 hover:bg-white/8'
                    }`}
                  >
                    <span className="flex items-center gap-2.5">
                      <span className="text-[11px] opacity-60">{String(idx + 1).padStart(2, '0')}</span>
                      <span>{c.label}</span>
                    </span>
                  </button>
                );
              })}
            </nav>

            <p className="mt-3 border-t border-gold-soft/15 pt-3 text-[11px] text-[#e8dfcb]/55">
              Sound effects only · No background music
            </p>
          </div>
          <div className="flex-1" onClick={() => setMenuOpen(false)} />
        </div>
      )}
    </div>
  );
}
