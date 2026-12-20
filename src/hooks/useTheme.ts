import { useCallback, useEffect, useState } from 'react';

export type ResolvedTheme = 'light' | 'dark';
export type StoredScheme = 'light' | 'dark' | null;

const STORAGE_KEY = 'color-scheme';

function getSystemTheme(): ResolvedTheme {
  if (typeof window === 'undefined' || !window.matchMedia) {
    return 'light';
  }
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

function readStoredScheme(): StoredScheme {
  if (typeof window === 'undefined') return null;
  try {
    const val = window.localStorage.getItem(STORAGE_KEY);
    return val === 'light' || val === 'dark' ? val : null;
  } catch {
    return null;
  }
}

function writeStoredScheme(scheme: StoredScheme): void {
  if (typeof window === 'undefined') return;
  try {
    if (scheme === null) {
      window.localStorage.removeItem(STORAGE_KEY);
    } else {
      window.localStorage.setItem(STORAGE_KEY, scheme);
    }
  } catch {
    // Storage unavailable (private browsing or restricted sandbox); still apply in-memory.
  }
}

function applySchemeToDocument(stored: StoredScheme, resolved: ResolvedTheme): void {
  if (typeof document === 'undefined') return;
  const metaContent = stored ?? 'light dark';
  const meta = document.querySelector<HTMLMetaElement>('meta[name="color-scheme"]');
  if (meta) {
    meta.setAttribute('content', metaContent);
  }
  document.documentElement.classList.toggle('dark', resolved === 'dark');
}

export function useTheme() {
  const [stored, setStored] = useState<StoredScheme>(() => readStoredScheme());
  const [systemTheme, setSystemTheme] = useState<ResolvedTheme>(() => getSystemTheme());

  const resolvedTheme: ResolvedTheme = stored ?? systemTheme;

  useEffect(() => {
    applySchemeToDocument(stored, resolvedTheme);
  }, [stored, resolvedTheme]);

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mql = window.matchMedia('(prefers-color-scheme: dark)');
    const handleSystemChange = (event: MediaQueryListEvent) => {
      setSystemTheme(event.matches ? 'dark' : 'light');
    };
    mql.addEventListener('change', handleSystemChange);
    return () => mql.removeEventListener('change', handleSystemChange);
  }, []);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const handleStorage = (event: StorageEvent) => {
      if (event.key === STORAGE_KEY) {
        setStored(event.newValue === 'light' || event.newValue === 'dark' ? event.newValue : null);
      }
    };
    window.addEventListener('storage', handleStorage);
    return () => window.removeEventListener('storage', handleStorage);
  }, []);

  const toggleTheme = useCallback(() => {
    const currentSystem = getSystemTheme();
    const currentResolved = stored ?? currentSystem;
    const target: ResolvedTheme = currentResolved === 'dark' ? 'light' : 'dark';
    const nextStored: StoredScheme = target === currentSystem ? null : target;
    writeStoredScheme(nextStored);
    setStored(nextStored);
  }, [stored]);

  return {
    theme: resolvedTheme,
    isSystemDefault: stored === null,
    toggleTheme,
  };
}
