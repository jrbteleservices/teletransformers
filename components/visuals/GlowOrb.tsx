import React from 'react';

export default function GlowOrb({ size = 120, className = '' }: { size?: number; className?: string }) {
  return (
    <div
      style={{ width: size, height: size }}
      className={`rounded-full filter blur-2xl opacity-40 bg-[radial-gradient(ellipse_at_center,var(--color-primary),transparent_40%)] ${className}`}
      aria-hidden
    />
  );
}
