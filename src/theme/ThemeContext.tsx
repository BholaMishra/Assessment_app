import React, {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import { useColorScheme } from 'react-native';
import { darkTheme, fallbackTheme } from './tokens';
import type { Colors } from './tokens';
import { storage } from '../services/storage';
import type { LayoutTheme, ThemeMode } from '../types';
type ThemeValue = {
  mode: ThemeMode;
  setMode: (mode: ThemeMode) => void;
  colors: Colors;
  dark: boolean;
  applyConfigTheme: (theme: LayoutTheme | null) => void;
};
const Context = createContext<ThemeValue | null>(null);
export function ThemeProvider({ children }: React.PropsWithChildren) {
  const system = useColorScheme();
  const [mode, setModeState] = useState<ThemeMode>('system');
  const [configTheme, setConfigTheme] = useState<LayoutTheme | null>(null);
  useEffect(() => {
    storage.get<ThemeMode>('theme-mode', 'system').then(setModeState);
  }, []);
  const setMode = (m: ThemeMode) => {
    setModeState(m);
    void storage.set('theme-mode', m);
  };
  const dark = mode === 'dark' || (mode === 'system' && system === 'dark');
  const base = dark ? darkTheme : fallbackTheme;
  const colors = useMemo(
    () =>
      dark
        ? darkTheme
        : configTheme
          ? {
              primary: configTheme.primary,
              secondary: configTheme.secondary,
              background: configTheme.background,
              surface: configTheme.surface,
              textPrimary: configTheme.textPrimary,
              textSecondary: configTheme.textSecondary,
              accent: configTheme.accent,
              onPrimary: '#FFFFFF',
              overlay: 'rgba(0,0,0,0.35)',
              onAccent: '#35210E',
            }
          : base,
    [configTheme, dark],
  );
  const value = useMemo(
    () => ({ mode, setMode, colors, dark, applyConfigTheme: setConfigTheme }),
    [mode, colors, dark],
  );
  return <Context.Provider value={value}>{children}</Context.Provider>;
}
export const useTheme = () => {
  const value = useContext(Context);
  if (!value) throw new Error('useTheme must be used inside ThemeProvider');
  return value;
};
