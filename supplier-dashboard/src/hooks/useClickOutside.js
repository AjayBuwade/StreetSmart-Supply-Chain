import { useEffect } from "react";

/**
 * Closes a dropdown/menu when the user clicks (or taps) outside of it.
 * Shared by the profile menu, notification panel, and search results so
 * the same open/close behavior isn't reimplemented three times.
 */
export function useClickOutside(ref, onOutsideClick, active = true) {
  useEffect(() => {
    if (!active) return;

    function handlePointerDown(event) {
      if (ref.current && !ref.current.contains(event.target)) {
        onOutsideClick();
      }
    }

    document.addEventListener("mousedown", handlePointerDown);
    document.addEventListener("touchstart", handlePointerDown);
    return () => {
      document.removeEventListener("mousedown", handlePointerDown);
      document.removeEventListener("touchstart", handlePointerDown);
    };
  }, [ref, onOutsideClick, active]);
}
