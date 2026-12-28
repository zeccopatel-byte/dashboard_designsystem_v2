import { type ReactNode } from 'react';
import { Icon } from '../icons/Icon';

export interface PaginationProps {
  /** 1-based current page. */
  page: number;
  pageSize: number;
  total: number;
  onPageChange: (page: number) => void;
  /** Offer a rows-per-page select. */
  pageSizes?: ReadonlyArray<number>;
  onPageSizeChange?: (size: number) => void;
  /** numbered (default) or simple Previous / Next. */
  variant?: 'numbered' | 'simple';
  /** Pages shown either side of the current one. @default 1 */
  siblings?: number;
  label?: string;
}

function range(page: number, count: number, siblings: number): Array<number | '…'> {
  const out: Array<number | '…'> = [];
  const lo = Math.max(2, page - siblings), hi = Math.min(count - 1, page + siblings);
  out.push(1);
  if (lo > 2) out.push('…');
  for (let p = lo; p <= hi; p++) out.push(p);
  if (hi < count - 1) out.push('…');
  if (count > 1) out.push(count);
  return out;
}

/** Page navigation with range text ("1–25 of 293"). */
export function Pagination({ page, pageSize, total, onPageChange, pageSizes, onPageSizeChange, variant = 'numbered', siblings = 1, label = 'Pagination' }: PaginationProps) {
  const count = Math.max(1, Math.ceil(total / pageSize));
  const from = total ? (page - 1) * pageSize + 1 : 0, to = Math.min(total, page * pageSize);
  const go = (p: number) => onPageChange(Math.min(count, Math.max(1, p)));
  const size: ReactNode = pageSizes && onPageSizeChange ? (
    <span className="av-pagination__size">Rows
      <span className="av-select av-select--sm">
        <select aria-label="Rows per page" value={pageSize} onChange={e => onPageSizeChange(Number(e.target.value))}>
          {pageSizes.map(s => <option key={s} value={s}>{s}</option>)}
        </select>
        <Icon name="chevDown" size={14} strokeWidth={2} className="av-select__chev" />
      </span>
    </span>
  ) : null;
  if (variant === 'simple') {
    return (
      <nav className="av-pagination" aria-label={label}>
        {size}<span>Page {page} of {count}</span>
        <div className="av-pagination__pages">
          <button type="button" className="av-btn av-btn--secondary av-btn--sm" disabled={page <= 1} onClick={() => go(page - 1)}><Icon name="chevLeft" size={14} />Previous</button>
          <button type="button" className="av-btn av-btn--secondary av-btn--sm" disabled={page >= count} onClick={() => go(page + 1)}>Next<Icon name="chevRight" size={14} /></button>
        </div>
      </nav>
    );
  }
  return (
    <nav className="av-pagination" aria-label={label}>
      {size}
      <span>{from}–{to} of {total.toLocaleString()}</span>
      <div className="av-pagination__pages">
        <button type="button" className="av-page" disabled={page <= 1} aria-label="Previous page" onClick={() => go(page - 1)}><Icon name="chevLeft" size={14} /></button>
        {range(page, count, siblings).map((p, i) => p === '…'
          ? <span key={`e${i}`} className="av-page" aria-hidden="true">…</span>
          : <button key={p} type="button" className="av-page" aria-current={p === page ? 'page' : undefined} aria-label={`Page ${p}`} onClick={() => go(p)}>{p}</button>)}
        <button type="button" className="av-page" disabled={page >= count} aria-label="Next page" onClick={() => go(page + 1)}><Icon name="chevRight" size={14} /></button>
      </div>
    </nav>
  );
}

/** "Show 25 more" button for feeds. */
export function LoadMore({ children, onClick, loading }: { children: ReactNode; onClick: () => void; loading?: boolean }) {
  return (
    <div className="av-pagination__more">
      <button type="button" className="av-btn av-btn--secondary" aria-busy={loading || undefined} onClick={onClick}>
        {loading ? <span className="av-btn__spinner" aria-hidden="true" /> : null}{children}
      </button>
    </div>
  );
}
