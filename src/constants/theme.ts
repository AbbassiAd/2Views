// Design System Constants — 2Views App
// Couleurs : Teal (#1B8A7A) + Orange (#D2613B) sur fond sombre

export const COLORS = {
    // Couleurs principales
    primary: '#1B8A7A',       // Teal principal
    primaryLight: '#5FB3A3',  // Teal clair
    primaryDark: '#136660',   // Teal foncé

    // Accent
    accent: '#D2613B',        // Orange principal
    accentLight: '#E89376',   // Orange clair

    // Backgrounds
    bgDark: '#0F0F1A',
    bgCard: '#1A1A2E',
    bgCardLight: '#222240',
    bgElevated: '#2A2A4A',

    // Text
    textPrimary: '#FFFFFF',
    textSecondary: '#A0A0C0',
    textMuted: '#6B6B8D',

    // Status
    success: '#4ADE80',
    warning: '#FBBF24',
    error: '#F87171',

    // Misc
    border: 'rgba(255,255,255,0.08)',
    overlay: 'rgba(0,0,0,0.5)',
    glass: 'rgba(255,255,255,0.05)',
} as const;

export type ColorKey = keyof typeof COLORS;

export const SPACING = {
    xs: 4,
    sm: 8,
    md: 16,
    lg: 24,
    xl: 32,
    xxl: 48,
} as const;

export type SpacingKey = keyof typeof SPACING;

export const FONT_SIZE = {
    xs: 11,
    sm: 13,
    md: 15,
    lg: 18,
    xl: 24,
    xxl: 32,
    hero: 42,
} as const;

export type FontSizeKey = keyof typeof FONT_SIZE;

export const BORDER_RADIUS = {
    sm: 8,
    md: 12,
    lg: 16,
    xl: 24,
    full: 999,
} as const;

export type BorderRadiusKey = keyof typeof BORDER_RADIUS;
