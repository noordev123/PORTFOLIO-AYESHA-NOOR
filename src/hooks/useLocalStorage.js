import { useEffect, useState } from 'react';

// Generic localStorage-backed state. Swap the storage layer here later
// (e.g. sync with an API) without touching the components that use it.
export function useLocalStorage(key, initialValue) {
  const [value, setValue] = useState(() => {
    try {
      const stored = window.localStorage.getItem(key);
      return stored !== null ? JSON.parse(stored) : initialValue;
    } catch (error) {
      console.error(`useLocalStorage: failed to read "${key}"`, error);
      return initialValue;
    }
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch (error) {
      console.error(`useLocalStorage: failed to write "${key}"`, error);
    }
  }, [key, value]);

  return [value, setValue];
}

export default useLocalStorage;
