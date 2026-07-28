import React from 'react';
import cx from 'clsx';

export default function GlassCard({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={cx('glass p-6', className)} role="group">
      {children}
    </div>
  );
}
