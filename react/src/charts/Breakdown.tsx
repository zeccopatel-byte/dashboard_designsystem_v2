import { useRef, useState, type KeyboardEvent, type ReactNode } from 'react';
import { cx } from '../utils/cx';
import { rovingIndex } from '../utils/roving';
import { useControllable } from '../utils/useControllable';
import { Card, CardHeader } from '../cards/Card';
import type { Icon3dName } from '../assets';
import { SegmentedDonut, type DonutSegment } from './Charts';

/** 4,602 → "4.6k", 12,400 → "12.4k", 1,250,000 → "1.3M". */
export function compactNumber(n: number): string {
  if (Math.abs(n) >= 1e6) return `${+(n / 1e6).toFixed(1)}M`;
  if (Math.abs(n) >= 1e3) return `${+(n / 1e3).toFixed(1)}k`;
  return n.toLocaleString();
}

export interface PeriodSwitcherProps<V extends string = string> {
  options: ReadonlyArray<{ value: V; label: ReactNode }>;
  value?: V;
  defaultValue?: V;
  onChange?: (v: V) => void;
  label?: string;
  /** Active period in Signal orange (live Overview cards). @default true */
  signal?: boolean;
}

/** Week / Month / Quarter / Year switch (`.av-period`). Arrow keys move between periods. */
export function PeriodSwitcher<V extends string = string>({ options, value, defaultValue, onChange, label = 'Period', signal = true }: PeriodSwitcherProps<V>) {
  const [cur, setCur] = useControllable<V | undefined>(value, defaultValue ?? options[0]?.value, v => v !== undefined && onChange?.(v));
  const refs = useRef<Array<HTMLButtonElement | null>>([]);
  const onKey = (e: KeyboardEvent, i: number) => {
    const n = rovingIndex(e, i, options.length);
    if (n === null) return;
    e.preventDefault(); refs.current[n]?.focus(); setCur(options[n]!.value);
  };
  return (
    <div className={cx('av-period', signal && 'av-period--signal')} role="group" aria-label={label}>
      {options.map((o, i) => (
        <button key={o.value} ref={el => { refs.current[i] = el; }} type="button" aria-pressed={o.value === cur} onClick={() => setCur(o.value)} onKeyDown={e => onKey(e, i)}>{o.label}</button>
      ))}
    </div>
  );
}

export interface LegendRowsProps {
  items: ReadonlyArray<{ label: ReactNode; value: number; color: string }>;
  /** Decimals in the share column. @default 0 */
  decimals?: number;
  onHover?: (index: number | undefined) => void;
}

/** Dot · label · value · share rows (`.av-legend-rows`). */
export function LegendRows({ items, decimals = 0, onHover }: LegendRowsProps) {
  const total = items.reduce((a, s) => a + s.value, 0) || 1;
  return (
    <div className="av-legend-rows" onMouseLeave={() => onHover?.(undefined)}>
      {items.map((it, i) => (
        <div key={i} className="av-legend-rows__row" onMouseEnter={() => onHover?.(i)}>
          <span className="av-legend-rows__dot" style={{ background: it.color }} aria-hidden="true" />
          <span className="av-legend-rows__label" title={typeof it.label === 'string' ? it.label : undefined}>{it.label}</span>
          <span className="av-legend-rows__n">{it.value.toLocaleString()}</span>
          <span className="av-legend-rows__pct">{((it.value / total) * 100).toFixed(decimals)}%</span>
        </div>
      ))}
    </div>
  );
}

export interface DonutBreakdownCardProps<P extends string = string> {
  title: ReactNode;
  /** Sub line. Defaults to "<total> <unit> discovered". */
  subtitle?: ReactNode;
  icon?: Icon3dName;
  segments: ReadonlyArray<DonutSegment>;
  /** Word under the center number, e.g. "identities". */
  unit: string;
  /** Show the total as 4.6k instead of 4,602. @default true */
  compact?: boolean;
  /** Optional Week / Month / Quarter / Year switch. */
  periods?: ReadonlyArray<{ value: P; label: ReactNode }>;
  period?: P;
  defaultPeriod?: P;
  onPeriodChange?: (p: P) => void;
}

/**
 * Simple donut breakdown card (Identity mix): tile icon, title, period switch, solid segmented donut with the
 * total in the middle, and dot legend rows. Hovering a row highlights its segment.
 */
export function DonutBreakdownCard<P extends string = string>({ title, subtitle, icon = 'access', segments, unit, compact = true, periods, period, defaultPeriod, onPeriodChange }: DonutBreakdownCardProps<P>) {
  const [hi, setHi] = useState<number | undefined>();
  const total = segments.reduce((a, s) => a + s.value, 0);
  return (
    <Card weave="bl">
      <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 16 }}>
        <div style={{ flex: 1, minWidth: 'min(220px,100%)' }}>
          <CardHeader icon={icon} tile title={title} subtitle={subtitle ?? `${total.toLocaleString()} ${unit} discovered`} />
        </div>
        {periods ? <PeriodSwitcher options={periods} value={period} defaultValue={defaultPeriod} onChange={onPeriodChange} /> : null}
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(min(100%,220px),1fr))', gap: 24, alignItems: 'center' }}>
        <SegmentedDonut segments={segments} size="clamp(140px,40vw,240px)" numberSize={44} centerValue={compact ? compactNumber(total) : total.toLocaleString()} centerLabel={unit} highlight={hi}
          label={`${total.toLocaleString()} ${unit}: ${segments.map(s => `${s.label} ${s.value}`).join(', ')}`} />
        <LegendRows items={segments} onHover={setHi} />
      </div>
    </Card>
  );
}
