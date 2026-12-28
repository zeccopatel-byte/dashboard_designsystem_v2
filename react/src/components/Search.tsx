import { forwardRef, useRef, useState, type InputHTMLAttributes, type ReactNode } from 'react';
import { cx } from '../utils/cx';
import { Icon } from '../icons/Icon';

export interface SearchProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'size' | 'onChange'> {
  /** Accessible name. Required because the field has no visible label. */
  label: string;
  /** pill (client picker), field (in toolbars). @default 'pill' */
  variant?: 'pill' | 'field';
  size?: 'sm' | 'md';
  /** Keyboard hint at the end, e.g. "⌘K". */
  shortcut?: ReactNode;
  /** Collapsed icon-only search that expands on focus. */
  collapsed?: boolean;
  /** Show a clear button when there is a value. @default true */
  clearable?: boolean;
  onChange?: (value: string) => void;
  /** Called when the clear button is pressed (after onChange('')). */
  onClear?: () => void;
  wrapperClassName?: string;
}

/** Search field with icon, optional shortcut hint and clear button. Escape clears it. */
export const Search = forwardRef<HTMLInputElement, SearchProps>(function Search(
  { label, variant = 'pill', size = 'md', shortcut, collapsed, clearable = true, value, defaultValue, onChange, onClear, onKeyDown, className, wrapperClassName, style, ...rest }, ref) {
  const [inner, setInner] = useState(String(defaultValue ?? ''));
  const current = value !== undefined ? String(value) : inner;
  const local = useRef<HTMLInputElement | null>(null);
  const set = (v: string) => { if (value === undefined) setInner(v); onChange?.(v); };
  const clear = () => { set(''); onClear?.(); local.current?.focus(); };
  return (
    <div role="search" className={cx('av-search', variant === 'field' && 'av-search--field', size === 'sm' && 'av-search--sm', collapsed && 'av-search--collapsed', wrapperClassName)} style={style}>
      <Icon name="search" size={16} />
      <input
        ref={el => { local.current = el; if (typeof ref === 'function') ref(el); else if (ref) ref.current = el; }}
        className={cx('av-search__input', className)}
        type="search"
        aria-label={label}
        placeholder={rest.placeholder}
        value={current}
        onChange={e => set(e.target.value)}
        onKeyDown={e => { if (e.key === 'Escape' && current) { e.preventDefault(); clear(); } onKeyDown?.(e); }}
        {...rest}
      />
      {clearable && current ? (
        <span className="av-search__end">
          <button type="button" className="av-icon-btn av-icon-btn--ghost" aria-label="Clear search" onClick={clear}><Icon name="x" size={14} strokeWidth={2} /></button>
        </span>
      ) : shortcut ? (
        <span className="av-search__end"><kbd className="av-kbd">{shortcut}</kbd></span>
      ) : null}
    </div>
  );
});
