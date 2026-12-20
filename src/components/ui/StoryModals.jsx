import React, { useEffect, useState } from 'react';
import { X, MessageCircle, Heart, Sparkles } from 'lucide-react';
import { PERSONALIZATION } from '../../data/personalization';

/**
 * Editable animated smartphone conversation modal for Chapter 3 — First Message.
 */
export function FirstMessageModal({ open, onClose }) {
  const [visibleCount, setVisibleCount] = useState(0);
  const thread = PERSONALIZATION.firstMessageThread;

  useEffect(() => {
    if (!open) {
      setVisibleCount(0);
      return;
    }
    setVisibleCount(1);
    const t1 = setTimeout(() => setVisibleCount(2), 700);
    const t2 = setTimeout(() => setVisibleCount(3), 1450);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, [open]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-40 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm">
      <div className="glass-panel relative w-full max-w-sm overflow-hidden rounded-[2rem] border border-gold-soft/35 shadow-2xl animate-fade-in-up">
        <div className="flex items-center justify-between border-b border-gold-soft/15 px-5 py-4">
          <div className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gold-soft/20">
              <MessageCircle className="h-4 w-4 text-gold-soft" />
            </div>
            <div>
              <p className="text-sm font-medium text-gold-soft">First Message</p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close messages"
            className="rounded-full p-2 text-[#e8dfcb]/75 hover:bg-white/10 hover:text-gold-soft"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex min-h-[260px] flex-col gap-3 p-5">
          {thread.slice(0, visibleCount).map((msg) => (
            <div
              key={msg.id}
              className={`max-w-[85%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed animate-fade-in-up ${
                msg.sender === 'you'
                  ? 'self-end rounded-br-sm bg-gold-soft/20 text-[#fff6df] border border-gold-soft/30'
                  : 'self-start rounded-bl-sm bg-white/10 text-[#f3ece0] border border-white/15'
              }`}
            >
              <p>{msg.text}</p>
            </div>
          ))}
        </div>

        <div className="h-4" />
      </div>
    </div>
  );
}

/**
 * Editable confession card modal for Chapter 4.
 */
export function ConfessionModal({ open, onClose }) {
  if (!open) return null;
  const { heading, subheading, body, signature } = PERSONALIZATION.confession;

  return (
    <div className="fixed inset-0 z-40 flex items-center justify-center bg-black/65 p-4 backdrop-blur-sm">
      <div className="glass-parchment relative w-full max-w-md rounded-3xl p-7 sm:p-9 animate-fade-in-up">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close confession card"
          className="absolute right-4 top-4 rounded-full p-2 text-[#5b4c39] hover:bg-black/10"
        >
          <X className="h-5 w-5" />
        </button>
        <p className="text-xs uppercase tracking-[0.2em] text-[#8c6c3b]">{subheading}</p>
        <h3 className="font-display mt-2 text-3xl font-semibold text-[#2d241b]">{heading}</h3>
        <div className="my-4 h-px w-16 bg-[#c49b52]/60" />
        <p className="font-display text-xl leading-relaxed text-[#382e23]">{body}</p>
        <p className="mt-6 text-right font-display text-lg italic text-[#6e5430]">{signature}</p>
      </div>
    </div>
  );
}

/**
 * Enlarged memory lightbox for Chapter 7 — Memory Garden.
 */
export function MemoryModal({ memory, onClose }) {
  if (!memory) return null;

  return (
    <div className="fixed inset-0 z-40 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm">
      <div className="glass-panel relative w-full max-w-md overflow-hidden rounded-3xl animate-fade-in-up">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close memory"
          className="absolute right-3 top-3 z-10 rounded-full bg-black/45 p-2 text-gold-soft hover:bg-black/70"
        >
          <X className="h-5 w-5" />
        </button>

        <div
          className="flex aspect-[4/3] w-full flex-col items-center justify-center p-6 text-center"
          style={{
            background: memory.image
              ? '#0b1813'
              : `linear-gradient(145deg, ${memory.palette?.[0] || '#c99b6a'}40, ${memory.palette?.[1] || '#1f4538'})`,
          }}
        >
          {memory.image ? (
            <img src={memory.image} alt={memory.title} className="h-full w-full object-cover rounded-xl" />
          ) : (
            <>
              <Sparkles className="mb-3 h-7 w-7 text-gold-soft/80" />
              <p className="font-display text-2xl text-gold-soft">{memory.title}</p>
            </>
          )}
        </div>

        <div className="p-6">
          <p className="text-xs uppercase tracking-[0.18em] text-gold-soft/75">{memory.date}</p>
          <h3 className="font-display mt-1 text-2xl text-[#f7f2e7]">{memory.title}</h3>
          <p className="mt-2 text-sm leading-relaxed text-[#e8dfcb]/85">{memory.caption}</p>
        </div>
      </div>
    </div>
  );
}

/**
 * Editable birthday letter modal for Chapter 9.
 */
export function BirthdayLetterModal({ open, onClose }) {
  if (!open) return null;
  const b = PERSONALIZATION.birthday;

  return (
    <div className="fixed inset-0 z-40 flex items-center justify-center bg-black/68 p-4 backdrop-blur-sm">
      <div className="glass-parchment relative max-h-[85vh] w-full max-w-lg overflow-y-auto rounded-3xl p-7 sm:p-9 animate-fade-in-up no-scrollbar">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close birthday letter"
          className="absolute right-4 top-4 rounded-full p-2 text-[#5b4c39] hover:bg-black/10"
        >
          <X className="h-5 w-5" />
        </button>
        <p className="text-xs uppercase tracking-[0.2em] text-[#9b6a38]">
          {PERSONALIZATION.birthdayDate}
        </p>
        <h3 className="font-display mt-1 text-3xl sm:text-4xl font-semibold text-[#2d241b]">
          {b.letterTitle}
        </h3>
        <div className="my-4 h-px w-16 bg-[#c49b52]/65" />
        <p className="font-display text-xl italic text-[#4a3927]">{b.letterGreeting}</p>
        <div className="mt-4 space-y-4 font-display text-xl leading-relaxed text-[#382e23]">
          {b.letterParagraphs.map((p, idx) => (
            <p key={idx}>{p}</p>
          ))}
        </div>
        <div className="mt-7 text-right font-display text-lg italic text-[#6e5430]">
          <p>{b.letterSignOff}</p>
          <p className="font-semibold text-[#3d2e1e]">{b.letterSignature}</p>
        </div>
      </div>
    </div>
  );
}

/**
 * Editable Moonlit Proposal Letter & Final Question modal.
 * Explicitly avoids any pressure or manipulative wording.
 */
export function ProposalLetterModal({ open, onClose, onRespond }) {
  const [step, setStep] = useState('letter');

  useEffect(() => {
    if (open) setStep('letter');
  }, [open]);

  if (!open) return null;
  const p = PERSONALIZATION.proposal;

  return (
    <div className="fixed inset-0 z-40 flex items-center justify-center bg-black/72 p-4 backdrop-blur-md">
      <div className="glass-panel relative max-h-[88vh] w-full max-w-lg overflow-y-auto rounded-3xl p-7 sm:p-9 animate-fade-in-up no-scrollbar">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close proposal letter"
          className="absolute right-4 top-4 rounded-full p-2 text-[#e8dfcb]/75 hover:bg-white/10"
        >
          <X className="h-5 w-5" />
        </button>

        {step === 'letter' ? (
          <>
            <div className="flex items-center gap-2 text-xs uppercase tracking-[0.22em] text-gold-soft/80">
              <Heart className="h-3.5 w-3.5 text-[#f08aa0]" />
              <span>Indha Nilaa Velichathula</span>
            </div>
            <h3 className="font-display mt-2 text-3xl sm:text-4xl text-gold-soft">
              {p.letterTitle}
            </h3>
            <div className="my-4 h-px w-16 bg-gold-soft/45" />
            <p className="font-display text-xl italic text-[#f2e8d4]">{p.letterGreeting}</p>
            <div className="mt-4 space-y-4 font-display text-xl leading-relaxed text-[#f7f2e7]/90">
              {p.letterParagraphs.map((para, idx) => (
                <p key={idx}>{para}</p>
              ))}
            </div>
            <div className="mt-6 text-right font-display text-lg italic text-gold-soft/85">
              <p>{p.letterSignOff}</p>
              <p className="font-semibold text-gold-soft">{p.letterSignature}</p>
            </div>
            <button
              type="button"
              onClick={() => setStep('question')}
              className="glass-button mt-7 w-full rounded-full py-3.5 text-sm font-medium tracking-wide text-gold-soft"
            >
              En Kelvi-kku Po →
            </button>
          </>
        ) : (
          <div className="py-3 text-center">
            <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-full border border-[#f08aa0]/45 bg-[#f08aa0]/15 animate-soft-pulse">
              <Heart className="h-7 w-7 text-[#f59fb2]" />
            </div>
            <p className="text-xs uppercase tracking-[0.22em] text-gold-soft/75">
              {p.questionHeading}
            </p>
            <h3 className="font-display mt-3 text-3xl sm:text-4xl leading-snug text-[#fff6e5]">
              {p.questionText}
            </h3>
            <div className="mt-8 flex flex-col gap-3">
              <button
                type="button"
                onClick={() => onRespond?.('yes')}
                className="w-full rounded-full border border-gold-soft/60 bg-gradient-to-r from-[#d99b4e]/85 to-[#e87f8d]/80 py-3.5 text-sm font-medium text-white shadow-lg transition hover:brightness-110 active:scale-[0.98]"
              >
                {p.responseButtons.yes}
              </button>
              <button
                type="button"
                onClick={() => onRespond?.('talk')}
                className="glass-button w-full rounded-full py-3 text-sm text-[#e8dfcb]"
              >
                {p.responseButtons.talk}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
