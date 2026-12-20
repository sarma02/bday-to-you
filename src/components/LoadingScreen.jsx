import React from 'react';
import { Sparkles } from 'lucide-react';

export function LoadingScreen({ visible }) {
  if (!visible) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex flex-col items-center justify-center px-6 text-center transition-opacity duration-700"
      style={{
        background: 'radial-gradient(circle at 50% 42%, #133629 0%, #07140f 68%, #040a08 100%)',
      }}
    >
      <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-full border border-gold-soft/35 bg-gold-soft/10 animate-soft-pulse">
        <Sparkles className="h-7 w-7 text-gold-soft" strokeWidth={1.5} />
      </div>
      <h1 className="font-display text-3xl sm:text-5xl font-medium tracking-wide text-gold-soft">
        Unakkaga Seidha Chinna Ulagam
      </h1>
      <p className="mt-3 max-w-sm text-sm text-[#e8dfcb]/75">
        Unakkaga andha garden, light, ellaa chapters-um ready aagudhu…
      </p>
      <div className="mt-8 h-[2px] w-48 overflow-hidden rounded-full bg-gold-soft/15">
        <div className="h-full w-2/3 rounded-full bg-gradient-to-r from-transparent via-gold-soft to-transparent animate-pulse" />
      </div>
    </div>
  );
}
