import { useColorScheme } from 'react-native';
import { Colors, ColorScheme, ThemeMode } from './colors';
import { useTripStore } from '../store/useTripStore';

export function useTheme(): { theme: ColorScheme; mode: ThemeMode } {
  const themeOverride = useTripStore((s) => s.themeMode);
  const systemScheme = useColorScheme();

  const mode: ThemeMode = themeOverride ?? (systemScheme === 'light' ? 'light' : 'dark');
  const theme = Colors[mode];

  return { theme, mode };
}