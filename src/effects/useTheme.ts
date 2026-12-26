import { useEffect, useState } from 'react';

export const themeOptions = [
  { id: 'blue', label: 'Classic blue' },
  { id: 'amethyst', label: 'Amethyst' },
  { id: 'mako', label: 'Mako green' },
  { id: 'crimson', label: 'Crimson' },
  { id: 'midnight', label: 'Midnight' },
  { id: 'gold', label: 'Gold' },
] as const;

export type Theme = (typeof themeOptions)[number]['id'];

const storageKey = 'mf-native-theme';

function readTheme(): Theme {
  try {
    const saved = localStorage.getItem(storageKey);
    return themeOptions.find(({ id }) => id === saved)?.id ?? 'blue';
  } catch {
    return 'blue';
  }
}

export function useTheme() {
  const [theme, setTheme] = useState(readTheme);

  useEffect(() => {
    document.documentElement.dataset.portfolioTheme = theme;
    document.documentElement.dataset.makoTheme = theme;

    try {
      localStorage.setItem(storageKey, theme);
    } catch {
      // The theme still applies when local storage is unavailable.
    }
  }, [theme]);

  return [theme, setTheme] as const;
}
