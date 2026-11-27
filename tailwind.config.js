/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    fontFamily: {
      serif: ['"Newsreader"', 'Georgia', 'serif'],
      sans: ['"DM Sans"', 'system-ui', 'sans-serif'],
      mono: ['"JetBrains Mono"', 'monospace'],
    },
    colors: {
      transparent: 'transparent',
      current: 'currentColor',
      paper: '#F3EFE7',
      'paper-warm': '#EDE8DC',
      surface: '#FDFBF7',
      ink: '#1B1B18',
      'ink-light': '#6B6B63',
      'ink-faint': '#9E9E93',
      rule: '#D4D0C8',
      'rule-light': '#E8E4DC',
      accent: '#C4471A',
      'accent-light': '#FBE9E0',
      'accent-dark': '#9E3814',
      sage: '#8B9E82',
      'sage-light': '#E8EDE5',
      'sage-dark': '#5C6E55',
      'dusty-rose': '#C4918A',
      'rose-light': '#F5E6E3',
      'rose-dark': '#9E6B63',
      positive: '#3D7A47',
      'positive-light': '#E5F0E7',
      warning: '#C9941A',
      'warning-light': '#FBF4E0',
      white: '#FFFFFF',
      black: '#000000',
    },
    spacing: {
      0: '0px',
      px: '1px',
      0.5: '2px',
      1: '4px',
      2: '8px',
      3: '12px',
      4: '16px',
      5: '20px',
      6: '24px',
      8: '32px',
      10: '40px',
      12: '48px',
      16: '64px',
      20: '80px',
      24: '96px',
      32: '128px',
      40: '160px',
      48: '192px',
      56: '224px',
      64: '256px',
    },
    fontSize: {
      xs: ['0.6875rem', { lineHeight: '1rem' }],       // 11px
      sm: ['0.8125rem', { lineHeight: '1.25rem' }],     // 13px
      base: ['0.9375rem', { lineHeight: '1.5rem' }],    // 15px
      lg: ['1.0625rem', { lineHeight: '1.625rem' }],    // 17px
      xl: ['1.25rem', { lineHeight: '1.75rem' }],       // 20px
      '2xl': ['1.5rem', { lineHeight: '2rem' }],        // 24px
      '3xl': ['2rem', { lineHeight: '2.5rem' }],        // 32px
      '4xl': ['2.5rem', { lineHeight: '3rem' }],        // 40px
      '5xl': ['3rem', { lineHeight: '3.5rem' }],        // 48px
    },
    borderRadius: {
      none: '0',
      sm: '2px',
      DEFAULT: '4px',
      md: '6px',
      lg: '8px',
      full: '9999px',
    },
    extend: {
      fontVariantNumeric: {
        tabular: 'tabular-nums',
      },
      maxWidth: {
        content: '1200px',
      },
    },
  },
  plugins: [],
};
