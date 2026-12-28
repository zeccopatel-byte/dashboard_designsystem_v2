import { useRef, type HTMLAttributes, type KeyboardEvent, type ReactNode } from 'react';
import { cx } from '../utils/cx';
import { useControllable } from '../utils/useControllable';
import { rovingIndex } from '../utils/roving';
import { Icon } from '../icons/Icon';
import type { IconName } from '../icons/paths';

export interface SwitcherOption<V extends string = string> {
  value: V;
  label: ReactNode;
  icon?: IconName;
  /** Accessible name, required when `iconOnly`. */
  ariaLabel?: string;
  disabled?: boolean;
}

export interface ContentSwitcherProps<V extends string = string> extends Omit<HTMLAttributes<HTMLDivElement>, 'onChange' | 'defaultValue'> {
  options: ReadonlyArray<SwitcherOption<V>>;
  value?: V;
  defaultValue?: V;
  onChange?: (value: V) => void;
  /** Default, small or soft (filter states). @default 'default' */
  variant?: 'default' | 'sm' | 'soft';
  /** Show icons only (labels become aria-labels). */
  iconOnly?: boolean;
  /** Accessible name of the group. */
  label?: string;
}

/** Segmented control for switching views (Cards / List, 24h / 7 days). */
export function ContentSwitcher<V extends string = string>({ options, value, defaultValue, onChange, variant = 'default', iconOnly, label, className, ...rest }: ContentSwitcherProps<V>) {
  const [current, setCurrent] = useControllable<V | undefined>(value, defaultValue ?? options[0]?.value, v => v !== undefined && onChange?.(v));
  const refs = useRef<Array<HTMLButtonElement | null>>([]);
  const onKey = (e: KeyboardEvent, i: number) => {
    const n = rovingIndex(e, i, options.length);
    if (n === null) return;
    e.preventDefault();
    refs.current[n]?.focus();
    const o = options[n];
    if (o && !o.disabled) setCurrent(o.value);
  };
  return (
    <div role="group" aria-label={label} className={cx('av-switcher', variant !== 'default' && `av-switcher--${variant}`, iconOnly && 'av-switcher--icon', className)} {...rest}>
      {options.map((o, i) => (
        <button
          key={o.value}
          ref={el => { refs.current[i] = el; }}
          type="button"
          aria-pressed={o.value === current}
          aria-label={iconOnly ? (o.ariaLabel ?? (typeof o.label === 'string' ? o.label : undefined)) : o.ariaLabel}
          disabled={o.disabled}
          onClick={() => setCurrent(o.value)}
          onKeyDown={e => onKey(e, i)}
        >
          {o.icon ? <Icon name={o.icon} size={14} /> : null}
          {iconOnly ? null : o.label}
        </button>
      ))}
    </div>
  );
}
