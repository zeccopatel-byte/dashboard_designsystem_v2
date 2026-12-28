import { useCallback, useRef, useState } from 'react';
import { DashboardLayout } from '../layouts/DashboardLayout';
import { defaultNavSections, type NavSection } from '../patterns/Sidebar';
import { AccountSwitcher, NotificationBell } from '../patterns/TopBar';
import { NotificationsPanel } from '../patterns/NotificationsPanel';
import { Button } from '../components/Button';
import { IconButton } from '../components/IconButton';
import { Menu, MenuItem, MenuSeparator } from '../components/Menu';
import { useDismiss } from '../utils/useDismiss';
import { useTheme } from '../themes/ThemeProvider';
import { providerLogos } from '../assets';
import { sample, type SampleData } from './sampleData';
import { OverviewPage } from './OverviewPage';
import { FindingsPage } from './FindingsPage';
import { IdentitiesPage } from './IdentitiesPage';
import { ScansPage } from './ScansPage';
import { BulletinsPage } from './BulletinsPage';
import { PortfolioPage } from './PortfolioPage';
import { ClientsPage } from './ClientsPage';
import { MembersPage } from './MembersPage';
import { SettingsPage } from './SettingsPage';
import { ConnectAccountPage } from './ConnectAccountPage';

export type AppPage = 'overview' | 'findings' | 'identities' | 'scans' | 'bulletins' | 'portfolio' | 'clients' | 'members' | 'settings' | 'connect';

export interface DashboardAppProps {
  data?: SampleData;
  /** Controlled page. */
  page?: AppPage;
  defaultPage?: AppPage;
  onPageChange?: (page: AppPage) => void;
}

/**
 * The whole Avistar dashboard as one TSX tree: sidebar, top bar with account switcher, notifications panel,
 * theme toggle and every page. Wire `data` and `onPageChange` to your API and router.
 */
export function DashboardApp({ data = sample, page: controlled, defaultPage = 'overview', onPageChange }: DashboardAppProps) {
  const [inner, setInner] = useState<AppPage>(defaultPage);
  const page = controlled ?? inner;
  const go = useCallback((p: string) => { const next = p as AppPage; if (controlled === undefined) setInner(next); onPageChange?.(next); if (typeof window !== 'undefined') window.scrollTo?.({ top: 0 }); }, [controlled, onPageChange]);
  const { resolvedTheme, toggleTheme } = useTheme();
  const [notifs, setNotifs] = useState(data.notifications);
  const [bellOpen, setBellOpen] = useState(false);
  const [acctOpen, setAcctOpen] = useState(false);
  const [account, setAccount] = useState(data.accounts[0]!);
  const bellRef = useRef<HTMLDivElement>(null);
  const acctRef = useRef<HTMLDivElement>(null);
  useDismiss(bellOpen, [bellRef], () => setBellOpen(false));
  useDismiss(acctOpen, [acctRef], () => setAcctOpen(false));
  const sev = data.severity;
  const sections: NavSection[] = defaultNavSections.map(s => ({ ...s, items: s.items.map(i => i.id === 'findings' ? { ...i, badge: sev.critical + sev.high + sev.medium + sev.low, badgeAlert: true } : i.id === 'bulletins' ? { ...i, badge: '3 new' } : i) }));
  const Page = { overview: OverviewPage, findings: FindingsPage, identities: IdentitiesPage, scans: ScansPage, bulletins: BulletinsPage, portfolio: PortfolioPage, clients: ClientsPage, members: MembersPage, settings: SettingsPage, connect: ConnectAccountPage }[page];
  return (
    <DashboardLayout
      sidebar={{ sections, activeId: page === 'connect' ? 'overview' : page, onNavigate: (it, e) => { e.preventDefault(); go(it.id); }, user: data.user }}
      topBarContext={
        <div ref={acctRef} style={{ position: 'relative', minWidth: 0 }}>
          <AccountSwitcher org={data.org} client={data.client} account={account.name} provider={account.provider} open={acctOpen} onClick={() => setAcctOpen(o => !o)} />
          {acctOpen ? (
            <Menu placement="bottom-start" width="min(340px, 90vw)" aria-label="Accounts" footer={<Button kind="ghost" size="sm" icon="plus" style={{ padding: 0 }} onClick={() => { setAcctOpen(false); go('connect'); }}>Connect account</Button>}>
              {data.accounts.map(a => (
                <MenuItem key={a.id} role="menuitemradio" selected={a.id === account.id} logo={a.provider === 'aws' ? providerLogos.awsDark : providerLogos[a.provider]} sub={a.ref} score={a.score} onClick={() => { setAccount(a); setAcctOpen(false); }}>{a.name}</MenuItem>
              ))}
              <MenuSeparator />
              <MenuItem icon="grid" onClick={() => { setAcctOpen(false); go('portfolio'); }}>All clients</MenuItem>
            </Menu>
          ) : null}
        </div>
      }
      topBarActions={
        <>
          <Button kind="primary" icon="plus" onClick={() => go('connect')}>Connect account</Button>
          <IconButton label={resolvedTheme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'} icon={resolvedTheme === 'dark' ? 'sun' : 'moon'} onClick={toggleTheme} />
          <div ref={bellRef} style={{ position: 'relative' }}>
            <NotificationBell unread={notifs.filter(n => n.unread).length} open={bellOpen} onClick={() => setBellOpen(o => !o)} />
            {bellOpen ? (
              <NotificationsPanel items={notifs} onMarkAllRead={() => setNotifs(n => n.map(x => ({ ...x, unread: false })))}
                onOpen={n => { setNotifs(x => x.map(y => (y.id === n.id ? { ...y, unread: false } : y))); setBellOpen(false); go(n.kind === 'bulletin' ? 'bulletins' : n.kind === 'scan' ? 'scans' : 'findings'); }}
                style={{ position: 'absolute', right: 0, top: 'calc(100% + 8px)', zIndex: 'var(--av-z-dropdown)' as unknown as number, width: 'var(--av-popover-w)' }} />
            ) : null}
          </div>
        </>
      }
    >
      <Page data={data} onNavigate={go} />
    </DashboardLayout>
  );
}
