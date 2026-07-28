import React from 'react';
import cx from 'clsx';

export default function Card({
  children,
  className = '',
  hover = true
}: {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
}) {
  return (
    <div
      className={cx('rounded-md p-6 bg-[var(--color-surface)] border border-[var(--color-border)] shadow-sm transition-transform',
        hover && 'hover:-translate-y-1 hover:shadow-md',
        className)}
      role="article"
    >
      {children}
    </div>
  );
}
