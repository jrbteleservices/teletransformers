import React from 'react';
import cx from 'clsx';

export type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  loading?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
};

const base = 'inline-flex items-center justify-center rounded-md px-4 py-2 text-sm font-medium transition-[transform,box-shadow,opacity]';

export default React.forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  { className, children, variant = 'primary', loading = false, leftIcon, rightIcon, disabled, ...props },
  ref
) {
  const isDisabled = disabled || loading;

  const variantClasses: Record<string, string> = {
    primary: 'bg-gradient-to-r from-[var(--color-primary)] to-[var(--color-secondary)] text-black shadow-md hover:brightness-95',
    secondary: 'bg-[var(--color-secondary)] text-black hover:brightness-95',
    outline: 'bg-transparent border border-[var(--color-border)] text-[var(--color-foreground)] hover:bg-white/2',
    ghost: 'bg-transparent text-[var(--color-foreground)] hover:bg-white/2'
  };

  return (
    <button
      ref={ref}
      className={cx(base, variantClasses[variant], className, isDisabled && 'opacity-50 cursor-not-allowed')}
      disabled={isDisabled}
      aria-disabled={isDisabled}
      {...props}
    >
      {loading && (
        <span className="mr-2"><svg className="animate-spin h-4 w-4" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none"></circle><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"></path></svg></span>
      )}
      {leftIcon && <span className="mr-2">{leftIcon}</span>}
      <span>{children}</span>
      {rightIcon && <span className="ml-2">{rightIcon}</span>}
    </button>
  );
});
