import { type ReactNode } from 'react';
import { cx } from '../utils/cx';
import { Icon } from '../icons/Icon';

export interface StepItem {
  label: ReactNode;
  description?: ReactNode;
  /** Mark a step as failed. */
  invalid?: boolean;
}

export interface StepsProps {
  steps: ReadonlyArray<StepItem>;
  /** 0-based index of the current step. Earlier steps show as done. */
  current: number;
  vertical?: boolean;
  label?: string;
  className?: string;
}

/** Progress indicator for multi-step flows (`.av-steps`). */
export function Steps({ steps, current, vertical, label = 'Progress', className }: StepsProps) {
  return (
    <ol className={cx('av-steps', vertical && 'av-steps--vertical', className)} aria-label={label}>
      {steps.map((s, i) => {
        const done = i < current && !s.invalid;
        return (
          <li key={i} className={cx('av-step', done && 'av-step--done', i === current && 'av-step--current', s.invalid && 'av-step--invalid')} aria-current={i === current ? 'step' : undefined}>
            <span className="av-step__dot">{done ? <Icon name="check" size={12} strokeWidth={2.4} /> : s.invalid ? '!' : i + 1}</span>
            {s.description ? <span className="av-step__text"><span>{s.label}</span><span className="av-step__desc">{s.description}</span></span> : s.label}
            {done ? <span className="av-sr-only"> (done)</span> : null}
            {i < steps.length - 1 ? <span className="av-step__line" aria-hidden="true" /> : null}
          </li>
        );
      })}
    </ol>
  );
}
