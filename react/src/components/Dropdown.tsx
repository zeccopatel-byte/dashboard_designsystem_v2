import type * as React from 'react';
import { useCallback, useEffect, useId, useRef, useState, type ReactNode } from 'react';
import { cx } from '../utils/cx';
import { useControllable } from '../utils/useControllable';
import { useDismiss } from '../utils/useDismiss';
import { Icon } from '../icons/Icon';
import { FieldError } from './Field';
import { Menu, MenuItem, focusFirstItem, type Placement } from './Menu';

export interface DropdownOption<V extends string = string> {
  value: V;
  label: ReactNode;
  /** Rich rows: sub line (account id), provider logo and posture score. */
  sub?: ReactNode;
  logo?: string;
  score?: number;
  disabled?: boolean;
}

export interface DropdownProps<V extends string = string> {
  options: ReadonlyArray<DropdownOption<V>>;
  value?: V;
  defaultValue?: V;
  onChange?: (value: V) => void;
  label?: ReactNode;
  /** Accessible name when there is no visible label. */
  ariaLabel?: string;
  placeholder?: ReactNode;
  /** Borderless filter trigger, e.g. "Severity: All". */
  inline?: boolean;
  /** Text before the value in inline mode ("Severity:"). */
  prefix?: ReactNode;
  /** Image or icon before the value in the trigger. */
  leading?: ReactNode;
  disabled?: boolean;
  error?: ReactNode;
  placement?: Placement;
  menuWidth?: string;
  className?: string;
  style?: React.CSSProperties;
}

/** Custom single-select (listbox) for rich options. Use Select for plain lists. */
export function Dropdown<V extends string = string>({ options, value, defaultValue, onChange, label, ariaLabel, placeholder = 'Choose…', inline, prefix, leading, disabled, error, placement = 'bottom-start', menuWidth, className, style }: DropdownProps<V>) {
  const [current, setCurrent] = useControllable<V | undefined>(value, defaultValue, v => v !== undefined && onChange?.(v));
  const [open, setOpen] = useState(false);
  const wrap = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const list = useRef<HTMLDivElement>(null);
  const id = useId().replace(/:/g, '');
  const close = useCallback(() => { setOpen(false); trigger.current?.focus(); }, []);
  useDismiss(open, [wrap], close);
  useEffect(() => { if (open) focusFirstItem(list.current); }, [open]);
  const sel = options.find(o => o.value === current);
  const rich = options.some(o => o.logo || o.sub);
  return (
    <div className={cx('av-dropdown', inline && 'av-dropdown--inline', className)} ref={wrap} style={style}>
      {label ? <span className="av-dropdown__label" id={`${id}-label`}>{label}</span> : null}
      <button
        ref={trigger}
        type="button"
        className="av-dropdown__trigger"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={open ? `${id}-list` : undefined}
        aria-labelledby={label ? `${id}-label ${id}-value` : undefined}
        aria-label={!label ? ariaLabel : undefined}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? `${id}-error` : undefined}
        disabled={disabled}
        onClick={() => setOpen(o => !o)}
        onKeyDown={e => { if ((e.key === 'ArrowDown' || e.key === 'ArrowUp') && !open) { e.preventDefault(); setOpen(true); } }}
      >
        {leading ?? (sel?.logo ? <img src={sel.logo} alt="" style={{ width: 20, height: 14, objectFit: 'contain' }} /> : null)}
        {inline ? <span id={`${id}-value`}>{prefix}{prefix ? ' ' : null}{sel?.label ?? placeholder}</span> : (
          <span className="av-dropdown__value" id={`${id}-value`} style={sel ? undefined : { color: 'var(--av-text-placeholder)' }}>{sel?.label ?? placeholder}</span>
        )}
        <Icon name="chevDown" size={inline ? 14 : 16} strokeWidth={2} className="av-dropdown__chev" />
      </button>
      {open ? (
        <Menu ref={list} role="listbox" id={`${id}-list`} placement={placement} width={menuWidth ?? (rich ? 'max(100%, 300px)' : 'max(100%, 220px)')} style={label ? { top: 'calc(100% + 6px)' } : undefined}
          aria-labelledby={label ? `${id}-label` : undefined} aria-label={!label ? ariaLabel : undefined}>
          {options.map(o => (
            <MenuItem key={o.value} role="option" selected={o.value === current} disabled={o.disabled} logo={o.logo} sub={o.sub} score={o.score}
              onClick={() => { setCurrent(o.value); close(); }}>
              {o.label}
            </MenuItem>
          ))}
        </Menu>
      ) : null}
      {error ? <FieldError id={`${id}-error`}>{error}</FieldError> : null}
    </div>
  );
}
