import { useCallback, useRef, useState } from 'react';

/**
 * Controlled / uncontrolled state in one hook.
 * Pass `value` to control it from outside; otherwise `defaultValue` seeds internal state.
 */
export function useControllable<T>(value: T | undefined, defaultValue: T, onChange?: (next: T) => void): [T, (next: T) => void] {
  const [inner, setInner] = useState<T>(defaultValue);
  const controlled = value !== undefined;
  const cb = useRef(onChange);
  cb.current = onChange;
  const set = useCallback((next: T) => {
    if (!controlled) setInner(next);
    cb.current?.(next);
  }, [controlled]);
  return [controlled ? (value as T) : inner, set];
}
