import React from 'react';

/**
 * Placeholder background animation container.
 * Real animations will be implemented in later sprints (GSAP / Framer Motion).
 */
export default function AnimatedBackground({ className = '' }: { className?: string }) {
  return (
    <div className={`absolute inset-0 pointer-events-none bg-grid ${className}`} aria-hidden>
      {/* subtle visual — will be replaced by an animated canvas in later sprints */}
    </div>
  );
}
