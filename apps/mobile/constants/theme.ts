// ==============================================
// Maple Mobile Design System - Theme
// ==============================================

import { Platform } from 'react-native';

// Brand Colors
export const maple = {
  primary: '#E85D4C',
  primaryDark: '#D14A3A',
  primaryLight: '#FF7A6B',
  accent: '#A855F7',
};

// Light/Dark Theme Colors
export const Colors = {
  light: {
    text: '#111827',
    textSecondary: '#374151',
    textMuted: '#6B7280',
    background: '#FFFFFF',
    backgroundSecondary: '#F9FAFB',
    card: '#FFFFFF',
    border: '#E5E7EB',
    tint: maple.primary,
    icon: '#6B7280',
    tabIconDefault: '#9CA3AF',
    tabIconSelected: maple.primary,
  },
  dark: {
    text: '#F9FAFB',
    textSecondary: '#D1D5DB',
    textMuted: '#9CA3AF',
    background: '#0F0F0F',
    backgroundSecondary: '#141414',
    card: '#1A1A1A',
    border: '#2D2D2D',
    tint: maple.primary,
    icon: '#9CA3AF',
    tabIconDefault: '#6B7280',
    tabIconSelected: maple.primary,
  },
};

// Calendar Colors
export const calendarColors = {
  red: '#EF4444',
  orange: '#F97316',
  amber: '#F59E0B',
  yellow: '#EAB308',
  lime: '#84CC16',
  green: '#22C55E',
  teal: '#14B8A6',
  cyan: '#06B6D4',
  sky: '#0EA5E9',
  blue: '#3B82F6',
  indigo: '#6366F1',
  violet: '#8B5CF6',
  purple: '#A855F7',
  pink: '#EC4899',
  rose: '#F43F5E',
};

// Spacing
export const spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  '2xl': 48,
  xxl: 48,
};

// Border Radius
export const borderRadius = {
  sm: 4,
  md: 8,
  lg: 12,
  xl: 16,
  full: 9999,
};

// Font Sizes
export const fontSize = {
  xs: 12,
  sm: 14,
  md: 16,
  lg: 18,
  xl: 20,
  '2xl': 24,
  xxl: 24,
  xxxl: 32,
};

// Fonts
export const Fonts = Platform.select({
  ios: {
    sans: 'system-ui',
    serif: 'ui-serif',
    rounded: 'ui-rounded',
    mono: 'ui-monospace',
  },
  default: {
    sans: 'normal',
    serif: 'serif',
    rounded: 'normal',
    mono: 'monospace',
  },
  web: {
    sans: "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
    serif: "Georgia, 'Times New Roman', serif",
    rounded: "'SF Pro Rounded', sans-serif",
    mono: "SFMono-Regular, Menlo, Monaco, Consolas, monospace",
  },
});

export type CalendarColorKey = keyof typeof calendarColors;
