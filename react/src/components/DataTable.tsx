import { useMemo, type CSSProperties, type Key, type ReactNode } from 'react';
import { cx } from '../utils/cx';
import { useControllable } from '../utils/useControllable';
import { Icon } from '../icons/Icon';
import { Checkbox } from './Checkbox';

export type SortDirection = 'ascending' | 'descending';
export interface SortState<K extends string = string> { key: K; direction: SortDirection }

export interface DataTableColumn<T, K extends string = string> {
  key: K;
  header: ReactNode;
  /** Cell renderer. Defaults to `row[key]`. */
  render?: (row: T, index: number) => ReactNode;
  /** Right aligned, tabular numbers. */
  numeric?: boolean;
  /** Column can be sorted. Give `sortValue` for anything other than the raw field. */
  sortable?: boolean;
  sortValue?: (row: T) => string | number;
  width?: CSSProperties['width'];
  /** Visually hidden header (e.g. action column). */
  hideHeader?: boolean;
}

export interface DataTableProps<T, K extends string = string> {
  columns: ReadonlyArray<DataTableColumn<T, K>>;
  rows: ReadonlyArray<T>;
  /** Stable key per row. */
  rowKey: (row: T, index: number) => Key;
  /** Accessible name (caption, visually hidden unless `showCaption`). */
  caption: string;
  showCaption?: boolean;
  compact?: boolean;
  /** Dashed frame used on intro lists. */
  dashed?: boolean;
  /** Toolbar title with count, search and filters above the table. */
  toolbar?: { title?: ReactNode; count?: ReactNode; actions?: ReactNode };
  /** Row selection with checkboxes. */
  selectable?: boolean;
  selected?: ReadonlyArray<Key>;
  defaultSelected?: ReadonlyArray<Key>;
  onSelectedChange?: (keys: Key[]) => void;
  /** Label for a row checkbox. @default 'Select row' */
  rowLabel?: (row: T) => string;
  /** Batch actions bar shown while rows are selected. */
  batchActions?: (keys: Key[], clear: () => void) => ReactNode;
  sort?: SortState<K> | null;
  defaultSort?: SortState<K> | null;
  onSortChange?: (sort: SortState<K> | null) => void;
  /** Sort locally. Turn off when the server sorts. @default true */
  clientSort?: boolean;
  onRowClick?: (row: T) => void;
  /** Shown instead of rows when there are none. */
  empty?: ReactNode;
  className?: string;
}

/**
 * Typed data table (`.av-table`): sortable headers (aria-sort), row selection with select-all and
 * indeterminate state, batch actions, compact density and horizontal scroll on small screens.
 */
export function DataTable<T, K extends string = string>(props: DataTableProps<T, K>) {
  const { columns, rows, rowKey, caption, showCaption, compact, dashed, toolbar, selectable, rowLabel, batchActions, clientSort = true, onRowClick, empty, className } = props;
  const [selected, setSelected] = useControllable<ReadonlyArray<Key>>(props.selected, props.defaultSelected ?? [], k => props.onSelectedChange?.([...k]));
  const [sort, setSort] = useControllable<SortState<K> | null>(props.sort, props.defaultSort ?? null, s => props.onSortChange?.(s));

  const view = useMemo(() => {
    if (!sort || !clientSort) return rows.map((r, i) => ({ r, i }));
    const col = columns.find(c => c.key === sort.key);
    const get = col?.sortValue ?? ((r: T) => (r as Record<string, unknown>)[sort.key] as string | number);
    const dir = sort.direction === 'ascending' ? 1 : -1;
    return rows.map((r, i) => ({ r, i })).sort((a, b) => {
      const x = get(a.r), y = get(b.r);
      return (typeof x === 'number' && typeof y === 'number' ? x - y : String(x).localeCompare(String(y), undefined, { numeric: true })) * dir;
    });
  }, [rows, sort, clientSort, columns]);

  const keys = rows.map(rowKey);
  const selSet = new Set(selected);
  const all = keys.length > 0 && keys.every(k => selSet.has(k));
  const some = !all && keys.some(k => selSet.has(k));
  const toggle = (k: Key) => setSelected(selSet.has(k) ? selected.filter(x => x !== k) : [...selected, k]);
  const clear = () => setSelected([]);

  const nextSort = (k: K) => {
    if (!sort || sort.key !== k) setSort({ key: k, direction: 'ascending' });
    else if (sort.direction === 'ascending') setSort({ key: k, direction: 'descending' });
    else setSort(null);
  };

  return (
    <div className={cx('av-table-wrap', dashed && 'av-table-wrap--dashed', className)}>
      {toolbar ? (
        <div className="av-table-toolbar">
          {toolbar.title ? <span className="av-table-toolbar__title">{toolbar.title}{toolbar.count !== undefined ? <span className="av-table-toolbar__count">{toolbar.count}</span> : null}</span> : null}
          {toolbar.actions ? <div className="av-row" style={{ gap: 8 }}>{toolbar.actions}</div> : null}
        </div>
      ) : null}
      {selectable && batchActions && selected.length > 0 ? (
        <div className="av-table-batch" role="region" aria-label="Batch actions"><strong>{selected.length} selected</strong>{batchActions([...selected], clear)}</div>
      ) : null}
      <table className={cx('av-table', compact && 'av-table--compact')}>
        <caption className={showCaption ? undefined : 'av-sr-only'}>{caption}</caption>
        <thead>
          <tr>
            {selectable ? (
              <th className="av-table__check" scope="col">
                <Checkbox size="sm" aria-label="Select all rows" checked={all} indeterminate={some} onChange={c => setSelected(c ? keys : [])} />
              </th>
            ) : null}
            {columns.map(c => {
              const dir = sort?.key === c.key ? sort.direction : undefined;
              return (
                <th key={c.key} scope="col" className={c.numeric ? 'av-table__num' : undefined} aria-sort={c.sortable ? (dir ?? 'none') : undefined} style={c.width ? { width: c.width } : undefined}>
                  {c.sortable ? (
                    <button type="button" onClick={() => nextSort(c.key)}>
                      {c.header}
                      <Icon name={dir === 'descending' ? 'chevDown' : 'chevUp'} size={12} strokeWidth={2} style={dir ? undefined : { opacity: 0.35 }} />
                    </button>
                  ) : c.hideHeader ? <span className="av-sr-only">{c.header}</span> : c.header}
                </th>
              );
            })}
          </tr>
        </thead>
        <tbody>
          {view.length === 0 && empty ? (
            <tr><td colSpan={columns.length + (selectable ? 1 : 0)}>{empty}</td></tr>
          ) : view.map(({ r, i }) => {
            const k = rowKey(r, i);
            const isSel = selSet.has(k);
            return (
              <tr key={k} aria-selected={selectable ? isSel : undefined} onClick={onRowClick ? () => onRowClick(r) : undefined} style={onRowClick ? { cursor: 'pointer' } : undefined}>
                {selectable ? (
                  <td className="av-table__check" onClick={e => e.stopPropagation()}>
                    <Checkbox size="sm" aria-label={rowLabel?.(r) ?? 'Select row'} checked={isSel} onChange={() => toggle(k)} />
                  </td>
                ) : null}
                {columns.map(c => (
                  <td key={c.key} className={c.numeric ? 'av-table__num' : undefined}>
                    {c.render ? c.render(r, i) : ((r as Record<string, unknown>)[c.key] as ReactNode)}
                  </td>
                ))}
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

/** Two-line identity cell: name plus mono id / ARN. */
export function TableIdentity({ name, id }: { name: ReactNode; id?: ReactNode }) {
  return <><span className="av-table__primary">{name}</span>{id ? <span className="av-table__id">{id}</span> : null}</>;
}

export interface GridTableColumn<T> {
  key: string;
  header: ReactNode;
  /** Track size, e.g. 'minmax(0,2fr)' or '36px'. */
  size: string;
  render: (row: T, index: number) => ReactNode;
  align?: 'start' | 'end';
}

export interface GridTableProps<T> {
  columns: ReadonlyArray<GridTableColumn<T>>;
  rows: ReadonlyArray<T>;
  rowKey: (row: T, index: number) => Key;
  /** Accessible name of the table. */
  label: string;
  /** Title block above the header row (card title + sub). */
  title?: ReactNode;
  /** Bar above the header row (search, filters, legend). */
  bar?: ReactNode;
  /** Makes each row a button. */
  onRowClick?: (row: T) => void;
  /** Row padding override (Members uses 12px 20px). */
  rowPadding?: string;
  /** Line-weave texture in the corner. @default true */
  weave?: boolean;
  empty?: ReactNode;
  className?: string;
}

/**
 * v2 grid-row table (`.av-gtable`) used on Scans, Identities, Bulletins, Manage clients and Members:
 * card container with weave, mono uppercase header, 14px rows, horizontal scroll under 600px.
 */
export function GridTable<T>({ columns, rows, rowKey, label, title, bar, onRowClick, rowPadding, weave = true, empty, className }: GridTableProps<T>) {
  const cols = columns.map(c => c.size).join(' ');
  const style = { '--av-cols': cols, ...(rowPadding ? { padding: rowPadding } : null) } as CSSProperties;
  return (
    <div className={cx('av-gtable', className)} role="table" aria-label={label}>
      {weave ? <span className="av-weave" aria-hidden="true" /> : null}
      {title ? <div className="av-gtable__title">{title}</div> : null}
      {bar ? <div className="av-gtable__bar">{bar}</div> : null}
      <div className="av-gtable__row av-gtable__row--head" role="row" style={{ '--av-cols': cols } as CSSProperties}>
        {columns.map(c => <span key={c.key} role="columnheader" className={c.align === 'end' ? 'av-gtable__r' : undefined}>{c.header}</span>)}
      </div>
      {rows.length === 0 && empty ? <div style={{ padding: 20 }}>{empty}</div> : null}
      {rows.map((r, i) => {
        const cells = columns.map(c => <span key={c.key} role="cell" className={c.align === 'end' ? 'av-gtable__r' : undefined} style={{ minWidth: 0 }}>{c.render(r, i)}</span>);
        return onRowClick
          ? <button key={rowKey(r, i)} type="button" role="row" className="av-gtable__row" style={style} onClick={() => onRowClick(r)}>{cells}</button>
          : <div key={rowKey(r, i)} role="row" className="av-gtable__row" style={style}>{cells}</div>;
      })}
    </div>
  );
}
