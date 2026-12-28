import { useEffect, useState, type ReactNode } from 'react';
import { createPortal } from 'react-dom';
import { useTheme } from '../themes/ThemeProvider';

/**
 * Renders children into document.body inside an `.av-root` wrapper that carries the current theme,
 * so overlays keep Avistar fonts, sizing and container queries.
 */
export function Portal({ children, container }: { children: ReactNode; container?: HTMLElement | null }) {
  const { resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  if (!mounted || typeof document === 'undefined') return null;
  return createPortal(<div className="av-root av-portal" data-theme={resolvedTheme}>{children}</div>, container ?? document.body);
}
