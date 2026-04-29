export const Colors = {
  dark: {
    background: '#0A0A0F',
    surface: '#13131A',
    surfaceElevated: '#1C1C26',
    border: '#2A2A38',
    borderSubtle: '#1E1E2A',

    text: '#F0EFE8',
    textSecondary: '#9896A4',
    textTertiary: '#5A5868',

    accent: '#C8A96E',        // warm gold — travel/luxury feel
    accentSoft: '#2A2218',    // gold tint bg
    accentMuted: '#8C7548',

    success: '#4CAF7D',
    danger: '#E85D4A',
    dangerSoft: '#2A1510',
    successSoft: '#0F2A1A',

    cardGradientStart: 'rgba(19,19,26,0.95)',
    cardGradientEnd: 'rgba(10,10,15,0.6)',
    glassBackground: 'rgba(255,255,255,0.06)',
    glassBorder: 'rgba(255,255,255,0.1)',
    glassShadow: 'rgba(0,0,0,0.5)',
    overlay: 'rgba(0,0,0,0.65)',
  },
  light: {
    background: '#F5F3EE',
    surface: '#FFFFFF',
    surfaceElevated: '#FAFAF7',
    border: '#E4E0D8',
    borderSubtle: '#EDEBE5',

    text: '#1A1814',
    textSecondary: '#6B6760',
    textTertiary: '#A8A49E',

    accent: '#9B7A3A',
    accentSoft: '#F5EDD8',
    accentMuted: '#C4A06A',

    success: '#2E7D52',
    danger: '#C0392B',
    dangerSoft: '#FDE8E6',
    successSoft: '#E6F4ED',

    cardGradientStart: 'rgba(255,255,255,0.98)',
    cardGradientEnd: 'rgba(245,243,238,0.8)',
    glassBackground: 'rgba(255,255,255,0.7)',
    glassBorder: 'rgba(255,255,255,0.9)',
    glassShadow: 'rgba(0,0,0,0.12)',
    overlay: 'rgba(0,0,0,0.4)',
  },
};

export type ColorScheme = typeof Colors.dark;
export type ThemeMode = 'dark' | 'light';