import React from 'react';

export default function GradientText({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return <span className={`bg-clip-text text-transparent gradient-accent ${className}`}>{children}</span>;
}
