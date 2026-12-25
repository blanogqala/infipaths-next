import { Moon, Sun } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

interface ThemeSwitcherProps {
  compact?: boolean;
  className?: string;
}

export default function ThemeSwitcher({ compact = false, className = '' }: ThemeSwitcherProps) {
  const { colorMode, toggleColorMode } = useTheme();
  const isDark = colorMode === 'dark';

  return (
    <div
      className={`inline-flex items-center gap-1 px-2 py-1 rounded-2xl bg-[var(--surface-subtle)] border border-[var(--border-subtle)] whitespace-nowrap shrink-0 ${className}`}
      role="group"
      aria-label="Colour mode"
    >
      <button
        type="button"
        onClick={toggleColorMode}
        title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
        aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
        aria-pressed={isDark}
        className="inline-flex items-center gap-1.5 px-2 py-1 rounded-xl text-[11px] font-semibold text-[var(--text-secondary)] hover:bg-[var(--surface-card)] hover:text-[var(--brand-ink)] transition-colors cursor-pointer"
      >
        {isDark ? (
          <>
            <Sun className="w-4 h-4 text-[#F59E0B]" />
            {!compact && <span className="hidden sm:inline">Light mode</span>}
          </>
        ) : (
          <>
            <Moon className="w-4 h-4 text-[var(--brand-primary)]" />
            {!compact && <span className="hidden sm:inline">Dark mode</span>}
          </>
        )}
      </button>
    </div>
  );
}
