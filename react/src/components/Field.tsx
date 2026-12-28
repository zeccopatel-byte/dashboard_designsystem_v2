import { type HTMLAttributes, type ReactNode } from 'react';
import { cx } from '../utils/cx';
import { Icon } from '../icons/Icon';

export interface FieldMessageProps {
  /** Label above the control. */
  label?: ReactNode;
  /** Muted "Optional" marker after the label. */
  optional?: boolean;
  /** Helper text under the control. Hidden while `error` is set. */
  helper?: ReactNode;
  /** Error message. Also marks the control aria-invalid. */
  error?: ReactNode;
  /** Character counter, e.g. "46 / 200". */
  counter?: ReactNode;
}

export interface FieldProps extends FieldMessageProps, Omit<HTMLAttributes<HTMLElement>, 'children'> {
  children: ReactNode;
  /** id of the control, used for the helper / error ids. */
  controlId: string;
  /** Render as <label> (wraps the control) or <div> (for groups and custom triggers). @default 'label' */
  as?: 'label' | 'div';
}

/** Error line with the alert icon (`.av-field__error`). */
export function FieldError({ id, children }: { id?: string; children: ReactNode }) {
  return <span className="av-field__error" id={id} role="alert"><Icon name="alert" size={12} strokeWidth={2} />{children}</span>;
}

/** ids to put in the control's aria-describedby. */
export function describedBy(controlId: string, m: FieldMessageProps): string | undefined {
  const ids = [m.error ? `${controlId}-error` : m.helper ? `${controlId}-helper` : null, m.counter ? `${controlId}-counter` : null].filter(Boolean);
  return ids.length ? ids.join(' ') : undefined;
}

/** Label + control + helper / error stack (`.av-field`). */
export function Field({ label, optional, helper, error, counter, children, controlId, as = 'label', className, ...rest }: FieldProps) {
  const Tag = as;
  return (
    <Tag className={cx('av-field', className)} {...(rest as HTMLAttributes<HTMLElement>)}>
      {label ? (
        <span className="av-field__label" id={`${controlId}-label`}>
          {label}{optional ? <span className="av-field__optional">Optional</span> : null}
        </span>
      ) : null}
      {children}
      {error ? <FieldError id={`${controlId}-error`}>{error}</FieldError> : helper ? <span className="av-field__helper" id={`${controlId}-helper`}>{helper}</span> : null}
      {counter ? <span className="av-field__counter" id={`${controlId}-counter`} aria-live="polite">{counter}</span> : null}
    </Tag>
  );
}
