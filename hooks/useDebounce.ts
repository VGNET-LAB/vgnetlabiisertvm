"use client";

import { useEffect, useState } from "react";

/**
 * Debounces a rapidly changing value (such as search input) by `delayMs`
 * to prevent redundant API requests and re-renders.
 */
export function useDebounce<T>(value: T, delayMs = 300): T {
  const [debouncedValue, setDebouncedValue] = useState<T>(value);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedValue(value);
    }, delayMs);

    return () => clearTimeout(timer);
  }, [value, delayMs]);

  return debouncedValue;
}
