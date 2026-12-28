import { type ButtonHTMLAttributes, type HTMLAttributes, type ReactNode } from 'react';
import { cx } from '../utils/cx';
import { Icon } from '../icons/Icon';

export type TileGlow = 'none' | 'signal' | 'ion';

export interface TileProps extends Omit<HTMLAttributes<HTMLDivElement>, 'title'> {
  eyebrow?: ReactNode;
  title?: ReactNode;
  text?: ReactNode;
  /** Signal (attention) or Ion (positive) corner glow. */
  glow?: TileGlow;
}

/** Plain surface (`.av-tile`) with optional glow. */
export function Tile({ eyebrow, title, text, glow = 'none', className, children, ...rest }: TileProps) {
  return (
    <div className={cx('av-tile', glow !== 'none' && `av-tile--glow-${glow}`, className)} {...rest}>
      {eyebrow ? <span className="av-eyebrow" style={glow === 'signal' ? { color: 'var(--av-text-error)' } : glow === 'ion' ? { color: 'var(--av-text-info)' } : undefined}>{eyebrow}</span> : null}
      {title ? <span className="av-tile__title">{title}</span> : null}
      {text ? <span className="av-tile__text">{text}</span> : null}
      {children}
    </div>
  );
}

export interface ClickableTileProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'title'> {
  title: ReactNode;
  text?: ReactNode;
  /** Bottom link text, e.g. "Open client →". */
  cta?: ReactNode;
}

export function ClickableTile({ title, text, cta, className, type = 'button', ...rest }: ClickableTileProps) {
  return (
    <button type={type} className={cx('av-tile av-tile--clickable', className)} {...rest}>
      <span className="av-tile__title">{title}</span>
      {text ? <span className="av-tile__text">{text}</span> : null}
      {cta ? <span className="av-link av-link--standalone" style={{ fontSize: 13 }}>{cta}</span> : null}
    </button>
  );
}

export interface SelectableTileProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'title' | 'onChange'> {
  title: ReactNode;
  text?: ReactNode;
  /** Logo image at the top. */
  logo?: string;
  selected: boolean;
  onSelectedChange: (selected: boolean) => void;
}

/** Toggle tile with a check (provider pickers). */
export function SelectableTile({ title, text, logo, selected, onSelectedChange, className, type = 'button', ...rest }: SelectableTileProps) {
  return (
    <button type={type} className={cx('av-tile av-tile--selectable', className)} aria-pressed={selected} onClick={() => onSelectedChange(!selected)} {...rest}>
      <span className="av-tile__check" aria-hidden="true"><Icon name="check" size={12} strokeWidth={3} /></span>
      {logo ? <img src={logo} alt="" style={{ height: 22, alignSelf: 'flex-start' }} /> : null}
      <span className="av-tile__title">{title}</span>
      {text ? <span className="av-tile__text">{text}</span> : null}
    </button>
  );
}
