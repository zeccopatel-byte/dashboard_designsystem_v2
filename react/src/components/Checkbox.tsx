import type * as React from 'react';
import { forwardRef, useEffect, useImperativeHandle, useRef, type InputHTMLAttributes, type ReactNode } from 'react';
import { cx } from '../utils/cx';
import { FieldError } from './Field';
import { useFieldId } from '../utils/useId';

export interface CheckboxProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type' | 'size' | 'onChange'> {
  label?: ReactNode;
  /** Second line under the label. */
  helper?: ReactNode;
  /** Mixed state ("Select all (3 of 12)"). */
  indeterminate?: boolean;
  /** Error message under the box; marks it invalid. */
  error?: ReactNode;
  /** Small box for table rows. */
  size?: 'sm' | 'md';
  onChange?: (checked: boolean, event: React.ChangeEvent<HTMLInputElement>) => void;
}

/** Checkbox with label, helper, indeterminate and invalid states. */
export const Checkbox = forwardRef<HTMLInputElement, CheckboxProps>(function Checkbox(
  { label, helper, indeterminate = false, error, size = 'md', onChange, className, id, ...rest }, ref) {
  const inner = useRef<HTMLInputElement>(null);
  useImperativeHandle(ref, () => inner.current as HTMLInputElement);
  useEffect(() => { if (inner.current) inner.current.indeterminate = indeterminate; }, [indeterminate]);
  const cid = useFieldId(id, 'av-checkbox');
  const box = (
    <label className={cx('av-checkbox', size === 'sm' && 'av-checkbox--sm', error && 'av-checkbox--invalid', className)} style={helper ? { alignItems: 'flex-start' } : undefined}>
      <input
        ref={inner}
        id={cid}
        type="checkbox"
        aria-checked={indeterminate ? 'mixed' : undefined}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? `${cid}-error` : undefined}
        style={helper ? { marginTop: 2 } : undefined}
        onChange={e => onChange?.(e.target.checked, e)}
        {...rest}
      />
      {helper ? <span className="av-checkbox__text">{label}<span className="av-checkbox__helper">{helper}</span></span> : label}
    </label>
  );
  if (!error) return box;
  return <div className="av-stack" style={{ gap: 4 }}>{box}<FieldError id={`${cid}-error`}>{error}</FieldError></div>;
});

export interface FieldsetProps extends React.FieldsetHTMLAttributes<HTMLFieldSetElement> {
  legend: ReactNode;
}

/** Group of checkboxes or radios with a legend (`.av-fieldset`). */
export function Fieldset({ legend, className, children, ...rest }: FieldsetProps) {
  return <fieldset className={cx('av-fieldset', className)} {...rest}><legend>{legend}</legend>{children}</fieldset>;
}
