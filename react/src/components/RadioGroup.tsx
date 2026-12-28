import { type ReactNode } from 'react';
import { cx } from '../utils/cx';
import { useControllable } from '../utils/useControllable';
import { useFieldId } from '../utils/useId';
import { FieldError } from './Field';

export interface RadioOption<V extends string = string> {
  value: V;
  label: ReactNode;
  /** Second line (helper) or card description. */
  description?: ReactNode;
  disabled?: boolean;
}

export interface RadioGroupProps<V extends string = string> {
  options: ReadonlyArray<RadioOption<V>>;
  value?: V;
  defaultValue?: V;
  onChange?: (value: V) => void;
  /** Field name. Generated when omitted. */
  name?: string;
  /** Legend. Renders a fieldset when set. */
  legend?: ReactNode;
  /** Accessible name when there is no legend. */
  label?: string;
  /** list (vertical), row (horizontal) or cards (bordered choice cards). @default 'list' */
  variant?: 'list' | 'row' | 'cards';
  disabled?: boolean;
  error?: ReactNode;
  className?: string;
}

/** Single choice from a short list. Arrow keys move between options (native radio behavior). */
export function RadioGroup<V extends string = string>({ options, value, defaultValue, onChange, name, legend, label, variant = 'list', disabled, error, className }: RadioGroupProps<V>) {
  const autoName = useFieldId(name, 'av-radio');
  const [current, setCurrent] = useControllable<V | undefined>(value, defaultValue, v => v !== undefined && onChange?.(v));
  const errId = `${autoName}-error`;
  const items = options.map(o => {
    const input = (
      <input type="radio" name={autoName} value={o.value} checked={current === o.value} disabled={disabled || o.disabled}
        aria-invalid={error ? true : undefined} style={o.description && variant !== 'cards' ? { marginTop: 2 } : undefined}
        onChange={() => setCurrent(o.value)} />
    );
    if (variant === 'cards') {
      return (
        <label key={o.value} className="av-radio-card">
          <span className="av-radio">{input}</span>
          <span className="av-radio-card__body">
            <span className="av-radio-card__title">{o.label}</span>
            {o.description ? <span className="av-radio-card__desc">{o.description}</span> : null}
          </span>
        </label>
      );
    }
    return (
      <label key={o.value} className={cx('av-radio', error && 'av-radio--invalid')} style={o.description ? { alignItems: 'flex-start' } : undefined}>
        {input}
        {o.description ? <span className="av-checkbox__text">{o.label}<span className="av-checkbox__helper">{o.description}</span></span> : o.label}
      </label>
    );
  });
  const group = variant === 'cards'
    ? <div className="av-stack" style={{ gap: 8 }} role={legend ? undefined : 'radiogroup'} aria-label={legend ? undefined : label} aria-describedby={error ? errId : undefined}>{items}</div>
    : <div className={cx('av-radio-group', variant === 'row' && 'av-radio-group--row')} role={legend ? undefined : 'radiogroup'} aria-label={legend ? undefined : label} aria-describedby={error ? errId : undefined}>{items}</div>;
  const body = <>{group}{error ? <FieldError id={errId}>{error}</FieldError> : null}</>;
  if (legend) return <fieldset className={cx('av-fieldset', className)} aria-describedby={error ? errId : undefined}><legend>{legend}</legend>{body}</fieldset>;
  return error ? <div className={cx('av-stack', className)} style={{ gap: 4 }}>{body}</div> : <div className={className}>{group}</div>;
}
