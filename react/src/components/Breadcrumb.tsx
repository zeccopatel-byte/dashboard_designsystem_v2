import { Fragment, type HTMLAttributes, type ReactNode } from 'react';
import { cx } from '../utils/cx';
import { Icon } from '../icons/Icon';

export interface BreadcrumbItem {
  label: ReactNode;
  href?: string;
  onClick?: () => void;
  /** Small provider logo before the label. */
  logo?: string;
  logoAlt?: string;
}

export interface BreadcrumbProps extends HTMLAttributes<HTMLElement> {
  items: ReadonlyArray<BreadcrumbItem>;
  /** default (links), context (top bar switcher), mono (eyebrow). @default 'default' */
  variant?: 'default' | 'context' | 'mono';
  /** Separator. Mono uses "·". */
  separator?: ReactNode;
  /** Collapse the middle items into a "…" button when there are more than this many. */
  maxItems?: number;
  onExpand?: () => void;
  /** Show a chevron after the last item (context switcher). */
  chevron?: boolean;
  /** Accessible name of the nav landmark. @default 'Breadcrumb' */
  label?: string;
}

/** Path to the current page. The last item is the current page. */
export function Breadcrumb({ items, variant = 'default', separator, maxItems, onExpand, chevron, label = variant === 'context' ? 'Context' : 'Breadcrumb', className, ...rest }: BreadcrumbProps) {
  const sep = separator ?? (variant === 'mono' ? '·' : '/');
  let shown: Array<BreadcrumbItem | 'more'> = [...items];
  if (maxItems && items.length > maxItems && items.length > 2) shown = [items[0]!, 'more', items[items.length - 1]!];
  const list = (
    <ol {...(variant === 'mono' ? rest : {})} className={cx('av-breadcrumb', variant !== 'default' && `av-breadcrumb--${variant}`, className)}>
      {shown.map((it, i) => {
        const last = i === shown.length - 1;
        let node: ReactNode;
        if (it === 'more') node = <button type="button" className="av-breadcrumb__more" aria-label="Show path" onClick={onExpand}>…</button>;
        else {
          const body = last ? <span aria-current="page">{it.label}</span>
            : it.href || it.onClick ? <a href={it.href ?? '#'} onClick={it.onClick ? e => { if (!it.href) e.preventDefault(); it.onClick!(); } : undefined}>{it.label}</a>
            : variant === 'context' && i === shown.length - 2 ? <span style={{ color: 'var(--av-text-primary)' }}>{it.label}</span>
            : it.label;
          node = it.logo
            ? <span style={{ display: 'flex', alignItems: 'center', gap: variant === 'context' ? 8 : 6 }}><img className="av-breadcrumb__logo" src={it.logo} alt={it.logoAlt ?? ''} />{body}</span>
            : body;
        }
        return (
          <Fragment key={i}>
            <li style={it !== 'more' && it.logo ? { display: 'flex', alignItems: 'center' } : undefined}>{node}</li>
            {!last ? <li className="av-breadcrumb__sep" aria-hidden="true">{sep}</li> : null}
          </Fragment>
        );
      })}
      {chevron ? <li className="av-breadcrumb__chev" aria-hidden="true"><Icon name="chevDown" size={16} strokeWidth={2} /></li> : null}
    </ol>
  );
  return variant === 'mono' ? list : <nav aria-label={label} {...rest}>{list}</nav>;
}
