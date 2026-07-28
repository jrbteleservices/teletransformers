export const THEME = {
  colors: {
    bg: '#02050A',
    surface: '#071C35',
    primary: '#167DFF',
    secondary: '#53A7FF',
    accentRed: '#E53935',
    accentOrange: '#FF8F00',
    white: '#FFFFFF',
    muted: '#94A3B8'
  },
  spacing: {
    xs: 4,
    sm: 8,
    md: 16,
    lg: 24,
    xl: 40
  },
  radius: {
    sm: 6,
    md: 12,
    lg: 18
  },
  shadow: {
    sm: '0 1px 3px rgba(2,5,10,0.5)',
    md: '0 6px 24px rgba(2,5,10,0.6)'
  },
  motion: {
    fast: 150,
    medium: 300,
    slow: 600
  },
  type: {
    xs: '12px',
    sm: '14px',
    base: '16px',
    lg: '20px',
    xl: '28px',
    '2xl': '36px'
  }
} as const;

export type ThemeTokens = typeof THEME;
