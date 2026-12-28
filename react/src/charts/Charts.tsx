import { useId, useMemo, type CSSProperties, type ReactNode } from 'react';
import { cx } from '../utils/cx';

/* ── Segmented donut (`.av-sdn`) ─────────────────────────────────────────── */

export interface DonutSegment { label: string; value: number; color: string }

export interface SegmentedDonutProps {
  segments: ReadonlyArray<DonutSegment>;
  /** Big number in the middle. Defaults to the total. */
  centerValue?: ReactNode;
  centerLabel?: ReactNode;
  /** Brand gradient on the center number (score). */
  brandNumber?: boolean;
  /** Width, e.g. 'clamp(140px,40vw,200px)'. */
  size?: CSSProperties['width'];
  /** Number font size. @default 30 */
  numberSize?: number;
  /** Dim every segment except this index. */
  highlight?: number;
  /** Accessible summary. Defaults to "label value" pairs. */
  label?: string;
}

/** Conic-gradient donut with gaps, used by the ring summary cards. */
export function SegmentedDonut({ segments, centerValue, centerLabel, brandNumber, size = 'clamp(140px,40vw,200px)', numberSize = 30, highlight, label }: SegmentedDonutProps) {
  const total = segments.reduce((a, s) => a + s.value, 0);
  const gap = 0.35; // percent between segments
  let acc = 0;
  const arcs = segments.map((s, i) => {
    const from = total ? (acc / total) * 100 : 0;
    acc += s.value;
    const to = total ? (acc / total) * 100 : 0;
    const a = from + gap / 2, b = Math.max(a, to - gap / 2);
    return { i, s, bg: `conic-gradient(transparent 0 ${a.toFixed(2)}%,${s.color} ${a.toFixed(2)}% ${b.toFixed(2)}%,transparent ${b.toFixed(2)}% 100%)` };
  });
  const aria = label ?? segments.map(s => `${s.label} ${s.value}`).join(', ');
  return (
    <div className="av-sdn" style={{ width: size }} role="img" aria-label={aria}>
      <div className="av-sdn__track" />
      {arcs.map(({ i, bg, s }) => (
        <div key={i} className="av-sdn__seg" data-i={highlight === i ? i : undefined}
          style={{ background: bg, opacity: highlight !== undefined && highlight !== i ? 0.25 : undefined, transform: highlight === i ? 'scale(1.03)' : undefined }} aria-hidden="true" title={s.label} />
      ))}
      <div className="av-sdn__c">
        <span className={cx('av-sdn__num', brandNumber && 'av-sdn__num--brand')} style={{ fontSize: numberSize }}>{centerValue ?? total.toLocaleString()}</span>
        {centerLabel ? <span className="av-sdn__lbl">{centerLabel}</span> : null}
      </div>
    </div>
  );
}

/** Score donut: Ion → Signal sweep up to the score. */
export function ScoreDonut({ score, max = 100, size = 'clamp(120px,36vw,200px)', numberSize = 44 }: { score: number; max?: number; size?: CSSProperties['width']; numberSize?: number }) {
  const pct = Math.max(0, Math.min(100, (score / max) * 100));
  return (
    <div className="av-sdn" style={{ width: size }} role="img" aria-label={`Score ${score} of ${max}`}>
      <div className="av-sdn__track" />
      <div className="av-sdn__seg" style={{ background: `conic-gradient(from 0deg,#1FDDFF 0%,#FF4B1F ${pct}%,transparent ${pct}% 100%)` }} aria-hidden="true" />
      <div className="av-sdn__c"><span className="av-sdn__num av-sdn__num--brand" style={{ fontSize: numberSize }}>{score}</span>{numberSize >= 28 ? <span className="av-sdn__lbl">/ {max}</span> : null}</div>
    </div>
  );
}

export interface ChartLegendProps {
  items: ReadonlyArray<{ label: ReactNode; value: ReactNode; color: string; share?: ReactNode }>;
  /** Highlight a row when hovered (pair with SegmentedDonut highlight). */
  onHover?: (index: number | undefined) => void;
}

/** v2 donut legend rows: swatch, label, value, share. */
export function ChartLegend({ items, onHover }: ChartLegendProps) {
  return (
    <div className="av-v2-leg" onMouseLeave={() => onHover?.(undefined)}>
      {items.map((it, i) => (
        <div key={i} className="av-v2-leg__r" onMouseEnter={() => onHover?.(i)}>
          <i style={{ background: it.color }} aria-hidden="true" />{it.label}<b>{it.value}</b>{it.share !== undefined ? <small>{it.share}</small> : null}
        </div>
      ))}
    </div>
  );
}

/* ── Sparkline, stacked bar, bars ────────────────────────────────────────── */

export interface SparklineProps { values: ReadonlyArray<number>; color?: string; width?: number; height?: number; label?: string }

/** 72×24 line sparkline. */
export function Sparkline({ values, color = 'var(--av-support-low)', width = 72, height = 24, label }: SparklineProps) {
  const d = useMemo(() => {
    if (values.length < 2) return '';
    const lo = Math.min(...values), hi = Math.max(...values), span = hi - lo || 1, pad = 2;
    return values.map((v, i) => `${i ? 'L' : 'M'}${(pad + (i * (width - pad * 2)) / (values.length - 1)).toFixed(1)} ${(pad + 1 + (1 - (v - lo) / span) * (height - (pad + 1) * 2)).toFixed(1)}`).join(' ');
  }, [values, width, height]);
  return (
    <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`} fill="none" role={label ? 'img' : undefined} aria-label={label} aria-hidden={label ? undefined : true}>
      <path d={d} stroke={color} strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export interface StackItem { label: ReactNode; value: number; color: string }

/** Horizontal stacked bar with a legend ("Open by severity"). */
export function StackBar({ items, legend = true, label }: { items: ReadonlyArray<StackItem>; legend?: boolean; label?: string }) {
  return (
    <>
      <div className="av-stackbar" role="img" aria-label={label ?? items.map(i => `${typeof i.label === 'string' ? i.label : ''} ${i.value}`).join(', ')}>
        {items.map((it, i) => <span key={i} style={{ flex: it.value, background: it.color }} />)}
      </div>
      {legend ? (
        <div className="av-legend">
          {items.map((it, i) => (
            <div key={i} className="av-legend__row"><span className="av-legend__sw" style={{ background: it.color }} /><span className="av-legend__n">{it.label}</span><span className="av-legend__v">{it.value}</span></div>
          ))}
        </div>
      ) : null}
    </>
  );
}

/** Vertical bars as a share of the max ("Findings by week"). */
export function TrendBars({ values, label }: { values: ReadonlyArray<number>; label: string }) {
  const max = Math.max(...values, 1);
  return (
    <div className="av-bars" role="img" aria-label={label}>
      {values.map((v, i) => <span key={i} className="av-bars__bar" style={{ height: `${(v / max) * 100}%` }} />)}
    </div>
  );
}

/** Chart card wrapper (`.av-chart-card`) with title and a right-side meta. */
export function ChartCard({ title, meta, children, className, style }: { title: ReactNode; meta?: ReactNode; children: ReactNode; className?: string; style?: CSSProperties }) {
  return (
    <div className={cx('av-chart-card', className)} style={style}>
      <div className="av-chart-card__head">{title}{meta}</div>
      {children}
    </div>
  );
}

/* ── Severity stack (tables) ─────────────────────────────────────────────── */

export const SEVERITY_COLORS = {
  critical: 'var(--av-support-critical)',
  high: 'var(--av-support-high)',
  medium: 'var(--av-support-medium)',
  low: 'var(--av-support-low)',
} as const;

export type SeverityCounts = Partial<Record<keyof typeof SEVERITY_COLORS, number>>;

/** Thin severity bar with mono counts, used in scan and identity rows (`.av-sevstack`). */
export function SeverityStack({ counts }: { counts: SeverityCounts }) {
  const keys = (Object.keys(SEVERITY_COLORS) as Array<keyof typeof SEVERITY_COLORS>).filter(k => (counts[k] ?? 0) > 0);
  return (
    <span className="av-sevstack">
      <span className="av-sevstack__bar" aria-hidden="true">{keys.map(k => <span key={k} style={{ flex: counts[k], background: SEVERITY_COLORS[k] }} />)}</span>
      <span className="av-sevstack__cnts">{keys.map(k => <span key={k} style={{ color: SEVERITY_COLORS[k] }} aria-label={`${counts[k]} ${k}`}>{counts[k]}</span>)}</span>
    </span>
  );
}

/* ── Trend with forecast (`.av-trend`) ───────────────────────────────────── */

export interface TrendChartProps {
  /** Observed points, oldest first. */
  values: ReadonlyArray<number>;
  /** Projected points continuing from the last observed one. */
  forecast?: ReadonlyArray<number>;
  /** Axis labels under the chart, e.g. ['30d ago','Today','+14d']. */
  axis?: ReadonlyArray<ReactNode>;
  /** Label of the forecast end, e.g. "338 projected". */
  endLabel?: ReactNode;
  height?: number;
  label: string;
}

/** Smooth area trend with Signal → Ion line, "now" marker and dashed forecast. */
export function TrendChart({ values, forecast = [], axis, endLabel, height = 190, label }: TrendChartProps) {
  const id = useId().replace(/:/g, '');
  const W = 400, H = 190;
  const all = [...values, ...forecast];
  const max = Math.max(...all, 1) * 1.08, min = 0;
  const n = all.length;
  const pt = (v: number, i: number) => [(i / Math.max(1, n - 1)) * W, H - ((v - min) / (max - min)) * H] as const;
  const pts = all.map(pt);
  const curve = (from: number, to: number) => pts.slice(from, to + 1).map(([x, y], i, a) => {
    if (i === 0) return `M${x.toFixed(1)} ${y.toFixed(1)}`;
    const [px, py] = a[i - 1]!; const mx = (px + x) / 2;
    return `C${mx.toFixed(1)} ${py.toFixed(1)} ${mx.toFixed(1)} ${y.toFixed(1)} ${x.toFixed(1)} ${y.toFixed(1)}`;
  }).join(' ');
  const nowI = values.length - 1;
  const [nx, ny] = pts[nowI] ?? [0, H];
  const ey = (pts[n - 1] ?? [0, H])[1];
  const line = curve(0, nowI);
  return (
    <div className="av-stack" style={{ gap: 10 }}>
      <div className="av-trend" style={{ height }} role="img" aria-label={label}>
        <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" aria-hidden="true">
          <defs>
            <linearGradient id={`${id}l`} x1="0" x2="1"><stop offset="0" stopColor="#FF4B1F" /><stop offset="1" stopColor="#1FDDFF" /></linearGradient>
            <linearGradient id={`${id}a`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1FDDFF" stopOpacity=".22" /><stop offset="1" stopColor="#1FDDFF" stopOpacity="0" /></linearGradient>
          </defs>
          {[10, 70, 130, 190].map(y => <line key={y} className="av-trend__grid" x1={0} y1={y} x2={W} y2={y} vectorEffect="non-scaling-stroke" />)}
          <path d={`${line} L${nx.toFixed(1)} ${H} L0 ${H} Z`} fill={`url(#${id}a)`} />
          {forecast.length ? <line x1={nx} y1={0} x2={nx} y2={H} stroke="var(--av-border-strong-02)" strokeDasharray="3 4" vectorEffect="non-scaling-stroke" /> : null}
          <path d={line} fill="none" stroke={`url(#${id}l)`} strokeWidth={2.5} strokeLinecap="round" vectorEffect="non-scaling-stroke" />
          {forecast.length ? <path d={curve(nowI, n - 1)} fill="none" stroke="#1FDDFF" strokeWidth={2.5} strokeLinecap="round" strokeDasharray="5 6" vectorEffect="non-scaling-stroke" /> : null}
        </svg>
        <span className="av-trend__now" style={{ left: `${(nx / W) * 100}%`, top: `${(ny / H) * 100}%` }} />
        {forecast.length ? <span className="av-trend__end" style={{ left: '100%', top: `${(ey / H) * 100}%` }} /> : null}
        {forecast.length && endLabel ? <span className="av-trend__tip av-trend__tip--d" style={{ top: `${(ey / H) * 100}%` }}>{endLabel}</span> : null}
        {forecast.length ? <span className="av-trend__fc" style={{ left: `calc(${((nx / W) * 100).toFixed(1)}% + 8px)` }}>Forecast</span> : null}
      </div>
      {axis ? <div className="av-trend-axis">{axis.map((a, i) => <span key={i}>{a}</span>)}</div> : null}
    </div>
  );
}

/** Severity rows with dot, count and share (`.av-sev-rows`). Rows are buttons for filtering. */
export function SeverityRows({ rows, onSelect }: { rows: ReadonlyArray<{ key: string; label: ReactNode; count: number; color: string }>; onSelect?: (key: string) => void }) {
  const total = rows.reduce((a, r) => a + r.count, 0) || 1;
  return (
    <div className="av-sev-rows">
      {rows.map(r => (
        <button key={r.key} type="button" className="av-sev-rows__row" onClick={() => onSelect?.(r.key)}>
          <span className="av-sev-rows__dot" style={{ background: r.color }} aria-hidden="true" />
          <span className="av-sev-rows__l">{r.label}</span>
          <span className="av-sev-rows__n">{r.count}</span>
          <span className="av-sev-rows__p">{((r.count / total) * 100).toFixed(1)}%</span>
        </button>
      ))}
    </div>
  );
}
