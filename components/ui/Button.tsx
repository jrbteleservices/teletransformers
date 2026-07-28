import React from 'react';
import cx from 'clsx';

export default function Button({
  children,
  variant = 'primary',
  className = '',
  ...props
}: React.ButtonHTMLAttributes<HTMLButtonElement> & { variant?: 'primary' | 'ghost' }) {
  const base = 'inline-flex items-center justify-center rounded-md px-4 py-2 text-sm font-medium';
  const styles =
    variant === 'primary'
      ? 'bg-primary text-black hover:opacity-95'
      : 'bg-transparent border border-white/10 text-white hover:bg-white/3';
  return (
    <button className={cx(base, styles, className)} {...props}>
      {children}
    </button>
  );
}
