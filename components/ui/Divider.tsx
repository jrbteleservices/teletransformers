import React from 'react';

export default function Divider({ className = '' }: { className?: string }) {
  return <div className={`h-px bg-[var(--color-border)] my-4 ${className}`} role="separator" />;
}
