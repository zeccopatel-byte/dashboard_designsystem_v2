import { forwardRef, useState, type TextareaHTMLAttributes } from 'react';
import { cx } from '../utils/cx';
import { useFieldId } from '../utils/useId';
import { Field, describedBy, type FieldMessageProps } from './Field';

export interface TextAreaProps extends Omit<FieldMessageProps, 'counter'>, TextareaHTMLAttributes<HTMLTextAreaElement> {
  mono?: boolean;
  /** Show "n / maxLength" under the field (needs `maxLength`). */
  showCounter?: boolean;
  wrapperClassName?: string;
}

/** Multi-line text field with optional live character counter. */
export const TextArea = forwardRef<HTMLTextAreaElement, TextAreaProps>(function TextArea(
  { label, optional, helper, error, mono, showCounter, className, wrapperClassName, id, onChange, ...rest }, ref) {
  const cid = useFieldId(id, 'av-textarea');
  const start = String(rest.value ?? rest.defaultValue ?? '').length;
  const [len, setLen] = useState(start);
  const shown = rest.value !== undefined ? String(rest.value).length : len;
  const counter = showCounter && rest.maxLength ? `${shown} / ${rest.maxLength}` : undefined;
  const msgs = { label, optional, helper, error, counter };
  const control = (
    <textarea
      ref={ref}
      id={cid}
      className={cx('av-textarea', mono && 'av-input--mono', className)}
      aria-invalid={error ? true : rest['aria-invalid']}
      aria-describedby={describedBy(cid, msgs)}
      onChange={e => { setLen(e.target.value.length); onChange?.(e); }}
      {...rest}
    />
  );
  if (!label && !helper && !error && !counter) return control;
  return <Field controlId={cid} className={wrapperClassName} {...msgs}>{control}</Field>;
});
