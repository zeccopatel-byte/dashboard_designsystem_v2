import { type HTMLAttributes, type ReactNode } from 'react';
import { cx } from '../utils/cx';
import { mascots, type MascotName } from '../assets';

export interface EmptyStateProps extends Omit<HTMLAttributes<HTMLDivElement>, 'title'> {
  title: ReactNode;
  text?: ReactNode;
  /** Mascot illustration, or a custom image URL. @default 'magnifier' */
  art?: MascotName | (string & {});
  /** Buttons. Primary first. */
  actions?: ReactNode;
  /** empty (default), error, or page (full page, left aligned with eyebrow). */
  variant?: 'empty' | 'error' | 'page';
  /** Page variant eyebrow ("Brightline Labs · No accounts connected"). */
  eyebrow?: ReactNode;
}

/** Empty, error and no-results states with a mascot. */
export function EmptyState({ title, text, art = 'magnifier', actions, variant = 'empty', eyebrow, className, ...rest }: EmptyStateProps) {
  const src = art in mascots ? mascots[art as MascotName] : art;
  const role = variant === 'error' ? 'alert' : 'status';
  if (variant === 'page') {
    return (
      <div className={cx('av-empty av-empty--page', className)} role={role} {...rest}>
        <img className="av-empty__art" src={src} alt="" />
        <div className="av-empty__body">
          {eyebrow ? <span className="av-empty__eyebrow">{eyebrow}</span> : null}
          <h2 className="av-empty__title">{title}</h2>
          {text ? <p className="av-empty__text">{text}</p> : null}
          {actions ? <div className="av-empty__actions">{actions}</div> : null}
        </div>
      </div>
    );
  }
  return (
    <div className={cx('av-empty', variant === 'error' && 'av-empty--error', className)} role={role} {...rest}>
      <img className="av-empty__art" src={src} alt="" />
      <h3 className="av-empty__title">{title}</h3>
      {text ? <p className="av-empty__text">{text}</p> : null}
      {actions}
    </div>
  );
}
