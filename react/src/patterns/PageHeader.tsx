import { type HTMLAttributes, type ReactNode } from 'react';
import { cx } from '../utils/cx';

export interface PageHeaderProps extends Omit<HTMLAttributes<HTMLDivElement>, 'title'> {
  /** Mono eyebrow: "Tidewell · 2 accounts". */
  eyebrow?: ReactNode;
  title: ReactNode;
  subtitle?: ReactNode;
  /** Right side: link actions, secondary and primary buttons, search, switcher. */
  actions?: ReactNode;
}

/** Page title block (`.av-page-head`). The title is the page's only <h1>. Actions go full width on phones. */
export function PageHeader({ eyebrow, title, subtitle, actions, className, ...rest }: PageHeaderProps) {
  return (
    <div className={cx('av-page-head', className)} {...rest}>
      <div className="av-page-head__text">
        {eyebrow ? <span className="av-eyebrow">{eyebrow}</span> : null}
        <h1 className="av-page-head__title">{title}</h1>
        {subtitle ? <p className="av-page-head__sub">{subtitle}</p> : null}
      </div>
      {actions ? <div className="av-page-head__actions">{actions}</div> : null}
    </div>
  );
}
