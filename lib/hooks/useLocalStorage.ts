'use client';

import { useEffect, useState } from 'react';

/**
 * Custom hook for managing localStorage with React state
 * Handles hydration issues by only reading localStorage on client-side
 *
 * @param key - localStorage key
 * @param initialValue - Initial value if key doesn't exist
 * @returns [value, setValue, isLoaded] tuple
 */
export function useLocalStorage<T>(
  key: string,
  initialValue: T,
): [T, (value: T | ((prev: T) => T)) => void, boolean] {
  const [storedValue, setStoredValue] = useState<T>(initialValue);
  const [isLoaded, setIsLoaded] = useState(false);

  // Hydration fix - read localStorage only on client
  useEffect(() => {
    try {
      const item = window.localStorage.getItem(key);

      if (item) {
        // eslint-disable-next-line react-hooks/set-state-in-effect -- Required for SSR hydration: localStorage is unavailable on server
        setStoredValue(JSON.parse(item));
      }
    } catch (error) {
      console.error(`Error reading localStorage key "${key}":`, error);
    }

    setIsLoaded(true);
  }, [key]);

  // Update localStorage when value changes
  const setValue = (value: T | ((prev: T) => T)) => {
    try {
      // Allow value to be a function (like useState)
      const valueToStore = value instanceof Function ? value(storedValue) : value;

      setStoredValue(valueToStore);

      if (typeof window !== 'undefined' && isLoaded) {
        window.localStorage.setItem(key, JSON.stringify(valueToStore));
      }
    } catch (error) {
      console.error(`Error setting localStorage key "${key}":`, error);
    }
  };

  return [storedValue, setValue, isLoaded];
}
