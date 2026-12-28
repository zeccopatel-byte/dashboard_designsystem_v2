import { useState, type CSSProperties, type ReactNode } from 'react';
import { cx } from '../utils/cx';
import { Icon } from '../icons/Icon';
import { icons3d, type Icon3dName, type MascotName } from '../assets';
import { Card, CardHeader, Mascot, SeverityPill, Weave } from './Card';
import { ChartLegend, ScoreDonut, SegmentedDonut, type DonutSegment } from '../charts/Charts';

/* ── Posture score ─────────────────────────────────────────────────────── */

export interface PostureScoreCardProps {
  score: number;
  /** Rating word. Defaults from the score: Poor < 65 ≤ Fair < 80 ≤ Good. */
  rating?: ReactNode;
  /** Change this week, e.g. +6. */
  delta?: number;
  deltaLabel?: ReactNode;
  /** Hint with the next fix ("Close the 2 public buckets to reach 71."). */
  hint?: ReactNode;
  /** Action link under the hint. */
  action?: ReactNode;
}

export function postureRating(score: number) { return score >= 80 ? 'Good' : score >= 65 ? 'Fair' : 'Poor'; }

/** Posture score card (`.av-score-card`): Ion → Signal donut, rating, weekly delta and next step. */
export function PostureScoreCard({ score, rating, delta, deltaLabel = 'this week', hint, action }: PostureScoreCardProps) {
  return (
    <section className="av-score-card" aria-label={`Posture score ${score} of 100`}>
      <Weave /><Weave position="bl" />
      <ScoreDonut score={score} />
      <div className="av-score-card__body">
        <span className="av-eyebrow">Posture score</span>
        <div className="av-score-card__rating">
          {rating ?? postureRating(score)}
          {delta !== undefined ? <span className={cx('av-tag av-tag--delta', delta < 0 && 'av-tag--delta-up')}><Icon name={delta >= 0 ? 'up' : 'down'} size={12} strokeWidth={2.2} />{Math.abs(delta)} {deltaLabel}</span> : null}
        </div>
        {hint ? <p className="av-score-card__hint">{hint}</p> : null}
        {action}
      </div>
    </section>
  );
}

/* ── Fix card ─────────────────────────────────────────────────────────── */

export interface FixCardProps {
  title: ReactNode;
  meta?: ReactNode;
  severity: 'critical' | 'high' | 'medium' | 'low';
  mascot: MascotName;
  /** Score gain, e.g. 7 → "+7". */
  gain?: number;
  clears?: ReactNode;
  effort?: ReactNode;
  actionLabel?: ReactNode;
  onAction?: () => void;
}

/** "Fix these first" card (`.av-fix-card`). Place several in <FixGrid>. */
export function FixCard({ title, meta, severity, mascot, gain, clears, effort, actionLabel = 'Fix now', onAction }: FixCardProps) {
  return (
    <article className={cx('av-fix-card', `av-fix-card--${severity}`)}>
      <Weave />
      <div className="av-fix-card__top"><Mascot name={mascot} size="lg" /><SeverityPill severity={severity} /></div>
      <div className="av-fix-card__body"><span className="av-fix-card__title">{title}</span>{meta ? <span className="av-fix-card__meta">{meta}</span> : null}</div>
      <div className="av-fix-card__stats">
        {gain !== undefined ? <div className="av-fix-card__stat"><span>Score</span><b className="av-fix-card__gain">+{gain}</b></div> : null}
        {clears ? <div className="av-fix-card__stat"><span>Clears</span><b>{clears}</b></div> : null}
        {effort ? <div className="av-fix-card__stat"><span>Effort</span><b>{effort}</b></div> : null}
      </div>
      <button type="button" className="av-btn av-btn--secondary av-btn--block" style={{ marginTop: 'auto', height: 44 }} onClick={onAction}>
        {actionLabel}<Icon name="arrow" size={14} />
      </button>
    </article>
  );
}

export function FixGrid({ children }: { children: ReactNode }) {
  return <div className="av-fix-grid">{children}</div>;
}

/* ── Stat strip ───────────────────────────────────────────────────────── */

export interface StatItem {
  label: ReactNode;
  value: ReactNode;
  sub?: ReactNode;
  icon?: Icon3dName;
  /** Corner glow tint. */
  tone?: 'ion' | 'signal' | 'success' | 'amber' | 'none';
}

const TONE: Record<NonNullable<StatItem['tone']>, string | undefined> = {
  ion: 'radial-gradient(90% 120% at 100% 0%,rgba(31,221,255,.10),transparent 60%)',
  signal: 'radial-gradient(90% 120% at 100% 0%,rgba(255,75,31,.12),transparent 60%)',
  success: 'radial-gradient(90% 120% at 100% 0%,rgba(61,220,151,.10),transparent 60%)',
  amber: 'radial-gradient(90% 120% at 100% 0%,rgba(255,181,71,.12),transparent 60%)',
  none: undefined,
};

/** Row of KPI stats (`.av-stat-strip`). */
export function StatStrip({ items }: { items: ReadonlyArray<StatItem> }) {
  return (
    <div className="av-stat-strip">
      {items.map((s, i) => (
        <div key={i} className="av-stat" style={{ background: TONE[s.tone ?? 'none'] }}>
          <span className="av-stat__label">{s.icon ? <img src={icons3d[s.icon]} alt="" /> : null}{s.label}</span>
          <span className="av-stat__v" style={{ fontSize: 22, letterSpacing: '-0.025em' }}>{s.value}</span>
          {s.sub ? <span className="av-stat__s">{s.sub}</span> : null}
        </div>
      ))}
    </div>
  );
}

/* ── Ring summary ─────────────────────────────────────────────────────── */

export interface RingSummaryCardProps {
  title: ReactNode;
  subtitle?: ReactNode;
  icon?: Icon3dName;
  segments: ReadonlyArray<DonutSegment>;
  centerLabel?: ReactNode;
  glow?: 'signal' | 'ion' | 'none';
  style?: CSSProperties;
}

/**
 * Donut + legend summary card ("Findings by scanner", "Accounts by provider").
 * Hovering a legend row highlights its segment.
 */
export function RingSummaryCard({ title, subtitle, icon, segments, centerLabel, glow = 'signal', style }: RingSummaryCardProps) {
  const [hi, setHi] = useState<number | undefined>();
  const total = segments.reduce((a, s) => a + s.value, 0) || 1;
  return (
    <Card glow={glow} style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(min(100%,260px),1fr))', gap: 24, alignItems: 'center', ...style }}>
      <div className="av-stack" style={{ gap: 16 }}>
        <div className="av-card__head">
          {icon ? <img className="av-i3" src={icons3d[icon]} alt="" /> : null}
          <span className="av-stack" style={{ gap: 2 }}>
            <h2 style={{ margin: 0, fontSize: 18, fontWeight: 600 }}>{title}</h2>
            {subtitle ? <span style={{ fontSize: 13, color: 'var(--av-text-helper)' }}>{subtitle}</span> : null}
          </span>
        </div>
        <SegmentedDonut segments={segments} centerLabel={centerLabel} highlight={hi} />
      </div>
      <ChartLegend onHover={setHi} items={segments.map(s => ({ label: s.label, value: s.value.toLocaleString(), color: s.color, share: `${Math.round((s.value / total) * 100)}%` }))} />
    </Card>
  );
}

/** Card-anatomy convenience: header + body in one call. */
export function DashboardCard({ title, subtitle, icon, glow, weave, action, children }: { title: ReactNode; subtitle?: ReactNode; icon?: Icon3dName; glow?: 'none' | 'ion' | 'signal' | 'hero'; weave?: 'none' | 'tr' | 'bl' | 'both'; action?: ReactNode; children?: ReactNode }) {
  return (
    <Card glow={glow} weave={weave}>
      <CardHeader title={title} subtitle={subtitle} icon={icon} action={action} />
      {children}
    </Card>
  );
}
