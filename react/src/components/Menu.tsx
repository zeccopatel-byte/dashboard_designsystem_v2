import { forwardRef, type ButtonHTMLAttributes, type CSSProperties, type HTMLAttributes, type KeyboardEvent, type ReactNode } from 'react';
import { cx } from '../utils/cx';
import { Icon } from '../icons/Icon';
import type { IconName } from '../icons/paths';

export type Placement = 'bottom-start' | 'bottom-end' | 'top-start' | 'top-end';

/** Inline position for a menu or popover anchored to a `position:relative` parent. */
export function placementStyle(p: Placement, offset = 6): CSSProperties {
  const s: CSSProperties = { position: 'absolute', zIndex: 'var(--av-z-dropdown)' as unknown as number };
  if (p.startsWith('bottom')) s.top = `calc(100% + ${offset}px)`; else s.bottom = `calc(100% + ${offset}px)`;
  if (p.endsWith('start')) s.left = 0; else s.right = 0;
  return s;
}

const ITEM_SEL = '[role="menuitem"]:not(:disabled),[role="option"]:not(:disabled),[role="menuitemradio"]:not(:disabled),[role="menuitemcheckbox"]:not(:disabled)';

/** Arrow / Home / End / type-ahead focus movement inside a menu or listbox. */
export function menuKeyDown(e: KeyboardEvent<HTMLElement>) {
  const items = Array.from(e.currentTarget.querySelectorAll<HTMLElement>(ITEM_SEL));
  if (!items.length) return;
  const i = items.indexOf(document.activeElement as HTMLElement);
  let n: number | null = null;
  if (e.key === 'ArrowDown') n = i < 0 ? 0 : (i + 1) % items.length;
  else if (e.key === 'ArrowUp') n = i < 0 ? items.length - 1 : (i - 1 + items.length) % items.length;
  else if (e.key === 'Home') n = 0;
  else if (e.key === 'End') n = items.length - 1;
  else if (e.key.length === 1 && /\S/.test(e.key)) {
    const k = e.key.toLowerCase();
    const order = [...items.slice(i + 1), ...items.slice(0, i + 1)];
    const hit = order.find(el => (el.textContent ?? '').trim().toLowerCase().startsWith(k));
    if (hit) n = items.indexOf(hit);
  }
  if (n !== null) { e.preventDefault(); items[n]?.focus(); }
}

/** Focuses the selected item, or the first one. */
export function focusFirstItem(menu: HTMLElement | null) {
  if (!menu) return;
  const sel = menu.querySelector<HTMLElement>('[aria-selected="true"],[aria-checked="true"]');
  (sel ?? menu.querySelector<HTMLElement>(ITEM_SEL))?.focus({ preventScroll: true });
}

export interface MenuProps extends HTMLAttributes<HTMLDivElement> {
  /** menu (actions) or listbox (single choice). @default 'menu' */
  role?: 'menu' | 'listbox';
  /** Anchor the menu under / over its `position:relative` parent. Omit for in-flow menus. */
  placement?: Placement;
  /** Width, e.g. 'min(300px,100%)'. */
  width?: CSSProperties['width'];
  /** Footer slot (e.g. "Connect account"). */
  footer?: ReactNode;
}

/** Floating list of actions or options (`.av-menu`). Arrow keys move focus. */
export const Menu = forwardRef<HTMLDivElement, MenuProps>(function Menu({ role = 'menu', placement, width, footer, className, style, children, onKeyDown, ...rest }, ref) {
  return (
    <div
      ref={ref}
      role={role}
      className={cx('av-menu', className)}
      style={{ ...(placement ? placementStyle(placement) : null), ...(width ? { width } : null), ...style }}
      onKeyDown={e => { menuKeyDown(e); onKeyDown?.(e); }}
      {...rest}
    >
      {children}
      {footer ? <div className="av-menu__foot">{footer}</div> : null}
    </div>
  );
});

export interface MenuItemProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  icon?: IconName | ReactNode;
  /** Keyboard shortcut hint on the right. */
  shortcut?: ReactNode;
  /** Destructive action, rendered in the error color. */
  danger?: boolean;
  /** Selected option: shows the check (role option / menuitemradio). */
  selected?: boolean;
  /** Role. Defaults to menuitem, or option inside a listbox when `selected` is passed. */
  role?: 'menuitem' | 'option' | 'menuitemradio' | 'menuitemcheckbox';
  /** Rich row: logo, title, sub line and score. */
  logo?: string;
  sub?: ReactNode;
  /** Posture score shown on the right of a rich row. */
  score?: number;
}

export function postureClass(score: number) {
  return score >= 80 ? 'av-posture--good' : score >= 65 ? 'av-posture--fair' : 'av-posture--poor';
}

/** One row of a Menu. */
export const MenuItem = forwardRef<HTMLButtonElement, MenuItemProps>(function MenuItem(
  { icon, shortcut, danger, selected, role, logo, sub, score, className, children, type = 'button', ...rest }, ref) {
  const rich = logo !== undefined || sub !== undefined;
  const r = role ?? (selected !== undefined ? 'option' : 'menuitem');
  const selAttr = r === 'option' ? { 'aria-selected': selected } : r === 'menuitemradio' || r === 'menuitemcheckbox' ? { 'aria-checked': selected } : {};
  return (
    <button ref={ref} type={type} role={r} tabIndex={-1} className={cx('av-menu__item', danger && 'av-menu__item--danger', rich && 'av-menu__item--rich', className)} {...selAttr} {...rest}>
      {icon ? (typeof icon === 'string' ? <Icon name={icon as IconName} /> : icon) : null}
      {rich ? (
        <>
          {logo ? <span className="av-menu__logo"><img src={logo} alt="" /></span> : null}
          <span className="av-menu__text"><span>{children}</span>{sub ? <span className="av-menu__sub">{sub}</span> : null}</span>
          {score !== undefined ? <span className={cx('av-menu__score', postureClass(score))}>{score}</span> : null}
        </>
      ) : children}
      {shortcut ? <kbd className="av-menu__kbd">{shortcut}</kbd> : null}
      {selected ? <Icon name="check" size={14} strokeWidth={2.2} className="av-menu__check" /> : null}
    </button>
  );
});

/** Divider between menu groups. */
export function MenuSeparator() {
  return <div className="av-menu__sep" role="separator" />;
}

/** Mono group heading inside a menu. */
export function MenuGroupLabel({ children }: { children: ReactNode }) {
  return <span className="av-menu__group" role="presentation">{children}</span>;
}
