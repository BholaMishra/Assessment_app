export const spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 40,
} as const;
export const radius = { sm: 10, md: 16, lg: 22, pill: 999 } as const;
export const fallbackTheme = {
  primary: '#167D75',
  secondary: '#E5F4F1',
  background: '#F5F8FC',
  surface: '#FFFFFF',
  textPrimary: '#14243A',
  textSecondary: '#68788D',
  accent: '#F2A93B',
  onPrimary: '#FFFFFF',
  overlay: 'rgba(0,0,0,0.35)',
  onAccent: '#35210E',
};
export type Colors = {
  primary: string;
  secondary: string;
  background: string;
  surface: string;
  textPrimary: string;
  textSecondary: string;
  accent: string;
  onPrimary: string;
  overlay: string;
  onAccent: string;
};
export const darkTheme: Colors = {
  primary: '#63C8B6',
  secondary: '#203E3B',
  background: '#101923',
  surface: '#1A2734',
  textPrimary: '#F3F7FB',
  textSecondary: '#A7B5C5',
  accent: '#F2B95D',
  onPrimary: '#FFFFFF',
  overlay: 'rgba(0,0,0,0.55)',
  onAccent: '#14243A',
};
