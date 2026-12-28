import { type FormHTMLAttributes, type HTMLAttributes, type ReactNode } from 'react';
import { cx } from '../utils/cx';

export interface FormProps extends FormHTMLAttributes<HTMLFormElement> {
  /** Card frame with a footer (`.av-form-card`). Pass `footer` for the actions. */
  card?: boolean;
  footer?: ReactNode;
}

/** Vertical form stack (`.av-form`). With `card` it becomes a framed form with a footer. */
export function Form({ card, footer, className, children, ...rest }: FormProps) {
  if (card) {
    return (
      <form className={cx('av-form-card', className)} {...rest}>
        <div className="av-form-card__body">{children}</div>
        {footer ? <div className="av-form-card__foot">{footer}</div> : null}
      </form>
    );
  }
  return <form className={cx('av-form', className)} {...rest}>{children}{footer ? <div className="av-form__actions">{footer}</div> : null}</form>;
}

/** Form title (h3 by default). */
export function FormTitle({ children, as: Tag = 'h3' }: { children: ReactNode; as?: 'h2' | 'h3' | 'h4' }) {
  return <Tag className="av-form__title">{children}</Tag>;
}

/** Two fields side by side; stacks on narrow containers. */
export function FormRow({ className, ...rest }: HTMLAttributes<HTMLDivElement>) {
  return <div className={cx('av-form__row', className)} {...rest} />;
}

/** Group with a mono eyebrow ("Security"). */
export function FormSection({ title, children }: { title: ReactNode; children: ReactNode }) {
  return <div className="av-form__section" role="group"><span className="av-eyebrow">{title}</span>{children}</div>;
}

/** Right-aligned actions row. */
export function FormActions({ className, ...rest }: HTMLAttributes<HTMLDivElement>) {
  return <div className={cx('av-form__actions', className)} {...rest} />;
}

export interface SettingRowProps { title: ReactNode; description?: ReactNode; control: ReactNode }

/** Settings row: title and description left, control right (`.av-setting`). */
export function SettingRow({ title, description, control }: SettingRowProps) {
  return (
    <div className="av-setting">
      <div className="av-setting__k"><span className="av-setting__t">{title}</span>{description ? <span className="av-setting__d">{description}</span> : null}</div>
      {control}
    </div>
  );
}
