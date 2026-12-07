import { useCallback, useState } from 'react';

export function useLocalStorageToggle(
  key: string,
  defaultValue = false
): [boolean, (value: boolean) => void] {
  const [value, setValue] = useState<boolean>(() => {
    try {
      const stored = localStorage.getItem(key);
      if (stored !== null) return JSON.parse(stored) as boolean;
    } catch {
      // fall through
    }
    return defaultValue;
  });

  const set = useCallback(
    (next: boolean) => {
      setValue(next);
      try {
        localStorage.setItem(key, JSON.stringify(next));
      } catch {
        // ignore storage errors
      }
    },
    [key]
  );

  return [value, set];
}
