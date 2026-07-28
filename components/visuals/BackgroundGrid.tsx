import React from 'react';

export default function BackgroundGrid({ className = '' }: { className?: string }) {
  return <div className={`absolute inset-0 pointer-events-none bg-grid ${className}`} aria-hidden />;
}
