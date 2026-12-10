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

export const RED_MOODS: RedMoodMeta[] = [
  {
    id: 'crimson',
    label: 'Crimson Classic',
    shortLabel: 'Crimson',
    deep: '#7F1D1D',
    dark: '#991B1B',
    primary: '#DC2626',
    coral: '#EF4444',
    rose: '#FCA5A5',
    tint: '#FEF2F2',
  },
  {
    id: 'ruby',
    label: 'Ruby Rose',
    shortLabel: 'Ruby',
    deep: '#881337',
    dark: '#9F1239',
    primary: '#E11D48',
    coral: '#F43F5E',
    rose: '#FDA4AF',
    tint: '#FFF1F2',
  },
  {
    id: 'coral',
    label: 'Coral Ember',
    shortLabel: 'Coral',
    deep: '#7C2D12',
    dark: '#B91C1C',
    primary: '#EF4444',
    coral: '#F87171',
    rose: '#FECACA',
    tint: '#FEF2F2',
  },
];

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

function readStoredTheme(): { mood: RedMood; colorMode: ColorMode } {
  try {
    const raw = localStorage.getItem(THEME_STORAGE_KEY);
    if (!raw) return { mood: 'crimson', colorMode: 'light' };
    const parsed = JSON.parse(raw) as { mood?: string; colorMode?: string };
    const mood: RedMood =
      parsed.mood === 'ruby' || parsed.mood === 'coral' || parsed.mood === 'crimson'
        ? parsed.mood
        : 'crimson';
    const colorMode: ColorMode = parsed.colorMode === 'dark' ? 'dark' : 'light';
    return { mood, colorMode };
  } catch {
    return { mood: 'crimson', colorMode: 'light' };
  }
}

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [mood, setMoodState] = useState<RedMood>(() => readStoredTheme().mood);
  const [colorMode, setColorModeState] = useState<ColorMode>(() => readStoredTheme().colorMode);

  useEffect(() => {
    const root = document.documentElement;
    root.setAttribute('data-red-mood', mood);
    if (colorMode === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem(THEME_STORAGE_KEY, JSON.stringify({ mood, colorMode }));
    } catch {
      // ignore storage quota errors
    }
  }, [mood, colorMode]);

  const setMood = (next: RedMood) => setMoodState(next);
  const setColorMode = (next: ColorMode) => setColorModeState(next);
  const toggleColorMode = () =>
    setColorModeState((prev) => (prev === 'dark' ? 'light' : 'dark'));

  const activeMoodMeta = RED_MOODS.find((m) => m.id === mood) || RED_MOODS[0];

  return (
    <ThemeContext.Provider
      value={{
        mood,
        colorMode,
        activeMoodMeta,
        setMood,
        setColorMode,
        toggleColorMode,
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error('useTheme must be used inside ThemeProvider');
  return ctx;
}
