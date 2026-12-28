import { type CSSProperties, type ReactNode } from 'react';
import { useControllable } from '../utils/useControllable';
import { useFieldId } from '../utils/useId';

export interface SliderProps {
  label: ReactNode;
  value?: number;
  defaultValue?: number;
  onChange?: (value: number) => void;
  min?: number;
  max?: number;
  step?: number;
  /** Text shown at the top right instead of the number (e.g. "HIGH"). */
  formatValue?: (value: number) => ReactNode;
  /** Labels under the track, evenly spaced. */
  scale?: ReadonlyArray<ReactNode>;
  /** Show a number box beside the track. */
  withInput?: boolean;
  disabled?: boolean;
  id?: string;
}

/** Range slider with a filled track (`--av-pct`). */
export function Slider({ label, value, defaultValue = 0, onChange, min = 0, max = 100, step = 1, formatValue, scale, withInput, disabled, id }: SliderProps) {
  const cid = useFieldId(id, 'av-slider');
  const [v, setV] = useControllable(value, defaultValue, onChange);
  const pct = ((v - min) / (max - min || 1)) * 100;
  const shown = formatValue ? formatValue(v) : v;
  const range = (
    <input id={cid} type="range" min={min} max={max} step={step} value={v} disabled={disabled}
      aria-valuetext={typeof shown === 'string' ? shown : undefined}
      style={{ '--av-pct': `${pct}%` } as CSSProperties} onChange={e => setV(Number(e.target.value))} />
  );
  return (
    <div className="av-slider">
      {withInput ? <label className="av-field__label" htmlFor={cid}>{label}</label> : (
        <div className="av-slider__head"><label htmlFor={cid}>{label}</label><span className="av-slider__value" aria-hidden="true">{shown}</span></div>
      )}
      {withInput ? (
        <div className="av-slider__row">
          {range}
          <div className="av-number av-number--sm" style={{ width: 96 }}>
            <input type="number" value={v} min={min} max={max} step={step} disabled={disabled} aria-label={typeof label === 'string' ? label : 'Value'} onChange={e => setV(Math.min(max, Math.max(min, Number(e.target.value))))} />
          </div>
        </div>
      ) : range}
      {scale ? <div className="av-slider__scale" aria-hidden="true">{scale.map((s, i) => <span key={i}>{s}</span>)}</div> : null}
    </div>
  );
}
