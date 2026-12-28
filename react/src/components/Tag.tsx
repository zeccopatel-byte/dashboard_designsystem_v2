import { type ButtonHTMLAttributes, type HTMLAttributes, type ReactNode } from 'react';
import { cx } from '../utils/cx';
import { Icon } from '../icons/Icon';

export type Severity = 'critical' | 'high' | 'medium' | 'low' | 'info';
export type Provider = 'aws' | 'azure' | 'gcp';

export type TagVariant =
  | { variant: 'severity'; severity: Severity }
  | { variant: 'provider'; provider: Provider; /** Plain mono chip instead of the provider color. */ mono?: boolean }
  | { variant: 'mono' }
  | { variant: 'role' }
  | { variant: 'count'; /** Neutral count (e.g. "3 new"). */ neutral?: boolean }
  | { variant: 'new' }
  | { variant: 'delta'; direction?: 'down' | 'up' };

export type TagProps = TagVariant & Omit<HTMLAttributes<HTMLSpanElement>, 'children'> & { children?: ReactNode };

/**
 * Severity, provider, role, count and delta chips.
 * @example <Tag variant="severity" severity="critical">Critical</Tag>
 */
export function Tag(props: TagProps) {
  const { className, children } = props;
  const rest = stripTagProps(props);
  switch (props.variant) {
    case 'severity':
      return <span className={cx('av-tag', props.severity !== 'info' && `av-tag--${props.severity}`, className)} {...rest}><span className="av-tag__dot" aria-hidden="true" />{children}</span>;
    case 'provider':
      return <span className={cx('av-tag', props.mono ? 'av-tag--mono' : `av-tag--${props.provider}`, className)} {...rest}>{children ?? (props.mono ? props.provider.toUpperCase() : props.provider === 'aws' ? 'AWS' : props.provider === 'gcp' ? 'GCP' : 'Azure')}</span>;
    case 'mono':
      return <span className={cx('av-tag av-tag--mono', className)} {...rest}>{children}</span>;
    case 'role':
      return <span className={cx('av-tag av-tag--mono av-tag--role', className)} {...rest}>{children}</span>;
    case 'count':
      return <span className={cx('av-tag', props.neutral ? 'av-tag--count-neutral' : 'av-tag--count', className)} {...rest}>{children}</span>;
    case 'new':
      return <span className={cx('av-tag av-tag--low av-tag--count-neutral', className)} {...rest}>{children ?? 'NEW'}</span>;
    case 'delta': {
      const up = props.direction === 'up';
      return <span className={cx('av-tag av-tag--delta', up && 'av-tag--delta-up', className)} {...rest}><Icon name={up ? 'up' : 'down'} size={12} strokeWidth={2.2} />{children}</span>;
    }
  }
}

function stripTagProps(p: TagProps): HTMLAttributes<HTMLSpanElement> {
  const { variant: _v, className: _c, children: _ch, ...r } = p as TagProps & Record<string, unknown>;
  delete (r as Record<string, unknown>).severity; delete (r as Record<string, unknown>).provider; delete (r as Record<string, unknown>).mono;
  delete (r as Record<string, unknown>).neutral; delete (r as Record<string, unknown>).direction;
  return r as HTMLAttributes<HTMLSpanElement>;
}

export interface FilterChipProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'onChange'> {
  /** Selected state (aria-pressed). */
  selected?: boolean;
  onSelectedChange?: (selected: boolean) => void;
}

/** Toggleable filter chip. */
export function FilterChip({ selected = false, onSelectedChange, onClick, className, type = 'button', ...rest }: FilterChipProps) {
  return (
    <button type={type} className={cx('av-tag av-tag--filter', className)} aria-pressed={selected}
      onClick={e => { onClick?.(e); if (!e.defaultPrevented) onSelectedChange?.(!selected); }} {...rest} />
  );
}

export interface RemovableChipProps extends HTMLAttributes<HTMLSpanElement> {
  onRemove: () => void;
  /** Accessible name of the remove button. @default 'Remove' */
  removeLabel?: string;
}

/** Applied filter with a remove button, e.g. "env: staging ×". */
export function RemovableChip({ onRemove, removeLabel, className, children, ...rest }: RemovableChipProps) {
  return (
    <span className={cx('av-tag av-tag--filter', className)} {...rest}>
      {children}
      <button type="button" className="av-tag__remove" aria-label={removeLabel ?? `Remove ${typeof children === 'string' ? children : ''}`.trim()} onClick={onRemove}>
        <Icon name="x" size={10} strokeWidth={3} />
      </button>
    </span>
  );
}

export interface StatusDotProps extends HTMLAttributes<HTMLSpanElement> {
  /** Dot color, any CSS color or token var. */
  color: string;
  /** Adds the halo ring used for live states (Healthy, Scanning). */
  ring?: boolean;
  /** Text color. @default ring ? text-secondary : text-meta */
  textColor?: string;
}

/** Colored dot with a label: "293 open · scanned 2h ago", "Healthy". */
export function StatusDot({ color, ring, textColor, className, children, style, ...rest }: StatusDotProps) {
  return (
    <span className={cx('av-status', ring && 'av-status--ring', className)} style={{ color, ...style }} {...rest}>
      <span className="av-status__dot" style={{ background: 'currentColor' }} aria-hidden="true" />
      <span style={{ color: textColor ?? (ring ? 'var(--av-text-secondary)' : 'var(--av-text-meta)') }}>{children}</span>
    </span>
  );
}
