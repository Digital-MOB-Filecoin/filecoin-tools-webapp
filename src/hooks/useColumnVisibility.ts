import { useCallback, useState } from 'react';

export function useColumnVisibility<K extends string>(
  storageKey: string,
  allKeys: readonly K[]
): {
  visibility: Record<K, boolean>;
  toggle: (key: K) => void;
  isVisible: (key: K) => boolean;
} {
  const [visibility, setVisibility] = useState<Record<K, boolean>>(() => {
    try {
      const stored = localStorage.getItem(storageKey);
      if (stored) {
        const parsed = JSON.parse(stored) as Partial<Record<K, boolean>>;
        const result = {} as Record<K, boolean>;
        for (const key of allKeys) {
          result[key] = parsed[key] !== false;
        }
        return result;
      }
    } catch {
      // fall through to defaults
    }
    return Object.fromEntries(allKeys.map((k) => [k, true])) as Record<K, boolean>;
  });

  const toggle = useCallback(
    (key: K) => {
      setVisibility((prev) => {
        const visibleCount = Object.values(prev).filter(Boolean).length;
        if (prev[key] && visibleCount <= 1) return prev;

        const next = { ...prev, [key]: !prev[key] };
        try {
          localStorage.setItem(storageKey, JSON.stringify(next));
        } catch {
          // ignore storage errors
        }
        return next;
      });
    },
    [storageKey]
  );

  const isVisible = useCallback((key: K) => visibility[key] !== false, [visibility]);

  return { visibility, toggle, isVisible };
}
