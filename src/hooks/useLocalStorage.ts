import { useEffect, useState } from 'react';

/**
 * Simple hook that syncs React state with localStorage.
 * Great for saving subscriptions, likes, and comments in demo mode
 * before connecting a real database or authentication backend.
 */
export function useLocalStorage<T>(key: string, initialValue: T) {
  const [value, setValue] = useState<T>(() => {
    try {
      const saved = window.localStorage.getItem(key);
      return saved ? (JSON.parse(saved) as T) : initialValue;
    } catch {
      return initialValue;
    }
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // Ignore storage quota or private-mode errors
    }
  }, [key, value]);

  return [value, setValue] as const;
}
