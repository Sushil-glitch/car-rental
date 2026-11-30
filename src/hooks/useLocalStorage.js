import { useCallback, useEffect, useState } from 'react';
import { readStorage, writeStorage } from '../services/storage';

/**
 * Sync a piece of state with localStorage under the app namespace.
 * Mirrors useState's API: [value, setValue]
 */
export default function useLocalStorage(key, initialValue) {
  const [value, setValue] = useState(() => readStorage(key, initialValue));

  useEffect(() => {
    writeStorage(key, value);
  }, [key, value]);

  const update = useCallback((next) => {
    setValue((prev) => (typeof next === 'function' ? next(prev) : next));
  }, []);

  return [value, update];
}
