import { forwardRef, useState } from 'react';
import { TextInput, type TextInputProps } from './TextInput';
import { Icon } from '../icons/Icon';

export interface PasswordInputProps extends Omit<TextInputProps, 'type' | 'icon' | 'endAdornment'> {
  /** Start with the value visible. */
  defaultVisible?: boolean;
  /** 4-segment strength meter, 0 hides it. 1 weak … 4 strong. */
  strength?: 0 | 1 | 2 | 3 | 4;
}

/** Password or secret field with a show / hide toggle and optional strength meter. */
export const PasswordInput = forwardRef<HTMLInputElement, PasswordInputProps>(function PasswordInput({ defaultVisible = false, strength = 0, ...rest }, ref) {
  const [visible, setVisible] = useState(defaultVisible);
  return (
    <TextInput
      ref={ref}
      type={visible ? 'text' : 'password'}
      autoComplete={rest.autoComplete ?? 'current-password'}
      endAdornment={
        <button type="button" className="av-icon-btn av-icon-btn--ghost" aria-label={visible ? 'Hide password' : 'Show password'} aria-pressed={visible} onClick={() => setVisible(v => !v)}>
          <Icon name={visible ? 'eyeOff' : 'eye'} size={16} />
        </button>
      }
      afterControl={strength ? <span className="av-strength" data-level={strength} role="meter" aria-valuemin={0} aria-valuemax={4} aria-valuenow={strength} aria-label="Password strength"><span /><span /><span /><span /></span> : undefined}
      {...rest}
    />
  );
});
