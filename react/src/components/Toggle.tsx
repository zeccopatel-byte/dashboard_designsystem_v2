import type * as React from 'react';
import { forwardRef, type InputHTMLAttributes, type ReactNode } from 'react';
import { cx } from '../utils/cx';

export interface ToggleProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type' | 'size' | 'onChange'> {
  /** Visible label. */
  label?: ReactNode;
  /** Description under the label (settings row). */
  description?: ReactNode;
  /** Settings row: label left, switch right. */
  row?: boolean;
  size?: 'sm' | 'md';
  /** Show ON / OFF next to a small switch. */
  showState?: boolean;
  onChange?: (checked: boolean, event: React.ChangeEvent<HTMLInputElement>) => void;
}

/** On / off switch (`role="switch"`). */
export const Toggle = forwardRef<HTMLInputElement, ToggleProps>(function Toggle(
  { label, description, row, size = 'md', showState, onChange, className, checked, defaultChecked, ...rest }, ref) {
  const input = <input ref={ref} type="checkbox" role="switch" checked={checked} defaultChecked={defaultChecked} onChange={e => onChange?.(e.target.checked, e)} {...rest} />;
  if (row) {
    return (
      <label className={cx('av-toggle av-toggle--row', className)}>
        <span className="av-setting__k">
          <span className="av-setting__t" style={{ color: 'var(--av-text-primary)' }}>{label}</span>
          {description ? <span className="av-setting__d">{description}</span> : null}
        </span>
        {input}
      </label>
    );
  }
  const on = checked ?? defaultChecked;
  return (
    <label className={cx('av-toggle', size === 'sm' && 'av-toggle--sm', className)}>
      {input}
      {showState ? <span className="av-toggle__state" aria-hidden="true">{on ? 'ON' : 'OFF'}</span> : null}
      {label}
    </label>
  );
});
