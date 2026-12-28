import { useCallback, useEffect, useId, useRef, useState, type ReactNode } from 'react';
import { cx } from '../utils/cx';
import { useDismiss } from '../utils/useDismiss';
import { Icon } from '../icons/Icon';
import type { IconName } from '../icons/paths';
import { buttonClass, type ButtonKind, type ButtonSize } from './Button';
import { Menu, focusFirstItem, type Placement } from './Menu';

export interface MenuButtonProps {
  /** Trigger label. With `iconOnly` it becomes the aria-label. */
  label: string;
  /** Trigger icon (before the label, or alone with `iconOnly`). */
  icon?: IconName;
  /** Ghost circular "⋯" style trigger for table rows. */
  iconOnly?: boolean;
  kind?: ButtonKind;
  size?: ButtonSize;
  /** Menu content: MenuItem, MenuSeparator, MenuGroupLabel. Items close the menu when clicked. */
  children: ReactNode;
  placement?: Placement;
  menuWidth?: string;
  disabled?: boolean;
  className?: string;
  onOpenChange?: (open: boolean) => void;
}

/** Button that opens a menu. Enter / Space / ArrowDown open it, Escape closes it and returns focus. */
export function MenuButton({ label, icon, iconOnly, kind = 'secondary', size = 'md', children, placement = iconOnly ? 'bottom-end' : 'bottom-start', menuWidth, disabled, className, onOpenChange }: MenuButtonProps) {
  const [open, setOpen] = useState(false);
  const wrap = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const menu = useRef<HTMLDivElement>(null);
  const id = useId();
  const set = useCallback((o: boolean, refocus = false) => { setOpen(o); onOpenChange?.(o); if (!o && refocus) trigger.current?.focus(); }, [onOpenChange]);
  const close = useCallback(() => set(false, true), [set]);
  useDismiss(open, [wrap], close);
  useEffect(() => { if (open) focusFirstItem(menu.current); }, [open]);
  return (
    <div className={cx('av-menubtn', className)} ref={wrap} style={{ display: 'inline-flex' }}>
      <button
        ref={trigger}
        type="button"
        className={iconOnly ? 'av-ibtn av-ibtn--ghost' : buttonClass(kind, size)}
        aria-haspopup="menu"
        aria-expanded={open}
        aria-controls={open ? id : undefined}
        aria-label={iconOnly ? label : undefined}
        disabled={disabled}
        onClick={() => set(!open)}
        onKeyDown={e => { if (e.key === 'ArrowDown' && !open) { e.preventDefault(); set(true); } }}
      >
        {iconOnly ? <Icon name={icon ?? 'dots'} size={18} strokeWidth={icon ? 1.8 : 3} /> : (
          <>
            {icon ? <Icon name={icon} size={14} /> : null}
            {label}
            <Icon name="chevDown" size={14} strokeWidth={2} className="av-menubtn__chev" />
          </>
        )}
      </button>
      {open ? (
        <Menu ref={menu} id={id} placement={placement} width={menuWidth} onClick={e => { if ((e.target as HTMLElement).closest('.av-menu__item')) close(); }}>
          {children}
        </Menu>
      ) : null}
    </div>
  );
}

export interface SplitButtonProps {
  label: string;
  icon?: IconName;
  onClick?: () => void;
  /** Accessible name of the chevron. @default 'More options' */
  menuLabel?: string;
  children: ReactNode;
  kind?: 'primary' | 'secondary';
  disabled?: boolean;
}

/** Primary action plus a chevron that opens related options ("Run scan ▾"). */
export function SplitButton({ label, icon, onClick, menuLabel = 'More options', children, kind = 'primary', disabled }: SplitButtonProps) {
  const [open, setOpen] = useState(false);
  const wrap = useRef<HTMLDivElement>(null);
  const chev = useRef<HTMLButtonElement>(null);
  const menu = useRef<HTMLDivElement>(null);
  const close = useCallback(() => { setOpen(false); chev.current?.focus(); }, []);
  useDismiss(open, [wrap], close);
  useEffect(() => { if (open) focusFirstItem(menu.current); }, [open]);
  return (
    <div ref={wrap} style={{ position: 'relative', display: 'inline-flex' }}>
      <div className="av-split">
        <button type="button" className={buttonClass(kind)} onClick={onClick} disabled={disabled}>
          {icon ? <Icon name={icon} size={14} strokeWidth={2.2} filled={icon === 'play'} /> : null}{label}
        </button>
        <button ref={chev} type="button" className={buttonClass(kind)} aria-label={menuLabel} aria-haspopup="menu" aria-expanded={open} disabled={disabled} onClick={() => setOpen(o => !o)}>
          <Icon name="chevDown" size={14} strokeWidth={2} />
        </button>
      </div>
      {open ? <Menu ref={menu} placement="bottom-end" onClick={e => { if ((e.target as HTMLElement).closest('.av-menu__item')) close(); }}>{children}</Menu> : null}
    </div>
  );
}
