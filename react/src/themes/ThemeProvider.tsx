import { createContext, useCallback, useContext, useEffect, useMemo, useState, type HTMLAttributes, type ReactNode } from 'react';
import { cx } from '../utils/cx';

export type ThemeName = 'dark' | 'light';
export type ThemeSetting = ThemeName | 'system';

export interface ThemeContextValue {
  /** What the user picked: dark, light or system. */
  theme: ThemeSetting;
  /** The theme actually applied. */
  resolvedTheme: ThemeName;
  setTheme: (theme: ThemeSetting) => void;
  toggleTheme: () => void;
}

const ThemeContext = createContext<ThemeContextValue | null>(null);

export interface ThemeProviderProps extends Omit<HTMLAttributes<HTMLDivElement>, 'children'> {
  children?: ReactNode;
  /** Controlled theme. */
  theme?: ThemeSetting;
  /** Starting theme when uncontrolled. Dark is the Avistar default. @default 'dark' */
  defaultTheme?: ThemeSetting;
  onThemeChange?: (theme: ThemeSetting) => void;
  /**
   * Where `data-theme` goes. `document` sets it on <html> (whole app, portals included).
   * `wrapper` scopes it to this provider's element (previews, embedded widgets). @default 'document'
   */
  scope?: 'document' | 'wrapper';
  /** Remember the user's choice in localStorage under this key. Off when omitted. */
  storageKey?: string;
}

function systemTheme(): ThemeName {
  if (typeof window === 'undefined' || !window.matchMedia) return 'dark';
  return window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
}

function readStored(key?: string): ThemeSetting | null {
  if (!key || typeof window === 'undefined') return null;
  try { const v = window.localStorage.getItem(key); return v === 'dark' || v === 'light' || v === 'system' ? v : null; } catch { return null; }
}

/**
 * Applies the Avistar dark or light theme and renders the `.av-root` container every component expects
 * (base font, box sizing and the `av-root` container that drives responsive rules).
 */
export function ThemeProvider({ children, theme: controlled, defaultTheme = 'dark', onThemeChange, scope = 'document', storageKey, className, ...rest }: ThemeProviderProps) {
  const [inner, setInner] = useState<ThemeSetting>(() => readStored(storageKey) ?? defaultTheme);
  const theme = controlled ?? inner;
  const [sys, setSys] = useState<ThemeName>(systemTheme);

  useEffect(() => {
    if (theme !== 'system' || typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(prefers-color-scheme: light)');
    const on = () => setSys(mq.matches ? 'light' : 'dark');
    mq.addEventListener('change', on);
    return () => mq.removeEventListener('change', on);
  }, [theme]);

  const resolvedTheme: ThemeName = theme === 'system' ? sys : theme;

  useEffect(() => {
    if (scope !== 'document' || typeof document === 'undefined') return;
    const el = document.documentElement;
    const prev = el.getAttribute('data-theme');
    el.setAttribute('data-theme', resolvedTheme);
    el.style.colorScheme = resolvedTheme;
    return () => { if (prev) el.setAttribute('data-theme', prev); else el.removeAttribute('data-theme'); };
  }, [scope, resolvedTheme]);

  const setTheme = useCallback((t: ThemeSetting) => {
    if (controlled === undefined) setInner(t);
    if (storageKey) { try { window.localStorage.setItem(storageKey, t); } catch { /* storage unavailable */ } }
    onThemeChange?.(t);
  }, [controlled, storageKey, onThemeChange]);

  const toggleTheme = useCallback(() => setTheme(resolvedTheme === 'dark' ? 'light' : 'dark'), [resolvedTheme, setTheme]);

  const value = useMemo(() => ({ theme, resolvedTheme, setTheme, toggleTheme }), [theme, resolvedTheme, setTheme, toggleTheme]);

  return (
    <ThemeContext.Provider value={value}>
      <div className={cx('av-root', className)} data-theme={scope === 'wrapper' ? resolvedTheme : undefined} {...rest}>
        {children}
      </div>
    </ThemeContext.Provider>
  );
}

/** Current theme and setters. Outside a provider it reports dark and the setters do nothing. */
export function useTheme(): ThemeContextValue {
  const ctx = useContext(ThemeContext);
  return ctx ?? { theme: 'dark', resolvedTheme: 'dark', setTheme: () => {}, toggleTheme: () => {} };
}
