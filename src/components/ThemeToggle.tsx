import { useTheme } from '../hooks/useTheme';

export default function ThemeToggle() {
  const { theme, toggle } = useTheme();
  const isDark = theme === 'dark';

  return (
    <button
      onClick={toggle}
      aria-label={`Switch to ${isDark ? 'light' : 'dark'} mode`}
      className="relative w-14 h-7 rounded-full border hairline bg-cream/40 dark:bg-moss-dark/40 transition-colors flex items-center px-1"
    >
      <span
        className={`absolute top-1 left-1 w-5 h-5 rounded-full bg-ink dark:bg-parchment transition-transform duration-300 ease-out ${
          isDark ? 'translate-x-7' : 'translate-x-0'
        }`}
      />
      <span className="ml-auto font-mono text-[9px] tracking-widest uppercase opacity-60 pointer-events-none select-none">
        {isDark ? 'DK' : 'LT'}
      </span>
    </button>
  );
}
