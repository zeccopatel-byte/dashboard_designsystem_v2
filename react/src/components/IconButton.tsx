import { forwardRef, type ButtonHTMLAttributes, type ReactNode } from 'react';
import { cx } from '../utils/cx';
import { Icon } from '../icons/Icon';
import type { IconName } from '../icons/paths';

export type IconButtonKind = 'outline' | 'ghost' | 'primary';

export interface IconButtonProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children'> {
  /** Required accessible name: icon-only buttons have no visible text. */
  label: string;
  /** Icon from the line set, or your own element. */
  icon: IconName | ReactNode;
  /**
   * Outline 40px is the default (bell, settings, close, back, menu). Ghost 36px only inside rows.
   * Primary for send / connect. Every icon-only button is a circle. @default 'outline'
   */
  kind?: IconButtonKind;
  /** 40px (md) or 44px (lg). @default 'md', primary defaults to 'lg' */
  size?: 'md' | 'lg';
  /** Toggle state: renders the inverse fill. */
  pressed?: boolean;
  /** Disclosure state for a menu or panel it opens: renders the inverse fill. */
  expanded?: boolean;
  /** Unread dot (notifications). */
  dot?: boolean;
  iconSize?: number;
}

/** Circular icon-only button (`.av-ibtn`). */
export const IconButton = forwardRef<HTMLButtonElement, IconButtonProps>(function IconButton(
  { label, icon, kind = 'outline', size, pressed, expanded, dot, iconSize, className, type = 'button', ...rest }, ref) {
  const sz = size ?? (kind === 'primary' ? 'lg' : 'md');
  const iSz = iconSize ?? (icon === 'dots' || icon === 'bell' || icon === 'gear' ? 18 : 16);
  const sw = icon === 'dots' ? 3 : icon === 'bell' || icon === 'gear' ? 1.6 : kind === 'primary' ? 2.2 : 2;
  return (
    <button
      ref={ref}
      type={type}
      className={cx('av-ibtn', kind !== 'outline' && `av-ibtn--${kind}`, sz === 'lg' && 'av-ibtn--lg', className)}
      aria-label={label}
      title={rest.title ?? label}
      aria-pressed={pressed}
      aria-expanded={expanded}
      {...rest}
    >
      {typeof icon === 'string' ? <Icon name={icon as IconName} size={iSz} strokeWidth={sw} /> : icon}
      {dot ? <span className="av-ibtn__dot" aria-hidden="true" /> : null}
    </button>
  );
});
