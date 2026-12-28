import { forwardRef, type AnchorHTMLAttributes, type ReactNode } from 'react';
import { cx } from '../utils/cx';
import { Icon } from '../icons/Icon';

export type LinkVariant = 'inline' | 'action' | 'quiet' | 'standalone';

export interface LinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  /** inline (in copy), action (with arrow), quiet, standalone. @default 'inline' */
  variant?: LinkVariant;
  /** 13px size used in cards and rows. */
  small?: boolean;
  /** Opens in a new tab with rel="noopener" and the external icon. */
  external?: boolean;
  /** Not interactive; keeps the text in place. */
  disabled?: boolean;
  /** Hide the trailing arrow on action links. */
  hideIcon?: boolean;
  children?: ReactNode;
}

/** Text link. Action links carry a trailing arrow, external links an out-arrow. */
export const Link = forwardRef<HTMLAnchorElement, LinkProps>(function Link(
  { variant = 'inline', small, external, disabled, hideIcon, className, children, href, target, rel, onClick, ...rest }, ref) {
  const showIcon = !hideIcon && (variant === 'action' || external);
  return (
    <a
      ref={ref}
      className={cx('av-link', variant !== 'inline' && `av-link--${variant}`, small && 'av-link--sm', className)}
      href={disabled ? undefined : href}
      target={external ? '_blank' : target}
      rel={external ? 'noopener noreferrer' : rel}
      aria-disabled={disabled || undefined}
      onClick={disabled ? e => e.preventDefault() : onClick}
      {...rest}
    >
      {children}
      {showIcon ? <Icon name={external ? 'ext' : 'arrow'} size={external ? 14 : 16} strokeWidth={2} /> : null}
      {external ? <span className="av-sr-only"> (opens in a new tab)</span> : null}
    </a>
  );
});
