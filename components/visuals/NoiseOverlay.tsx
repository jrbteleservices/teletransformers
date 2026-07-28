import React from 'react';

export default function NoiseOverlay({ className = '' }: { className?: string }) {
  return (
    <div
      className={`absolute inset-0 pointer-events-none opacity-5 bg-[url('/images/noise.png')] ${className}`}
      aria-hidden
    />
  );
}
