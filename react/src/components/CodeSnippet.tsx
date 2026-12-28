import { useState, type HTMLAttributes, type ReactNode } from 'react';
import { cx } from '../utils/cx';
import { Icon } from '../icons/Icon';

/** Inline code in running text. */
export function InlineCode({ className, ...rest }: HTMLAttributes<HTMLElement>) {
  return <code className={cx('av-code-inline', className)} {...rest} />;
}

export interface CodeSnippetProps extends Omit<HTMLAttributes<HTMLDivElement>, 'onCopy'> {
  /** Text copied to the clipboard. Defaults to `children` when it is a string. */
  code?: string;
  /** Single line (ARN, command) or multi line (<pre>). @default 'single' */
  variant?: 'single' | 'multi';
  children: ReactNode;
  /** Called after a successful copy (e.g. show a toast). */
  onCopy?: (text: string) => void;
}

/** Copyable code block. Comments, keywords and strings can be wrapped in CodeComment / CodeKeyword / CodeString. */
export function CodeSnippet({ code, variant = 'single', children, onCopy, className, ...rest }: CodeSnippetProps) {
  const [copied, setCopied] = useState(false);
  const text = code ?? (typeof children === 'string' ? children : '');
  const copy = async () => {
    try { await navigator.clipboard.writeText(text); setCopied(true); onCopy?.(text); setTimeout(() => setCopied(false), 1600); } catch { /* clipboard blocked */ }
  };
  return (
    <div className={cx('av-code', variant === 'single' && 'av-code--single', className)} {...rest}>
      {variant === 'single' ? <span>{children}</span> : <pre>{children}</pre>}
      <button type="button" className="av-icon-btn av-icon-btn--ghost av-code__copy" aria-label={copied ? 'Copied' : 'Copy'} onClick={copy}>
        <Icon name={copied ? 'check' : 'copy'} size={16} />
      </button>
      <span className="av-sr-only" aria-live="polite">{copied ? 'Copied to clipboard' : ''}</span>
    </div>
  );
}
export const CodeComment = ({ children }: { children: ReactNode }) => <span className="av-code__c">{children}</span>;
export const CodeKeyword = ({ children }: { children: ReactNode }) => <span className="av-code__k">{children}</span>;
export const CodeString = ({ children }: { children: ReactNode }) => <span className="av-code__s">{children}</span>;
