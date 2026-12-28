import type * as React from 'react';
import { cloneElement, isValidElement, useId, useRef, useState, type ReactElement, type ReactNode } from 'react';
import { cx } from '../utils/cx';
import { useDismiss } from '../utils/useDismiss';

export interface TooltipProps {
  /** Short text. Keep it to one line. */
  content: ReactNode;
  /** The trigger: a focusable element (button, link). It gets aria-describedby. */
  children: ReactElement<{ 'aria-describedby'?: string }>;
  /** Where the bubble sits. @default 'top' */
  placement?: 'top' | 'bottom' | 'right';
  className?: string;
}

/** Hover / focus tooltip (`.av-tip` + `.av-tooltip`). Pure CSS show/hide, keyboard reachable. */
export function Tooltip({ content, children, placement = 'top', className }: TooltipProps) {
  const id = useId();
  const posStyle = placement === 'bottom'
    ? { top: 'calc(100% + 8px)', bottom: 'auto' }
    : placement === 'right'
      ? { left: 'calc(100% + 8px)', bottom: 'auto', top: '50%', transform: 'translateY(-50%)' }
      : undefined;
  const trigger = isValidElement(children) ? cloneElement(children, { 'aria-describedby': id }) : children;
  return (
    <span className={cx('av-tip', className)}>
      {trigger}
      <span className={cx('av-tooltip', `av-tooltip--${placement}`)} id={id} role="tooltip" style={posStyle}>{content}</span>
    </span>
  );
}

/** Dotted-underline term with a tooltip definition ("blast radius"). */
export function Definition({ term, children }: { term: ReactNode; children: ReactNode }) {
  return <Tooltip content={children}><button type="button" className="av-definition">{term}</button></Tooltip>;
}

export interface ToggletipProps {
  /** Bubble content (can hold a link). */
  children: ReactNode;
  /** Accessible name of the "i" button. @default 'More information' */
  label?: string;
  defaultOpen?: boolean;
  className?: string;
}

/** Click-to-open info bubble ("i"). Use for content with links; tooltips can't hold interactive content. */
export function Toggletip({ children, label = 'More information', defaultOpen = false, className }: ToggletipProps) {
  const [open, setOpen] = useState(defaultOpen);
  const ref = useRef<HTMLSpanElement>(null);
  useDismiss(open, [ref], () => setOpen(false));
  return (
    <span ref={ref} className={cx('av-toggletip', className)} style={{ display: 'inline-flex', position: 'relative', verticalAlign: 'middle' }}>
      <button type="button" className="av-toggletip__btn" aria-expanded={open} aria-label={label} onClick={() => setOpen(o => !o)}>i</button>
      {open ? <span className="av-toggletip__bubble" role="status" style={{ position: 'absolute', top: 'calc(100% + 8px)', left: 0, width: 240, zIndex: 'var(--av-z-dropdown)' as unknown as number }}>{children}</span> : null}
    </span>
  );
}

export interface PopoverProps {
  /** Trigger element. Gets aria-expanded and toggles the popover on click. */
  trigger: ReactElement<{ onClick?: (e: unknown) => void; 'aria-expanded'?: boolean; 'aria-haspopup'?: 'dialog' }>;
  title?: ReactNode;
  children?: ReactNode;
  /** Buttons row at the bottom. */
  actions?: ReactNode;
  /** Opens under (default) or above the trigger, with a caret. */
  placement?: 'bottom' | 'top';
  caret?: boolean;
  width?: string;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
}

/** Click-triggered panel with a title, text and actions (`.av-popover`). Escape and outside click close it. */
export function Popover({ trigger, title, children, actions, placement = 'bottom', caret = true, width, open: controlled, onOpenChange }: PopoverProps) {
  const [inner, setInner] = useState(false);
  const open = controlled ?? inner;
  const set = (o: boolean) => { if (controlled === undefined) setInner(o); onOpenChange?.(o); };
  const ref = useRef<HTMLSpanElement>(null);
  const id = useId();
  useDismiss(open, [ref], () => set(false));
  const t = cloneElement(trigger, {
    'aria-expanded': open, 'aria-haspopup': 'dialog',
    onClick: (e: unknown) => { trigger.props.onClick?.(e); set(!open); },
  });
  return (
    <span ref={ref} style={{ position: 'relative', display: 'inline-flex' }}>
      {t}
      {open ? (
        <PopoverPanel id={id} title={title} actions={actions} caret={caret ? placement : undefined}
          style={{ position: 'absolute', left: 0, zIndex: 'var(--av-z-dropdown)' as unknown as number, width: width ?? 'max-content', maxWidth: 'min(320px, 90vw)', ...(placement === 'bottom' ? { top: 'calc(100% + 10px)' } : { bottom: 'calc(100% + 10px)' }) }}>
          {children}
        </PopoverPanel>
      ) : null}
    </span>
  );
}

export interface PopoverPanelProps extends Omit<React.HTMLAttributes<HTMLDivElement>, 'title'> {
  title?: ReactNode;
  actions?: ReactNode;
  /** Caret on the top (panel below its anchor) or bottom. */
  caret?: 'top' | 'bottom';
}

/** The popover surface on its own, for custom positioning or static use. */
export function PopoverPanel({ title, actions, caret, className, children, ...rest }: PopoverPanelProps) {
  return (
    <div role="dialog" aria-label={typeof title === 'string' ? title : undefined} className={cx('av-popover', caret && `av-popover--caret-${caret}`, className)} {...rest}>
      {title ? <span className="av-popover__title">{title}</span> : null}
      {children}
      {actions ? <div className="av-popover__actions">{actions}</div> : null}
    </div>
  );
}
