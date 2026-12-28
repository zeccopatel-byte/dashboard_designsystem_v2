import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type HTMLAttributes, type ReactNode } from 'react';
import { cx } from '../utils/cx';
import { Icon } from '../icons/Icon';
import { Portal } from './Portal';

export type NotificationKind = 'info' | 'success' | 'warning' | 'error' | 'subtle';

export interface InlineNotificationProps extends Omit<HTMLAttributes<HTMLDivElement>, 'title'> {
  kind?: NotificationKind;
  title: ReactNode;
  children?: ReactNode;
  /** Action on the right: a Link or a small Button. */
  action?: ReactNode;
  /** Shows a dismiss button. */
  onDismiss?: () => void;
}

const GLYPH: Record<NotificationKind, string> = { info: 'i', subtle: 'i', success: '✓', warning: '!', error: '!' };

/** Inline notice in the page flow. Errors announce assertively (role="alert"). */
export function InlineNotification({ kind = 'info', title, children, action, onDismiss, className, ...rest }: InlineNotificationProps) {
  return (
    <div className={cx('av-notice', kind !== 'info' && `av-notice--${kind}`, className)} role={kind === 'error' ? 'alert' : 'status'} {...rest}>
      <span className="av-notice__icon" aria-hidden="true">{GLYPH[kind]}</span>
      <span className="av-notice__body">
        <span className="av-notice__title">{title}</span>
        {children ? <span className="av-notice__text">{children}</span> : null}
      </span>
      {action}
      {onDismiss ? <button type="button" className="av-icon-btn av-icon-btn--ghost" aria-label="Dismiss" onClick={onDismiss}><Icon name="x" size={16} strokeWidth={2} /></button> : null}
    </div>
  );
}

export type ToastKind = 'default' | 'success' | 'quiet' | 'error';

export interface ToastProps extends HTMLAttributes<HTMLDivElement> {
  kind?: ToastKind;
  /** Inline action link, e.g. "View". */
  action?: { label: string; href?: string; onClick?: () => void };
  children: ReactNode;
}

/** Inverse toast. success shows the v2 check, quiet shows a spinner, error is assertive. */
export function Toast({ kind = 'default', action, children, className, ...rest }: ToastProps) {
  if (kind === 'success') {
    return <div className={cx('av-toast-v2', className)} role="status" {...rest}><Icon name="check" size={16} strokeWidth={2.2} />{children}</div>;
  }
  return (
    <div className={cx('av-toast', kind === 'quiet' && 'av-toast--quiet', kind === 'error' && 'av-toast--error', className)} role={kind === 'error' ? 'alert' : 'status'} {...rest}>
      {kind === 'quiet' ? <span className="av-spinner av-spinner--sm" aria-hidden="true" /> : kind === 'default' && action ? <span className="av-toast__dot" aria-hidden="true" /> : null}
      {children}
      {action ? <a href={action.href ?? '#'} onClick={e => { if (!action.href) e.preventDefault(); action.onClick?.(); }}>{action.label}</a> : null}
    </div>
  );
}

interface ToastItem extends Omit<ToastProps, 'children' | 'id'> { toastId: number; message: ReactNode; duration: number }
interface ToastApi { show: (message: ReactNode, opts?: Omit<ToastProps, 'children'> & { duration?: number }) => number; dismiss: (id: number) => void }
const ToastContext = createContext<ToastApi | null>(null);

/** Hosts toasts bottom-right (24px, max min(360px, 100vw − 48px)). Wrap the app once. */
export function ToastProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<ToastItem[]>([]);
  const seq = useRef(0);
  const timers = useRef(new Map<number, ReturnType<typeof setTimeout>>());
  const dismiss = useCallback((id: number) => {
    setItems(x => x.filter(t => t.toastId !== id));
    const t = timers.current.get(id); if (t) clearTimeout(t); timers.current.delete(id);
  }, []);
  const show = useCallback<ToastApi['show']>((message, opts = {}) => {
    const id = ++seq.current;
    const duration = opts.duration ?? (opts.kind === 'error' ? 8000 : 4000);
    setItems(x => [...x, { ...opts, toastId: id, message, duration }]);
    if (duration > 0) timers.current.set(id, setTimeout(() => dismiss(id), duration));
    return id;
  }, [dismiss]);
  useEffect(() => () => { timers.current.forEach(clearTimeout); }, []);
  const api = useMemo(() => ({ show, dismiss }), [show, dismiss]);
  return (
    <ToastContext.Provider value={api}>
      {children}
      <Portal>
        <div aria-live="polite" style={{ position: 'fixed', right: 24, bottom: 24, zIndex: 'var(--av-z-toast)' as unknown as number, display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 8, maxWidth: 'min(360px, calc(100vw - 48px))' }}>
          {items.map(({ toastId, message, duration: _d, ...t }) => <Toast key={toastId} {...t}>{message}</Toast>)}
        </div>
      </Portal>
    </ToastContext.Provider>
  );
}

/** `const toast = useToast(); toast.show('ARN copied', { kind: 'success' })` */
export function useToast(): ToastApi {
  const ctx = useContext(ToastContext);
  if (!ctx) throw new Error('useToast must be used inside <ToastProvider>');
  return ctx;
}

/** Like useToast, but returns null outside a ToastProvider instead of throwing. */
export function useOptionalToast(): ToastApi | null {
  return useContext(ToastContext);
}
