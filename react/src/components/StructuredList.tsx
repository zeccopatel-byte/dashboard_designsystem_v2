import { type ReactNode } from 'react';
import { cx } from '../utils/cx';

export interface StructuredListRow { key: string; label: ReactNode; value: ReactNode; /** Mono value (ids, ARNs). */ mono?: boolean }

export interface StructuredListProps {
  rows: ReadonlyArray<StructuredListRow>;
  condensed?: boolean;
  /** Inside a card frame. */
  card?: boolean;
  className?: string;
}

/** Key / value details (`.av-slist`), rendered as a description list. */
export function StructuredList({ rows, condensed, card, className }: StructuredListProps) {
  return (
    <dl className={cx('av-slist', condensed && 'av-slist--condensed', card && 'av-slist--card', className)} style={{ margin: 0 }}>
      {rows.map(r => (
        <div key={r.key} className="av-slist__row">
          <dt className="av-slist__k">{r.label}</dt>
          <dd className={cx('av-slist__v', r.mono && 'av-slist__v--mono')} style={{ margin: 0 }}>{r.value}</dd>
        </div>
      ))}
    </dl>
  );
}

export interface StructuredTableProps {
  /** Three column headers. */
  headers: readonly [ReactNode, ReactNode, ReactNode];
  rows: ReadonlyArray<{ key: string; cells: readonly [ReactNode, ReactNode, ReactNode] }>;
  label: string;
}

/** Three-column structured list with a header row. */
export function StructuredTable({ headers, rows, label }: StructuredTableProps) {
  return (
    <div className="av-slist av-slist--3" role="table" aria-label={label}>
      <div className="av-slist__row av-slist__row--head" role="row">{headers.map((h, i) => <span key={i} role="columnheader">{h}</span>)}</div>
      {rows.map(r => (
        <div key={r.key} className="av-slist__row" role="row">
          {r.cells.map((c, i) => <span key={i} role="cell" className={i === 0 ? 'av-slist__v' : 'av-slist__k'}>{c}</span>)}
        </div>
      ))}
    </div>
  );
}
