import { useEffect, useState } from "react";

/**
 * Debounce any changing value
 * @param value - the value to debounce
 * @param delay - debounce delay in ms (default: 500)
 */
export function useDebounce(value, delay = 500) {
  const [debouncedValue, setDebouncedValue] = useState(value);

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedValue(value?.trim());
    }, delay);

    return () => clearTimeout(handler);
  }, [value, delay]);

  return debouncedValue;
}
