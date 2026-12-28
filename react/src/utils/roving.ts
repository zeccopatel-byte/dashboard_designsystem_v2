import type { KeyboardEvent } from 'react';

/**
 * Arrow-key focus movement for a group of buttons (tabs, switchers, menus).
 * Returns the index to move to, or null when the key is not a navigation key.
 */
export function rovingIndex(e: KeyboardEvent, current: number, count: number, orientation: 'horizontal' | 'vertical' | 'both' = 'horizontal'): number | null {
  const next = orientation !== 'vertical' ? ['ArrowRight'] : [];
  const prev = orientation !== 'vertical' ? ['ArrowLeft'] : [];
  if (orientation !== 'horizontal') { next.push('ArrowDown'); prev.push('ArrowUp'); }
  if (next.includes(e.key)) return (current + 1) % count;
  if (prev.includes(e.key)) return (current - 1 + count) % count;
  if (e.key === 'Home') return 0;
  if (e.key === 'End') return count - 1;
  return null;
}
