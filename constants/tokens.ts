export const TOKENS = {
  colors: {
    bg: 'var(--color-bg)',
    surface: 'var(--color-surface)',
    primary: 'var(--color-primary)',
    secondary: 'var(--color-secondary)',
    accent: 'var(--color-accent)',
    success: 'var(--color-success)',
    warning: 'var(--color-warning)',
    error: 'var(--color-error)',
    border: 'var(--color-border)',
    muted: 'var(--color-muted)',
    foreground: 'var(--color-foreground)'
  },
  spacing: {
    xs: 'var(--space-xs)',
    sm: 'var(--space-sm)',
    md: 'var(--space-md)',
    lg: 'var(--space-lg)',
    xl: 'var(--space-xl)',
    xxl: 'var(--space-xxl)'
  },
  radius: {
    sm: 'var(--radius-sm)',
    md: 'var(--radius-md)',
    lg: 'var(--radius-lg)'
  },
  shadow: {
    sm: 'var(--shadow-sm)',
    md: 'var(--shadow-md)',
    lg: 'var(--shadow-lg)'
  },
  z: {
    dropdown: 'var(--z-dropdown)',
    sticky: 'var(--z-sticky)',
    default: 'var(--z-default)'
  },
  motion: {
    fast: 'var(--motion-fast)',
    medium: 'var(--motion-medium)',
    slow: 'var(--motion-slow)',
    easing: 'var(--easing-standard)'
  }
} as const;

export type Tokens = typeof TOKENS;
