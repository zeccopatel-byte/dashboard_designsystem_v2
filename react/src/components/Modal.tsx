import { useEffect, useId, useRef, type ReactNode, type RefObject } from 'react';
import { cx } from '../utils/cx';
import { useFocusTrap } from '../utils/useFocusTrap';
import { Icon } from '../icons/Icon';
import { Portal } from './Portal';

function useScrollLock(active: boolean) {
  useEffect(() => {
    if (!active) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = prev; };
  }, [active]);
}

function CloseButton({ onClick, label = 'Close', className = 'av-icon-btn av-icon-btn--ghost' }: { onClick: () => void; label?: string; className?: string }) {
  return <button type="button" className={className} aria-label={label} onClick={onClick}><Icon name="x" size={16} strokeWidth={2} /></button>;
}

export interface ModalProps {
  open: boolean;
  /** Called on Escape, scrim click and the close button. */
  onClose: () => void;
  title: ReactNode;
  /** Mono eyebrow above the title. */
  eyebrow?: ReactNode;
  children?: ReactNode;
  /** Footer actions, right aligned. Put the primary action last. */
  footer?: ReactNode;
  /** Danger dialogs use role="alertdialog". */
  danger?: boolean;
  /** Centered illustration above the title (success, empty). */
  art?: string;
  /** Hide the × button (e.g. forced choice). */
  hideClose?: boolean;
  /** Close when the scrim is clicked. @default true */
  closeOnScrim?: boolean;
  /** Element to focus first. Defaults to the first focusable element. */
  initialFocus?: RefObject<HTMLElement | null>;
  className?: string;
}

/**
 * Centered dialog. Traps focus, closes on Escape, restores focus to the opener and locks page scroll.
 * Becomes a bottom sheet on narrow containers.
 */
export function Modal({ open, onClose, title, eyebrow, children, footer, danger, art, hideClose, closeOnScrim = true, initialFocus, className }: ModalProps) {
  const ref = useRef<HTMLDivElement>(null);
  const titleId = useId();
  useFocusTrap(open, ref, initialFocus);
  useScrollLock(open);
  useEffect(() => {
    if (!open) return;
    const k = (e: KeyboardEvent) => { if (e.key === 'Escape') { e.stopPropagation(); onClose(); } };
    document.addEventListener('keydown', k);
    return () => document.removeEventListener('keydown', k);
  }, [open, onClose]);
  if (!open) return null;
  return (
    <Portal>
      <div className="av-modal-scrim" onMouseDown={e => { if (closeOnScrim && e.target === e.currentTarget) onClose(); }}>
        <div ref={ref} className={cx('av-modal', className)} role={danger ? 'alertdialog' : 'dialog'} aria-modal="true" aria-labelledby={titleId} tabIndex={-1}>
          {art ? (
            <div className="av-modal__body" style={{ paddingTop: 24, alignItems: 'center', textAlign: 'center' }}>
              <img className="av-modal__art" src={art} alt="" />
              <h2 className="av-modal__title" id={titleId} style={{ color: 'var(--av-text-primary)' }}>{title}</h2>
              {children}
            </div>
          ) : (
            <>
              <div className="av-modal__head">
                <div className="av-modal__heading">
                  {eyebrow ? <span className="av-eyebrow">{eyebrow}</span> : null}
                  <h2 className="av-modal__title" id={titleId}>{title}</h2>
                </div>
                {hideClose ? null : <CloseButton onClick={onClose} />}
              </div>
              {children !== undefined ? <div className="av-modal__body">{children}</div> : null}
            </>
          )}
          {footer ? <div className="av-modal__foot" style={art ? { justifyContent: 'center' } : undefined}>{footer}</div> : null}
        </div>
      </div>
    </Portal>
  );
}

export interface SideSheetProps {
  open: boolean;
  onClose: () => void;
  title: ReactNode;
  /** Content above the title (e.g. a severity tag). */
  kicker?: ReactNode;
  /** Mono line under the title (resource id, region). */
  meta?: ReactNode;
  children?: ReactNode;
  footer?: ReactNode;
  className?: string;
}

/** Right-hand sheet for finding details (`.av-sheet`). Same focus and Escape behavior as Modal. */
export function SideSheet({ open, onClose, title, kicker, meta, children, footer, className }: SideSheetProps) {
  const ref = useRef<HTMLElement>(null);
  const titleId = useId();
  useFocusTrap(open, ref);
  useScrollLock(open);
  useEffect(() => {
    if (!open) return;
    const k = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    document.addEventListener('keydown', k);
    return () => document.removeEventListener('keydown', k);
  }, [open, onClose]);
  if (!open) return null;
  return (
    <Portal>
      <div className="av-sheet-scrim" onMouseDown={onClose} />
      <aside ref={ref} className={cx('av-sheet', className)} role="dialog" aria-modal="true" aria-labelledby={titleId} style={{ position: 'fixed', zIndex: 'var(--av-z-modal)' as unknown as number }}>
        <div className="av-sheet__head">
          <div className="av-modal__heading">
            {kicker}
            <h2 className="av-modal__title" id={titleId}>{title}</h2>
            {meta ? <span className="av-table__id">{meta}</span> : null}
          </div>
          <CloseButton onClick={onClose} />
        </div>
        <div className="av-sheet__body">{children}</div>
        {footer ? <div className="av-sheet__foot">{footer}</div> : null}
      </aside>
    </Portal>
  );
}

export interface SidePanelProps {
  open: boolean;
  onClose: () => void;
  title: ReactNode;
  description?: ReactNode;
  children?: ReactNode;
  footer?: ReactNode;
  className?: string;
}

/** v2 side panel for tasks (run scan, schedule, report): `.av-panel`, width var(--av-panel-w). */
export function SidePanel({ open, onClose, title, description, children, footer, className }: SidePanelProps) {
  const ref = useRef<HTMLDivElement>(null);
  const titleId = useId();
  useFocusTrap(open, ref);
  useScrollLock(open);
  useEffect(() => {
    if (!open) return;
    const k = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    document.addEventListener('keydown', k);
    return () => document.removeEventListener('keydown', k);
  }, [open, onClose]);
  if (!open) return null;
  return (
    <Portal>
      <div style={{ position: 'fixed', inset: 0, zIndex: 'var(--av-z-modal)' as unknown as number, display: 'flex', justifyContent: 'flex-end', background: 'var(--av-overlay-panel)', backdropFilter: 'blur(2px)' }}
        onMouseDown={e => { if (e.target === e.currentTarget) onClose(); }}>
        <div ref={ref} className={cx('av-panel', className)} role="dialog" aria-modal="true" aria-labelledby={titleId} style={{ height: '100dvh', overflowY: 'auto' }}>
          <div className="av-panel__head">
            <div className="av-panel__ttl"><h2 id={titleId}>{title}</h2>{description ? <p>{description}</p> : null}</div>
            <CloseButton onClick={onClose} className="av-more-btn" />
          </div>
          <div className="av-panel__body">{children}</div>
          {footer ? <div className="av-panel__foot">{footer}</div> : null}
        </div>
      </div>
    </Portal>
  );
}
