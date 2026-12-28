import type * as React from 'react';
import { forwardRef, type AnchorHTMLAttributes, type ButtonHTMLAttributes, type ReactNode } from 'react';
import { cx } from '../utils/cx';
import { Icon } from '../icons/Icon';
import type { IconName } from '../icons/paths';

export type ButtonKind = 'primary' | 'secondary' | 'tertiary' | 'ghost' | 'link' | 'danger' | 'danger-solid';
export type ButtonSize = 'sm' | 'md' | 'lg' | 'xl';

interface ButtonOwnProps {
  /** Visual kind. One primary per view. @default 'secondary' */
  kind?: ButtonKind;
  /** Height 32 / 40 / 44 / 52. @default 'md' */
  size?: ButtonSize;
  /** Icon before the label. */
  icon?: IconName | ReactNode;
  /** Icon after the label (the link kind shows an arrow by default). */
  iconRight?: IconName | ReactNode;
  /** Shows the spinner, sets aria-busy and blocks clicks. */
  loading?: boolean;
  children?: ReactNode;
}

export type ButtonProps = ButtonOwnProps & ButtonHTMLAttributes<HTMLButtonElement> & { href?: undefined };
export type ButtonLinkProps = ButtonOwnProps & AnchorHTMLAttributes<HTMLAnchorElement> & { href: string; disabled?: boolean };

const ICON_SIZE: Record<ButtonSize, number> = { sm: 14, md: 14, lg: 16, xl: 16 };

function renderIcon(icon: IconName | ReactNode, size: number, kind: ButtonKind) {
  if (typeof icon !== 'string') return icon;
  return <Icon name={icon as IconName} size={size} strokeWidth={kind === 'primary' ? 2.2 : 1.8} filled={icon === 'play'} />;
}

export function buttonClass(kind: ButtonKind = 'secondary', size: ButtonSize = 'md', className?: string) {
  return cx('av-btn', `av-btn--${kind}`, size !== 'md' && `av-btn--${size}`, className);
}

/**
 * Pill-shaped action. Renders a <button>, or an <a> when `href` is set.
 * @example <Button kind="primary" icon="plus">Connect account</Button>
 */
export const Button = forwardRef<HTMLButtonElement | HTMLAnchorElement, ButtonProps | ButtonLinkProps>(function Button(props, ref) {
  const { kind = 'secondary', size = 'md', icon, iconRight, loading = false, children, className, ...rest } = props;
  const iSize = ICON_SIZE[size];
  const right = iconRight ?? (kind === 'link' ? 'arrow' : undefined);
  const content = (
    <>
      {loading ? <span className="av-btn__spinner" aria-hidden="true" /> : icon ? renderIcon(icon, iSize, kind) : null}
      {children}
      {right ? renderIcon(right, kind === 'link' ? 16 : iSize, kind) : null}
    </>
  );
  const cls = buttonClass(kind, size, className);
  if ('href' in rest && rest.href !== undefined) {
    const { disabled, onClick, ...a } = rest as ButtonLinkProps;
    const off = disabled || loading;
    return (
      <a
        ref={ref as React.Ref<HTMLAnchorElement>}
        className={cls}
        aria-disabled={off || undefined}
        aria-busy={loading || undefined}
        tabIndex={off ? -1 : a.tabIndex}
        onClick={off ? e => e.preventDefault() : onClick}
        {...a}
        href={off ? undefined : a.href}
      >
        {content}
      </a>
    );
  }
  const { type = 'button', disabled, onClick, ...b } = rest as ButtonProps;
  return (
    <button
      ref={ref as React.Ref<HTMLButtonElement>}
      type={type}
      className={cls}
      disabled={disabled}
      aria-busy={loading || undefined}
      onClick={loading ? e => e.preventDefault() : onClick}
      {...b}
    >
      {content}
    </button>
  );
});
