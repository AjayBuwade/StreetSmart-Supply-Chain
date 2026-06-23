import { useEffect, useState } from "react";

/**
 * Returns a debounced copy of `value`, updated only after `delay` ms have
 * passed without the value changing. Used by the navbar search so we don't
 * re-filter the product list on every keystroke.
 */
export function useDebounce(value, delay = 300) {
  const [debounced, setDebounced] = useState(value);

  useEffect(() => {
    const timer = setTimeout(() => setDebounced(value), delay);
    return () => clearTimeout(timer);
  }, [value, delay]);

  return debounced;
}
