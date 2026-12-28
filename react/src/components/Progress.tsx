import { type HTMLAttributes, type ReactNode } from 'react';
import { cx } from '../utils/cx';

export type ProgressTone = 'brand' | 'ion' | 'amber' | 'success' | 'error';

export interface ProgressBarProps extends Omit<HTMLAttributes<HTMLDivElement>, 'title'> {
  label: ReactNode;
  /** 0–100. Omit for indeterminate. */
  value?: number;
  /** brand (gradient), ion, amber, success, error. @default 'brand' (indeterminate defaults to 'ion') */
  tone?: ProgressTone;
  helper?: ReactNode;
  /** Hide the percentage on the right. */
  hideValue?: boolean;
}

/** Labeled progress bar (`.av-progress`). */
export function ProgressBar({ label, value, tone, helper, hideValue, className, ...rest }: ProgressBarProps) {
  const indeterminate = value === undefined;
  const t = tone ?? (indeterminate ? 'ion' : 'brand');
  const v = indeterminate ? undefined : Math.max(0, Math.min(100, value));
  return (
    <div className={cx('av-progress', t !== 'brand' && `av-progress--${t}`, indeterminate && 'av-progress--indeterminate', className)} {...rest}>
      <div className="av-progress__head"><span>{label}</span>{!indeterminate && !hideValue ? <span className="av-progress__value">{Math.round(v!)}%</span> : null}</div>
      <span className="av-progress__track" role="progressbar" aria-label={typeof label === 'string' ? label : undefined} aria-valuemin={0} aria-valuemax={100} aria-valuenow={v} aria-valuetext={helper && typeof helper === 'string' ? helper : undefined}>
        <span className="av-progress__fill" style={v !== undefined ? { width: `${v}%` } : undefined} />
      </span>
      {helper ? <span className="av-progress__helper">{helper}</span> : null}
    </div>
  );
}

export interface SpinnerProps extends HTMLAttributes<HTMLSpanElement> {
  size?: 'sm' | 'md' | 'lg';
  /** Accessible label. @default 'Loading' */
  label?: string;
}

export function Spinner({ size = 'md', label = 'Loading', className, ...rest }: SpinnerProps) {
  return <span className={cx('av-spinner', size !== 'md' && `av-spinner--${size}`, className)} role="status" aria-label={label} {...rest} />;
}

/** Spinner (or live dot) with a status line: "Syncing AWS accounts…". */
export function InlineLoading({ children, live }: { children: ReactNode; /** Pulsing dot instead of a spinner. */ live?: boolean }) {
  return (
    <span className="av-loading-inline" role="status">
      {live ? <span className="av-live-dot" aria-hidden="true" /> : <span className="av-spinner av-spinner--sm" aria-hidden="true" />}
      {children}
    </span>
  );
}

export interface SkeletonProps extends HTMLAttributes<HTMLSpanElement> {
  width?: number | string;
  height?: number | string;
  circle?: boolean;
  radius?: number | string;
}

/** Shimmering placeholder block. */
export function Skeleton({ width, height = 12, circle, radius, className, style, ...rest }: SkeletonProps) {
  return <span className={cx('av-skeleton', circle && 'av-skeleton--circle', className)} aria-hidden="true" style={{ width, height, borderRadius: radius, ...style }} {...rest} />;
}

export type ProcessMotion = 'drive' | 'dots' | 'orbit';
export type ProcessStatus = 'running' | 'done' | 'error';

export interface ProcessingStateProps extends Omit<HTMLAttributes<HTMLDivElement>, 'title'> {
  label: ReactNode;
  /** Elapsed time, e.g. "14.2s". */
  time?: ReactNode;
  meta?: ReactNode;
  /** 0–100, omit for indeterminate. */
  value?: number;
  motion?: ProcessMotion;
  status?: ProcessStatus;
  /** Light card on dark (and the reverse). */
  inverse?: boolean;
}

/** Pixel-grid processing card for long jobs (scan, mapping, report). Honors reduced motion. */
export function ProcessingState({ label, time, meta, value, motion = 'drive', status = 'running', inverse, className, ...rest }: ProcessingStateProps) {
  const v = status !== 'running' ? 100 : value;
  return (
    <div className={cx('av-process', inverse && 'av-process--inverse', status !== 'running' && `av-process--${status}`, className)} role="status" aria-live="polite" {...rest}>
      <span className={cx('av-process__grid', `av-process__grid--${motion}`)} aria-hidden="true">{Array.from({ length: 9 }, (_, i) => <i key={i} />)}</span>
      <span className="av-process__label">{label}</span>
      {time ? <span className="av-process__time" aria-hidden="true">{time}</span> : null}
      {meta ? <span className="av-process__meta">{meta}</span> : null}
      {v === undefined
        ? <span className="av-process__bar av-process__bar--indeterminate" role="progressbar" aria-label="Progress"><span /></span>
        : <span className="av-process__bar" role="progressbar" aria-label="Progress" aria-valuemin={0} aria-valuemax={100} aria-valuenow={v}><span style={{ width: `${v}%` }} /></span>}
    </div>
  );
}

/** Bottom-right stack for ProcessingState cards and toasts. */
export function ProcessingTray({ children }: { children: ReactNode }) {
  return <div className="av-process-tray">{children}</div>;
}
