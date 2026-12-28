import { forwardRef, type InputHTMLAttributes, type ReactNode } from 'react';
import { cx } from '../utils/cx';
import { useFieldId } from '../utils/useId';
import { Icon } from '../icons/Icon';
import type { IconName } from '../icons/paths';
import { Field, describedBy, type FieldMessageProps } from './Field';

export interface TextInputProps extends FieldMessageProps, Omit<InputHTMLAttributes<HTMLInputElement>, 'size'> {
  /** Height 36 / 44 / 52. @default 'md' */
  size?: 'sm' | 'md' | 'lg';
  /** JetBrains Mono for ids, ARNs and keys. */
  mono?: boolean;
  /** Leading icon. */
  icon?: IconName | ReactNode;
  /** Trailing slot inside the field (ghost icon buttons, units). */
  endAdornment?: ReactNode;
  /** Extra content between the control and the helper (e.g. a strength meter). */
  afterControl?: ReactNode;
  /** Class for the outer wrapper (field or input group). */
  wrapperClassName?: string;
}

/**
 * Single-line text field. With `label` it renders the full field (label, helper, error).
 * @example <TextInput label="Client name" placeholder="e.g. Northwind Health" helper="Shown on reports." />
 */
export const TextInput = forwardRef<HTMLInputElement, TextInputProps>(function TextInput(
  { label, optional, helper, error, counter, size = 'md', mono, icon, endAdornment, afterControl, className, wrapperClassName, id, ...rest }, ref) {
  const cid = useFieldId(id, 'av-input');
  const msgs = { label, optional, helper, error, counter };
  const wrapped = Boolean(label || helper || error || counter || afterControl);
  let control: ReactNode = (
    <input
      ref={ref}
      id={cid}
      className={cx('av-input', size !== 'md' && `av-input--${size}`, mono && 'av-input--mono', className)}
      aria-invalid={error ? true : rest['aria-invalid']}
      aria-describedby={describedBy(cid, msgs) ?? rest['aria-describedby']}
      {...rest}
    />
  );
  if (icon || endAdornment) {
    control = (
      <span className={cx('av-input-group', icon && 'av-input-group--start', endAdornment && 'av-input-group--end', !wrapped && wrapperClassName)}>
        {icon ? (typeof icon === 'string' ? <Icon name={icon as IconName} className="av-input-group__icon" /> : icon) : null}
        {control}
        {endAdornment ? <span className="av-input-group__end">{endAdornment}</span> : null}
      </span>
    );
  }
  if (!wrapped) return <>{control}</>;
  return <Field controlId={cid} className={wrapperClassName} {...msgs}>{control}{afterControl}</Field>;
});
