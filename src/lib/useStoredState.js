import { useCallback, useState } from 'react';

export const store = {
  get(key, fallback) {
    try {
      return JSON.parse(localStorage.getItem(key)) ?? fallback;
    } catch {
      return fallback;
    }
  },
  set(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      /* storage unavailable: keep working in memory */
    }
  },
};

/** useState that is saved in localStorage. To switch keys, remount the component with a React `key`. */
export function useStoredState(key, initial) {
  const [value, setValue] = useState(() => store.get(key, initial));
  const set = useCallback(
    (next) =>
      setValue((prev) => {
        const v = typeof next === 'function' ? next(prev) : next;
        store.set(key, v);
        return v;
      }),
    [key],
  );
  return [value, set];
}
