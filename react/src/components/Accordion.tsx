import { type DetailsHTMLAttributes, type HTMLAttributes, type ReactNode } from 'react';
import { cx } from '../utils/cx';
import { Icon } from '../icons/Icon';

export interface AccordionProps extends HTMLAttributes<HTMLDivElement> {
  /** default, contained (card) or flush. @default 'default' */
  variant?: 'default' | 'contained' | 'flush';
}

/** Disclosure list built on native <details>, so it works without JS and with the keyboard. */
export function Accordion({ variant = 'default', className, ...rest }: AccordionProps) {
  return <div className={cx('av-accordion', variant !== 'default' && `av-accordion--${variant}`, className)} {...rest} />;
}

export interface AccordionItemProps extends Omit<DetailsHTMLAttributes<HTMLDetailsElement>, 'title'> {
  title: ReactNode;
  /** Right-side meta, e.g. "~2 min". */
  meta?: ReactNode;
  disabled?: boolean;
}

export function AccordionItem({ title, meta, disabled, className, children, open, ...rest }: AccordionItemProps) {
  return (
    <details className={cx('av-accordion__item', disabled && 'av-accordion__item--disabled', className)} open={disabled ? false : open} {...rest}>
      <summary className="av-accordion__title" aria-disabled={disabled || undefined} onClick={disabled ? e => e.preventDefault() : undefined} tabIndex={disabled ? -1 : undefined}>
        {title}{meta ? <span className="av-accordion__meta">{meta}</span> : null}
        <Icon name="chevDown" size={16} strokeWidth={2} className="av-accordion__chev" />
      </summary>
      {disabled ? null : <div className="av-accordion__body">{children}</div>}
    </details>
  );
}
