import React, { createContext, useContext, useEffect, useState } from 'react';

export type RedMood = 'crimson' | 'ruby' | 'coral';
export type ColorMode = 'light' | 'dark';

export interface RedMoodMeta {
  id: RedMood;
  label: string;
  shortLabel: string;
  deep: string;
  dark: string;
  primary: string;
  coral: string;
  rose: string;
  tint: string;
}

// Kept as a compatibility export for older components; InfiPaths now uses one fixed brand palette.
export const RED_MOODS: RedMoodMeta[] = [{
  id: 'crimson',
  label: 'Crimson Classic',
  shortLabel: 'Crimson',
  deep: '#7F1D1D',
  dark: '#991B1B',
  primary: '#DC2626',
  coral: '#EF4444',
  rose: '#FCA5A5',
  tint: '#FEF2F2',
}];

interface ThemeContextValue {
  mood: RedMood;
  colorMode: ColorMode;
  activeMoodMeta: RedMoodMeta;
  setMood: (mood: RedMood) => void;
  setColorMode: (mode: ColorMode) => void;
  toggleColorMode: () => void;
}

const THEME_STORAGE_KEY = 'infipaths_theme_v1';
const ThemeContext = createContext<ThemeContextValue | undefined>(undefined);

function readStoredMode(): ColorMode {
  try {
    const raw = localStorage.getItem(THEME_STORAGE_KEY);
    if (!raw) return 'light';
    const parsed = JSON.parse(raw) as { colorMode?: string };
    return parsed.colorMode === 'dark' ? 'dark' : 'light';
  } catch {
    return 'light';
  }
}

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [colorMode, setColorModeState] = useState<ColorMode>(() => readStoredMode());

  useEffect(() => {
    const root = document.documentElement;
    root.setAttribute('data-red-mood', 'crimson');
    root.classList.toggle('dark', colorMode === 'dark');
    try {
      localStorage.setItem(THEME_STORAGE_KEY, JSON.stringify({ mood: 'crimson', colorMode }));
    } catch {
      // Ignore storage quota errors.
    }
  }, [colorMode]);

  const setMood = (_next: RedMood) => {
    // Brand palette is intentionally fixed to InfiPaths Crimson.
  };
  const setColorMode = (next: ColorMode) => setColorModeState(next);
  const toggleColorMode = () => setColorModeState((prev) => prev === 'dark' ? 'light' : 'dark');
  const activeMoodMeta = RED_MOODS[0];

  return (
    <ThemeContext.Provider value={{ mood: 'crimson', colorMode, activeMoodMeta, setMood, setColorMode, toggleColorMode }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error('useTheme must be used inside ThemeProvider');
  return ctx;
}
