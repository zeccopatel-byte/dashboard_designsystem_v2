import { forwardRef, type ReactNode, type SelectHTMLAttributes } from 'react';
import { cx } from '../utils/cx';
import { useFieldId } from '../utils/useId';
import { Icon } from '../icons/Icon';
import { Field, describedBy, type FieldMessageProps } from './Field';

export interface SelectOption { value: string; label: ReactNode; disabled?: boolean }

export interface SelectProps extends Omit<FieldMessageProps, 'counter'>, SelectHTMLAttributes<HTMLSelectElement> {
  /** Options. Or pass <option> children. */
  options?: ReadonlyArray<SelectOption>;
  /** Borderless inline select ("Sort: Severity"). */
  inline?: boolean;
  wrapperClassName?: string;
}

/** Native select with Avistar styling. Use Dropdown for rich options. */
export const Select = forwardRef<HTMLSelectElement, SelectProps>(function Select(
  { label, optional, helper, error, options, inline, children, className, wrapperClassName, id, ...rest }, ref) {
  const cid = useFieldId(id, 'av-select');
  const msgs = { label, optional, helper, error };
  const control = (
    <span className={cx('av-select', inline && 'av-select--inline', className)}>
      <select ref={ref} id={cid} aria-invalid={error ? true : rest['aria-invalid']} aria-describedby={describedBy(cid, msgs)} {...rest}>
        {options ? options.map(o => <option key={o.value} value={o.value} disabled={o.disabled}>{o.label as string}</option>) : children}
      </select>
      <Icon name="chevDown" size={14} strokeWidth={2} className="av-select__chev" />
    </span>
  );
  if (!label && !helper && !error) return wrapperClassName ? <div className={wrapperClassName}>{control}</div> : control;
  return <Field controlId={cid} className={wrapperClassName} {...msgs}>{control}</Field>;
});
