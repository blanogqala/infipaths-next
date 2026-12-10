import React from 'react';
import { Moon, Sun } from 'lucide-react';
import { RED_MOODS, useTheme } from '../context/ThemeContext';

interface ThemeSwitcherProps {
  compact?: boolean;
  className?: string;
}

export default function ThemeSwitcher({ compact = false, className = '' }: ThemeSwitcherProps) {
  const { mood, colorMode, activeMoodMeta, setMood, toggleColorMode } = useTheme();

  return (
    <div
      className={`inline-flex items-center gap-1.5 px-2 py-1 rounded-2xl bg-[var(--surface-subtle)] border border-[var(--border-subtle)] whitespace-nowrap shrink-0 ${className}`}
      role="group"
      aria-label="Theme palette and mode switcher"
    >
      <div className="flex items-center gap-1" title={`Active red shade: ${activeMoodMeta.label}`}>
        {RED_MOODS.map((m) => {
          const active = mood === m.id;
          return (
            <button
              key={m.id}
              type="button"
              onClick={() => setMood(m.id)}
              title={m.label}
              aria-label={`Switch to ${m.label} palette`}
              aria-pressed={active}
              className={`group relative inline-flex items-center gap-1.5 rounded-full transition-all cursor-pointer ${
                compact ? 'p-1' : 'px-2 py-1'
              } ${
                active
                  ? 'bg-[var(--surface-card)] shadow-sm ring-1 ring-[var(--brand-primary)]'
                  : 'hover:bg-[var(--surface-card)]/70'
              }`}
            >
              <span
                className="w-3.5 h-3.5 rounded-full shrink-0 border border-white/60 shadow-xs"
                style={{
                  background: `linear-gradient(135deg, ${m.deep} 0%, ${m.primary} 55%, ${m.rose} 100%)`,
                }}
              />
              {!compact && (
                <span
                  className={`hidden xl:inline text-[11px] font-semibold ${
                    active ? 'text-[var(--brand-ink)]' : 'text-[var(--text-muted)]'
                  }`}
                >
                  {m.shortLabel}
                </span>
              )}
            </button>
          );
        })}
      </div>

      <span className="h-4 w-px bg-[var(--border-subtle)] mx-0.5" aria-hidden="true" />

      <button
        type="button"
        onClick={toggleColorMode}
        title={colorMode === 'dark' ? 'Switch to Light Mode' : 'Switch to Midnight Burgundy Dark Mode'}
        aria-label={colorMode === 'dark' ? 'Switch to Light Mode' : 'Switch to Midnight Burgundy Dark Mode'}
        className="inline-flex items-center gap-1.5 px-2 py-1 rounded-xl text-[11px] font-semibold text-[var(--text-secondary)] hover:bg-[var(--surface-card)] hover:text-[var(--brand-ink)] transition-colors cursor-pointer"
      >
        {colorMode === 'dark' ? (
          <>
            <Sun className="w-3.5 h-3.5 text-[#F59E0B]" />
            {!compact && <span className="hidden sm:inline">Light</span>}
          </>
        ) : (
          <>
            <Moon className="w-3.5 h-3.5 text-[var(--brand-primary)]" />
            {!compact && <span className="hidden sm:inline">Midnight</span>}
          </>
        )}
      </button>
    </div>
  );
}
