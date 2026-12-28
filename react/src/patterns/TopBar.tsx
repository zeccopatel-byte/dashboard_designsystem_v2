import { forwardRef, type ButtonHTMLAttributes, type HTMLAttributes, type ReactNode } from 'react';
import { cx } from '../utils/cx';
import { Icon } from '../icons/Icon';
import { providerLogos } from '../assets';
import type { Provider } from '../components/Tag';

export interface TopBarProps extends HTMLAttributes<HTMLElement> {
  /** Left slot: usually <AccountSwitcher>. */
  context?: ReactNode;
  /** Right slot: primary action and bell. */
  actions?: ReactNode;
  /** Mobile menu button handler (button shows under 900px). */
  onMenuClick?: () => void;
  menuExpanded?: boolean;
  menuControls?: string;
}

/** 64px blurred top bar (`.av-topbar`): context switcher left, actions right, menu button on mobile. */
export function TopBar({ context, actions, onMenuClick, menuExpanded, menuControls, className, children, ...rest }: TopBarProps) {
  return (
    <header className={cx('av-topbar', className)} {...rest}>
      {onMenuClick ? (
        <button type="button" className="av-icon-btn av-topbar__menu" aria-label="Open menu" aria-expanded={menuExpanded} aria-controls={menuControls} onClick={onMenuClick}>
          <Icon name="list" size={18} />
        </button>
      ) : null}
      {context}
      <span className="av-topbar__spacer" />
      {children}
      {actions}
    </header>
  );
}

export interface AccountSwitcherProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children'> {
  org?: ReactNode;
  client?: ReactNode;
  account: ReactNode;
  provider?: Provider;
  /** Menu or panel open state (chevron flips). */
  open?: boolean;
}

/** Org / client / account trigger in the top bar. Crumbs hide under 640px. Pair it with a Menu or panel. */
export const AccountSwitcher = forwardRef<HTMLButtonElement, AccountSwitcherProps>(function AccountSwitcher({ org, client, account, provider, open, className, type = 'button', ...rest }, ref) {
  const logo = provider === 'aws' ? providerLogos.awsDark : provider ? providerLogos[provider] : undefined;
  return (
    <button ref={ref} type={type} className={cx('av-ctx-btn', className)} aria-haspopup="dialog" aria-expanded={open ?? false} {...rest}>
      {org ? <><span className="av-ctx-btn__org">{org}</span><span className="av-ctx-btn__sep" aria-hidden="true">/</span></> : null}
      {client ? <><span className="av-ctx-btn__client">{client}</span><span className="av-ctx-btn__sep" aria-hidden="true">/</span></> : null}
      {logo ? <img className={cx(provider === 'aws' && 'av-logo-aws', 'av-ctx-btn__logo')} src={logo} alt={provider?.toUpperCase()} /> : null}
      <span className="av-ctx-btn__acct">{account}</span>
      <span className="av-ctx-btn__chev" aria-hidden="true"><Icon name="chevDown" size={16} strokeWidth={2} /></span>
    </button>
  );
});

export interface NotificationBellProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children'> {
  unread?: number;
  open?: boolean;
}

/** Bordered bell with an unread dot. */
export const NotificationBell = forwardRef<HTMLButtonElement, NotificationBellProps>(function NotificationBell({ unread = 0, open, className, type = 'button', ...rest }, ref) {
  return (
    <button ref={ref} type={type} className={cx('av-bell', className)} aria-label={unread ? `Notifications, ${unread} unread` : 'Notifications'} aria-expanded={open} {...rest}>
      <Icon name="bell" size={18} strokeWidth={1.6} />
      {unread ? <span className="av-bell__dot" aria-hidden="true" /> : null}
    </button>
  );
});
