import { useId as useReactId } from 'react';

/** Stable id for label/description wiring. Uses the caller's id when given. */
export function useFieldId(id?: string, prefix = 'av'): string {
  const auto = useReactId().replace(/:/g, '');
  return id ?? `${prefix}-${auto}`;
}
