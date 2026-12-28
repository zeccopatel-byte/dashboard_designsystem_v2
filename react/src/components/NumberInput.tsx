import { type ReactNode } from 'react';
import { cx } from '../utils/cx';
import { useControllable } from '../utils/useControllable';
import { useFieldId } from '../utils/useId';
import { Icon } from '../icons/Icon';
import { Field, describedBy, type FieldMessageProps } from './Field';

export interface NumberInputProps extends Omit<FieldMessageProps, 'counter'> {
  value?: number;
  defaultValue?: number;
  onChange?: (value: number) => void;
  min?: number;
  max?: number;
  step?: number;
  /** Mono unit after the value, e.g. "DAYS". */
  unit?: ReactNode;
  size?: 'sm' | 'md';
  disabled?: boolean;
  id?: string;
  /** Accessible name when there is no label. */
  ariaLabel?: string;
  className?: string;
}

/** Number field with − / + steppers. Arrow keys step too (native). */
export function NumberInput({ label, optional, helper, error, value, defaultValue = 0, onChange, min, max, step = 1, unit, size = 'md', disabled, id, ariaLabel, className }: NumberInputProps) {
  const cid = useFieldId(id, 'av-number');
  const [v, setV] = useControllable(value, defaultValue, onChange);
  const clamp = (n: number) => Math.min(max ?? Infinity, Math.max(min ?? -Infinity, n));
  const msgs = { label, optional, helper, error };
  const control = (
    <div className={cx('av-number', size === 'sm' && 'av-number--sm', error && 'av-number--invalid', className)}>
      <input id={cid} type="number" value={Number.isFinite(v) ? v : ''} min={min} max={max} step={step} disabled={disabled}
        aria-label={label ? undefined : ariaLabel ?? 'Value'} aria-invalid={error ? true : undefined} aria-describedby={describedBy(cid, msgs)}
        onChange={e => setV(e.target.value === '' ? NaN : Number(e.target.value))} onBlur={() => Number.isFinite(v) && setV(clamp(v))} />
      {unit ? <span className="av-number__unit">{unit}</span> : null}
      <button type="button" aria-label="Decrease" disabled={disabled || (min !== undefined && v <= min)} onClick={() => setV(clamp((Number.isFinite(v) ? v : 0) - step))}><Icon name="minus" size={14} strokeWidth={2} /></button>
      <button type="button" aria-label="Increase" disabled={disabled || (max !== undefined && v >= max)} onClick={() => setV(clamp((Number.isFinite(v) ? v : 0) + step))}><Icon name="plus" size={14} strokeWidth={2} /></button>
    </div>
  );
  if (!label && !helper && !error) return control;
  return <Field controlId={cid} {...msgs}>{control}</Field>;
}
