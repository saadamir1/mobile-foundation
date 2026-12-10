/**
 * Design tokens — light/dark, semantic colours, radius, elevation.
 * Forks should extend this file; avoid one-off hex in screens.
 */

import '@/global.css';

import { Platform } from 'react-native';

export const Colors = {
  light: {
    text: '#0B1220',
    textSecondary: '#5B6575',
    textMuted: '#8B95A5',
    background: '#F4F6F9',
    backgroundElevated: '#FFFFFF',
    backgroundElement: '#E8ECF2',
    backgroundSelected: '#DDE3EC',
    border: 'rgba(15, 23, 42, 0.08)',
    primary: '#0F6E8C',
    primarySoft: 'rgba(15, 110, 140, 0.12)',
    primaryText: '#FFFFFF',
    success: '#1B7F5A',
    warning: '#B86E00',
    danger: '#C0392B',
    overlay: 'rgba(11, 18, 32, 0.45)',
  },
  dark: {
    text: '#F3F6FB',
    textSecondary: '#A8B3C5',
    textMuted: '#7A8699',
    background: '#0B1118',
    backgroundElevated: '#141C26',
    backgroundElement: '#1B2532',
    backgroundSelected: '#243142',
    border: 'rgba(255, 255, 255, 0.08)',
    primary: '#3DB8D9',
    primarySoft: 'rgba(61, 184, 217, 0.16)',
    primaryText: '#041018',
    success: '#3DCF9A',
    warning: '#E3A53A',
    danger: '#F07167',
    overlay: 'rgba(0, 0, 0, 0.55)',
  },
} as const;

export type ThemeColor = keyof typeof Colors.light & keyof typeof Colors.dark;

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
    sans: 'var(--font-display)',
    serif: 'var(--font-serif)',
    rounded: 'var(--font-rounded)',
    mono: 'var(--font-mono)',
  },
});

export const Spacing = {
  half: 2,
  one: 4,
  two: 8,
  three: 12,
  four: 16,
  five: 24,
  six: 32,
  seven: 48,
  eight: 64,
} as const;

export const Radius = {
  sm: 8,
  md: 12,
  lg: 16,
  xl: 22,
  pill: 999,
} as const;

export const Elevation = {
  card: Platform.select({
    ios: {
      shadowColor: '#0B1220',
      shadowOpacity: 0.08,
      shadowRadius: 16,
      shadowOffset: { width: 0, height: 8 },
    },
    android: { elevation: 2 },
    default: {},
  }),
} as const;

export const BottomTabInset = Platform.select({ ios: 50, android: 80 }) ?? 0;
export const MaxContentWidth = 720;
