import { type HTMLAttributes, type KeyboardEvent, type ReactNode } from 'react';
import { cx } from '../utils/cx';
import { Icon } from '../icons/Icon';

export interface ContainedListProps extends Omit<HTMLAttributes<HTMLDivElement>, 'title'> {
  /** Heading row. */
  title?: ReactNode;
  /** Count tag next to the title. */
  count?: ReactNode;
  /** Action on the right of the heading. */
  action?: ReactNode;
  /** Search / filter slot above the items. */
  search?: ReactNode;
}

/** Bordered list of simple rows (`.av-clist`). */
export function ContainedList({ title, count, action, search, className, children, ...rest }: ContainedListProps) {
  return (
    <div className={cx('av-clist', className)} role="list" {...rest}>
      {title ? <div className="av-clist__head" role="presentation">{title}{count !== undefined ? <span className="av-tag">{count}</span> : null}{action}</div> : null}
      {search ? <div className="av-clist__search">{search}</div> : null}
      {children}
    </div>
  );
}

export interface ContainedListItemProps extends Omit<HTMLAttributes<HTMLDivElement>, 'title'> {
  /** Leading glyph or icon. */
  icon?: ReactNode;
  title?: ReactNode;
  description?: ReactNode;
  /** Mono description (ids). */
  monoDescription?: boolean;
  /** Trailing content (tags, menu). */
  end?: ReactNode;
  /** Whole row is a button-like target with a chevron. */
  onActivate?: () => void;
}

export function ContainedListItem({ icon, title, description, monoDescription, end, onActivate, className, children, ...rest }: ContainedListItemProps) {
  const interactive = Boolean(onActivate);
  const onKey = (e: KeyboardEvent<HTMLDivElement>) => { if (onActivate && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); onActivate(); } };
  return (
    <div
      role="listitem"
      className={cx('av-clist__item', interactive && 'av-clist__item--interactive', className)}
      tabIndex={interactive ? 0 : undefined}
      onClick={onActivate}
      onKeyDown={interactive ? onKey : undefined}
      {...rest}
    >
      {icon}
      {title !== undefined ? (
        <span className="av-clist__text">
          <span className="av-clist__title">{title}</span>
          {description ? <span className={cx('av-clist__sub', monoDescription && 'av-mono')}>{description}</span> : null}
        </span>
      ) : children}
      {end}
      {interactive ? <span className="av-clist__end"><Icon name="chevRight" size={16} /></span> : null}
    </div>
  );
}
