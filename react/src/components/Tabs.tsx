import { useCallback, useLayoutEffect, useRef, useState, type HTMLAttributes, type KeyboardEvent, type ReactNode } from 'react';
import { cx } from '../utils/cx';
import { useControllable } from '../utils/useControllable';
import { useDismiss } from '../utils/useDismiss';
import { rovingIndex } from '../utils/roving';
import { Icon } from '../icons/Icon';

export interface TabItem<V extends string = string> {
  value: V;
  label: ReactNode;
  /** Mono count pill after the label. */
  count?: ReactNode;
  disabled?: boolean;
  /** id of the panel this tab controls (aria-controls). */
  panelId?: string;
}

export type TabsVariant = 'line' | 'pill' | 'vertical';

export interface TabsProps<V extends string = string> extends Omit<HTMLAttributes<HTMLDivElement>, 'onChange' | 'defaultValue'> {
  items: ReadonlyArray<TabItem<V>>;
  value?: V;
  defaultValue?: V;
  onChange?: (value: V) => void;
  /** Line (page sections), pill (chart views) or vertical (settings). @default 'line' */
  variant?: TabsVariant;
  /** Collapse tabs that don't fit into a ⋯ menu (line and pill). The selected tab stays visible. @default true */
  overflowMenu?: boolean;
  /** Accessible name of the tab list. */
  label?: string;
}

/**
 * Tab list with roving focus (arrow keys, Home, End) and priority+ overflow.
 * Render the panels yourself with `role="tabpanel"` and match `panelId`.
 */
export function Tabs<V extends string = string>({ items, value, defaultValue, onChange, variant = 'line', overflowMenu = true, label, className, ...rest }: TabsProps<V>) {
  const first = items.find(i => !i.disabled)?.value ?? items[0]?.value;
  const [current, setCurrent] = useControllable<V | undefined>(value, defaultValue ?? first, v => v !== undefined && onChange?.(v));
  const listRef = useRef<HTMLDivElement>(null);
  const moreRef = useRef<HTMLDivElement>(null);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const [hidden, setHidden] = useState<Set<number>>(new Set());
  const [menuOpen, setMenuOpen] = useState(false);
  const overflow = overflowMenu && variant !== 'vertical';

  const fit = useCallback(() => {
    const t = listRef.current;
    if (!t || !overflow) return;
    const tabs = tabRefs.current;
    // Measure with every tab visible.
    tabs.forEach(x => { if (x) x.hidden = false; });
    if (moreRef.current) moreRef.current.hidden = true;
    if (t.scrollWidth <= t.clientWidth + 1) { setHidden(prev => (prev.size ? new Set() : prev)); return; }
    if (moreRef.current) moreRef.current.hidden = false;
    const gap = parseFloat(getComputedStyle(t).columnGap) || 0;
    const avail = t.clientWidth - (moreRef.current?.offsetWidth ?? 44) - gap - 8;
    const selIdx = items.findIndex(i => i.value === current);
    let used = selIdx >= 0 ? (tabs[selIdx]?.offsetWidth ?? 0) + gap : 0;
    let full = false;
    const hid = new Set<number>();
    tabs.forEach((x, i) => {
      if (!x || i === selIdx) return;
      const w = x.offsetWidth + gap;
      if (!full && used + w <= avail) used += w; else { full = true; hid.add(i); }
    });
    tabs.forEach((x, i) => { if (x) x.hidden = hid.has(i); });
    setHidden(hid);
  }, [items, current, overflow]);

  useLayoutEffect(() => {
    fit();
    const t = listRef.current;
    if (!t || !overflow || typeof ResizeObserver === 'undefined') return;
    let w = t.clientWidth;
    const ro = new ResizeObserver(() => { if (t.clientWidth !== w) { w = t.clientWidth; fit(); } });
    ro.observe(t);
    return () => ro.disconnect();
  }, [fit, overflow]);

  const close = useCallback(() => setMenuOpen(false), []);
  useDismiss(menuOpen, [moreRef], close);

  const enabled = items.map((it, i) => ({ it, i })).filter(x => !x.it.disabled && !hidden.has(x.i));
  const onKey = (e: KeyboardEvent<HTMLButtonElement>, i: number) => {
    const pos = enabled.findIndex(x => x.i === i);
    const n = rovingIndex(e, pos, enabled.length, variant === 'vertical' ? 'vertical' : 'horizontal');
    if (n === null) return;
    e.preventDefault();
    const target = enabled[n];
    if (!target) return;
    tabRefs.current[target.i]?.focus();
    setCurrent(target.it.value);
  };

  return (
    <div
      ref={listRef}
      role="tablist"
      aria-label={label}
      aria-orientation={variant === 'vertical' ? 'vertical' : 'horizontal'}
      className={cx('av-tabs', variant !== 'line' && `av-tabs--${variant}`, className)}
      style={hidden.size ? { overflowX: 'visible' } : undefined}
      {...rest}
    >
      {items.map((it, i) => {
        const sel = it.value === current;
        return (
          <button
            key={it.value}
            ref={el => { tabRefs.current[i] = el; }}
            type="button"
            role="tab"
            className="av-tab"
            aria-selected={sel}
            aria-controls={it.panelId}
            tabIndex={sel ? 0 : -1}
            disabled={it.disabled}
            onClick={() => setCurrent(it.value)}
            onKeyDown={e => onKey(e, i)}
          >
            {it.label}
            {it.count !== undefined ? <span className="av-tab__count">{it.count}</span> : null}
          </button>
        );
      })}
      {overflow ? (
        <div className="av-tabs__more" ref={moreRef} hidden={!hidden.size}>
          <button type="button" className="av-tab av-tabs__more-btn" aria-haspopup="menu" aria-expanded={menuOpen} aria-label="More tabs" onClick={() => setMenuOpen(o => !o)}>
            <Icon name="dots" size={18} strokeWidth={3} />
          </button>
          <div className="av-tabs__menu" role="menu" hidden={!menuOpen}>
            {[...hidden].sort((a, b) => a - b).map(i => {
              const it = items[i]!;
              return (
                <button key={it.value} type="button" role="menuitem" className="av-menu__item" disabled={it.disabled}
                  onClick={() => { setCurrent(it.value); setMenuOpen(false); }}>
                  {it.label}{it.count !== undefined ? <span className="av-tab__count">{it.count}</span> : null}
                </button>
              );
            })}
          </div>
        </div>
      ) : null}
    </div>
  );
}
