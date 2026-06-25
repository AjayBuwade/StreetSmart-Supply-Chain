import { useCallback, useRef, useState } from "react";

/**
 * Small, dependency-free toast system used for quick confirmations
 * like "Price updated successfully".
 */
export function useToast() {
  const [toast, setToast] = useState(null);
  const timerRef = useRef(null);

  const showToast = useCallback((message) => {
    if (timerRef.current) clearTimeout(timerRef.current);
    setToast(message);
    timerRef.current = setTimeout(() => setToast(null), 2600);
  }, []);

  return { toast, showToast };
}
