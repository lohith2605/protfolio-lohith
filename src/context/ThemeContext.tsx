import {
  createContext,
  useContext,
  useEffect,
  useState,
  ReactNode,
} from 'react';

export type ThemeId = 'gold' | 'blue';

interface ThemeContextValue {
  theme: ThemeId;
  toggleTheme: () => void;
  setTheme: (next: ThemeId) => void;
}

const STORAGE_KEY = 'portfolio-theme';

const ThemeContext = createContext<ThemeContextValue | undefined>(undefined);

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setThemeState] = useState<ThemeId>(() => {
    if (typeof window === 'undefined') return 'gold';
    const saved = window.localStorage.getItem(STORAGE_KEY);
    return saved === 'blue' || saved === 'gold' ? saved : 'gold';
  });

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    window.localStorage.setItem(STORAGE_KEY, theme);

    const meta = document.getElementById('theme-color-meta');
    if (meta) {
      meta.setAttribute('content', theme === 'blue' ? '#05080f' : '#0a0a0a');
    }
  }, [theme]);

  const setTheme = (next: ThemeId) => setThemeState(next);
  const toggleTheme = () =>
    setThemeState((prev) => (prev === 'gold' ? 'blue' : 'gold'));

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme(): ThemeContextValue {
  const ctx = useContext(ThemeContext);
  if (!ctx) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return ctx;
}
