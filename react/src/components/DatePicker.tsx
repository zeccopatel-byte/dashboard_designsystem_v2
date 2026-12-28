import { useCallback, useMemo, useRef, useState, type KeyboardEvent, type ReactNode } from 'react';
import { cx } from '../utils/cx';
import { useControllable } from '../utils/useControllable';
import { useDismiss } from '../utils/useDismiss';
import { useFieldId } from '../utils/useId';
import { Icon } from '../icons/Icon';
import { Field, type FieldMessageProps } from './Field';

const DOW = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'];
const same = (a?: Date | null, b?: Date | null) => !!a && !!b && a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate();
const addDays = (d: Date, n: number) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n);

export interface CalendarProps {
  value?: Date | null;
  onChange: (date: Date) => void;
  /** Highlight a range (from value to rangeEnd). */
  rangeEnd?: Date | null;
  min?: Date;
  max?: Date;
  /** Month shown first. Defaults to the value or today. */
  initialMonth?: Date;
}

/** Month grid (`.av-calendar`). Arrow keys move by day / week, PageUp / PageDown by month. */
export function Calendar({ value, onChange, rangeEnd, min, max, initialMonth }: CalendarProps) {
  const [month, setMonth] = useState(() => { const d = initialMonth ?? value ?? new Date(); return new Date(d.getFullYear(), d.getMonth(), 1); });
  const [focus, setFocus] = useState<Date>(() => value ?? new Date());
  const grid = useRef<HTMLDivElement>(null);
  const today = new Date();
  const days = useMemo(() => {
    const start = addDays(month, -month.getDay());
    return Array.from({ length: 42 }, (_, i) => addDays(start, i));
  }, [month]);
  const off = (d: Date) => (min && d < min) || (max && d > max);
  const move = (d: Date) => {
    setFocus(d);
    if (d.getMonth() !== month.getMonth() || d.getFullYear() !== month.getFullYear()) setMonth(new Date(d.getFullYear(), d.getMonth(), 1));
    requestAnimationFrame(() => grid.current?.querySelector<HTMLButtonElement>('[tabindex="0"]')?.focus());
  };
  const onKey = (e: KeyboardEvent) => {
    const map: Record<string, number> = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -7, ArrowDown: 7 };
    if (e.key in map) { e.preventDefault(); move(addDays(focus, map[e.key]!)); }
    else if (e.key === 'PageUp' || e.key === 'PageDown') { e.preventDefault(); move(new Date(focus.getFullYear(), focus.getMonth() + (e.key === 'PageUp' ? -1 : 1), focus.getDate())); }
  };
  const lo = value && rangeEnd ? (value < rangeEnd ? value : rangeEnd) : null;
  const hi = value && rangeEnd ? (value < rangeEnd ? rangeEnd : value) : null;
  return (
    <div className="av-calendar" role="dialog" aria-label="Choose date">
      <div className="av-calendar__head">
        <button type="button" className="av-icon-btn av-icon-btn--ghost" aria-label="Previous month" onClick={() => setMonth(new Date(month.getFullYear(), month.getMonth() - 1, 1))}><Icon name="chevLeft" size={16} /></button>
        <span aria-live="polite">{month.toLocaleDateString(undefined, { month: 'long', year: 'numeric' })}</span>
        <button type="button" className="av-icon-btn av-icon-btn--ghost" aria-label="Next month" onClick={() => setMonth(new Date(month.getFullYear(), month.getMonth() + 1, 1))}><Icon name="chevRight" size={16} /></button>
      </div>
      <div className="av-calendar__grid" ref={grid} role="grid" onKeyDown={onKey}>
        {DOW.map(d => <span key={d} className="av-calendar__dow" role="columnheader">{d}</span>)}
        {days.map(d => {
          const muted = d.getMonth() !== month.getMonth();
          if (muted) return <span key={d.toISOString()} className="av-calendar__day av-calendar__day--muted" aria-hidden="true">{d.getDate()}</span>;
          const sel = same(d, value) || same(d, rangeEnd);
          const inRange = lo && hi && d > lo && d < hi;
          return (
            <button key={d.toISOString()} type="button" role="gridcell" tabIndex={same(d, focus) ? 0 : -1} disabled={off(d) || undefined}
              className={cx('av-calendar__day', sel && 'av-calendar__day--selected', inRange && 'av-calendar__day--range', same(d, today) && 'av-calendar__day--today')}
              aria-pressed={sel} aria-label={d.toLocaleDateString(undefined, { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' })}
              onClick={() => { setFocus(d); onChange(d); }}>
              {d.getDate()}
            </button>
          );
        })}
      </div>
    </div>
  );
}

export interface DatePickerProps extends Omit<FieldMessageProps, 'counter'> {
  value?: Date | null;
  defaultValue?: Date | null;
  onChange?: (date: Date | null) => void;
  min?: Date;
  max?: Date;
  disabled?: boolean;
  /** Format for the field. @default toLocaleDateString */
  format?: (d: Date) => string;
  placeholder?: string;
  id?: string;
}

/** Date field with a calendar popover. The field is read-only text; pick with the calendar or keyboard. */
export function DatePicker({ label, optional, helper, error, value, defaultValue = null, onChange, min, max, disabled, format = d => d.toLocaleDateString(), placeholder = 'mm/dd/yyyy', id }: DatePickerProps) {
  const cid = useFieldId(id, 'av-date');
  const [v, setV] = useControllable<Date | null>(value, defaultValue, onChange);
  const [open, setOpen] = useState(false);
  const wrap = useRef<HTMLDivElement>(null);
  const close = useCallback(() => setOpen(false), []);
  useDismiss(open, [wrap], close);
  const control = (
    <div ref={wrap} style={{ position: 'relative' }}>
      <span className="av-date">
        <input id={cid} className="av-input" readOnly value={v ? format(v) : ''} placeholder={placeholder} disabled={disabled}
          aria-invalid={error ? true : undefined} aria-haspopup="dialog" aria-expanded={open}
          onClick={() => !disabled && setOpen(true)} onKeyDown={e => { if (e.key === 'Enter' || e.key === 'ArrowDown') { e.preventDefault(); setOpen(true); } }} />
        <span className="av-date__icon" aria-hidden="true"><Icon name="calendar" size={16} /></span>
      </span>
      {open ? (
        <div style={{ position: 'absolute', top: 'calc(100% + 6px)', left: 0, zIndex: 'var(--av-z-dropdown)' as unknown as number }}>
          <Calendar value={v} min={min} max={max} onChange={d => { setV(d); setOpen(false); }} />
        </div>
      ) : null}
    </div>
  );
  if (!label && !helper && !error) return control;
  return <Field as="div" controlId={cid} label={label} optional={optional} helper={helper} error={error}>{control}</Field>;
}

export interface DatePresetsProps<V extends string = string> {
  options: ReadonlyArray<{ value: V; label: ReactNode }>;
  value: V;
  onChange: (v: V) => void;
  label?: string;
}

/** Quick ranges as filter chips ("Last 7 days"). */
export function DatePresets<V extends string = string>({ options, value, onChange, label = 'Date range' }: DatePresetsProps<V>) {
  return (
    <div className="av-presets" role="group" aria-label={label}>
      {options.map(o => <button key={o.value} type="button" className="av-tag av-tag--filter" aria-pressed={o.value === value} onClick={() => onChange(o.value)}>{o.label}</button>)}
    </div>
  );
}
