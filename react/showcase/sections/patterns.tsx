import { useState } from 'react';
import {
  Sidebar, defaultNavSections, TopBar, AccountSwitcher, NotificationBell, PageHeader, EmptyState, Button, Link, Search, ContentSwitcher,
  DashboardLayout, ThemeProvider, useTheme, PostureScoreCard, StatStrip, Menu, MenuItem, useDismiss, providerLogos,
} from '@avistar/dashboard-ds';
import { useRef } from 'react';
import type { Section } from '../types';

function SidebarDemo() {
  const [active, setActive] = useState('findings');
  const [collapsed, setCollapsed] = useState(false);
  const sections = defaultNavSections.map(s => ({ ...s, items: s.items.map(i => i.id === 'findings' ? { ...i, badge: 293, badgeAlert: true } : i.id === 'bulletins' ? { ...i, badge: '3 new' } : i) }));
  return (
    <div style={{ height: 640, position: 'relative', display: 'flex', border: '1px solid var(--av-border-subtle-00)', borderRadius: 16, overflow: 'hidden' }}>
      <Sidebar sections={sections} activeId={active} collapsed={collapsed} onCollapsedChange={setCollapsed} onNavigate={(it, e) => { e.preventDefault(); setActive(it.id); }} user={{ name: 'Zalak', email: 'zalak@avistar.ai' }} />
    </div>
  );
}

function SwitcherDemo() {
  const [open, setOpen] = useState(false);
  const [acct, setAcct] = useState('Production Demo');
  const ref = useRef<HTMLDivElement>(null);
  useDismiss(open, [ref], () => setOpen(false));
  return (
    <div style={{ width: '100%', minHeight: 230 }}>
      <TopBar style={{ position: 'relative', borderRadius: 12, border: '1px solid var(--av-border-subtle-00)' }}
        context={<div ref={ref} style={{ position: 'relative', minWidth: 0 }}>
          <AccountSwitcher org="Avistar Demo Org" client="Hydroponic Cloud" account={acct} provider="aws" open={open} onClick={() => setOpen(o => !o)} />
          {open ? <Menu placement="bottom-start" width="min(320px, 90vw)" aria-label="Accounts">
            <MenuItem logo={providerLogos.awsDark} sub="010545334631" score={58} selected={acct === 'Production Demo'} role="menuitemradio" onClick={() => { setAcct('Production Demo'); setOpen(false); }}>Production Demo</MenuItem>
            <MenuItem logo={providerLogos.gcp} sub="alvl-vulnlab-d6a0cd" score={96} selected={acct === 'Northwind Commerce'} role="menuitemradio" onClick={() => { setAcct('Northwind Commerce'); setOpen(false); }}>Northwind Commerce</MenuItem>
          </Menu> : null}
        </div>}
        actions={<><Button kind="primary" icon="plus">Connect account</Button><NotificationBell unread={3} /></>} />
    </div>
  );
}

function LayoutDemo() {
  const { resolvedTheme } = useTheme();
  const [page, setPage] = useState('overview');
  const [width, setWidth] = useState<'100%' | '820px' | '390px'>('100%');
  return (
    <div className="av-stack" style={{ width: '100%' }}>
      <div><ContentSwitcher label="Layout preview width" variant="sm" value={width} onChange={setWidth} options={[{ value: '100%', label: 'Desktop' }, { value: '820px', label: 'Tablet' }, { value: '390px', label: 'Mobile' }]} /></div>
      <div style={{ width, maxWidth: '100%', margin: '0 auto', height: 720, overflow: 'auto', border: '1px solid var(--av-border-subtle-00)', borderRadius: 16, transform: 'translateZ(0)' }}>
        {/* Nested wrapper-scoped provider: its .av-root container drives the layout breakpoints at the preview width. */}
        <ThemeProvider scope="wrapper" theme={resolvedTheme}>
          <DashboardLayout
            sidebar={{ sections: defaultNavSections, activeId: page, onNavigate: (it, e) => { e.preventDefault(); setPage(it.id); }, user: { name: 'Zalak', email: 'zalak@avistar.ai' } }}
            topBarContext={<AccountSwitcher org="Avistar Demo Org" client="Tidewell" account="Production Demo" provider="aws" />}
            topBarActions={<><Button kind="primary" icon="plus">Connect account</Button><NotificationBell unread={2} /></>}
          >
            <PageHeader eyebrow="Tidewell · 2 accounts" title={page[0]!.toUpperCase() + page.slice(1)} subtitle="Last scan finished 2 hours ago." actions={<><Link variant="action" href="#">Schedule scans</Link><Button kind="primary" icon="play">Run scan</Button></>} />
            <StatStrip items={[{ label: 'Last scan', value: '2h ago', sub: '5m 41s · 214 resources', icon: 'blog', tone: 'ion' }, { label: 'New findings', value: '+12', sub: 'since previous scan', icon: 'fix', tone: 'signal' }, { label: 'Resolved', value: '24', sub: 'this week', icon: 'rank', tone: 'success' }]} />
            <PostureScoreCard score={64} delta={6} hint={<>Close the 2 public buckets to reach <b>71</b>.</>} action={<Link variant="action" href="#" style={{ fontSize: 13 }}>Start with this fix</Link>} />
          </DashboardLayout>
        </ThemeProvider>
      </div>
    </div>
  );
}

export const patterns: Section[] = [
  {
    id: 'sidebar', label: 'Sidebar', group: 'Patterns',
    description: 'Mono section heads, 20px duo-tone glyphs, Ion gradient active pill, count badges, user footer and collapse. Use renderLink for your router.',
    imports: "import { Sidebar, defaultNavSections } from '@avistar/dashboard-ds';",
    examples: [{ name: 'Full / collapse (live)', code: "<Sidebar sections={defaultNavSections} activeId=\"findings\" collapsed={collapsed} onCollapsedChange={setCollapsed}\n  renderLink={(props, item) => <RouterLink to={`/${item.id}`} {...props} />} />", render: () => <SidebarDemo /> }],
  },
  {
    id: 'top-bar', label: 'Top bar', group: 'Patterns',
    description: '64px blurred bar: account switcher (chevron flips when open), Connect account CTA and bordered bell with unread dot. Crumbs hide under 640px.',
    imports: "import { TopBar, AccountSwitcher, NotificationBell } from '@avistar/dashboard-ds';",
    examples: [{ name: 'Dashboard (switcher is live)', code: '<TopBar context={<AccountSwitcher org="Avistar Demo Org" client="Hydroponic Cloud" account="Production Demo" provider="aws" />}\n  actions={<><Button kind="primary" icon="plus">Connect account</Button><NotificationBell unread={3} /></>} />', render: () => <SwitcherDemo /> }],
  },
  {
    id: 'page-header', label: 'Page header', group: 'Patterns',
    description: 'Eyebrow, the page h1, subtitle and actions. Actions go full width on phones.',
    imports: "import { PageHeader } from '@avistar/dashboard-ds';",
    examples: [
      { name: 'Overview', code: '<PageHeader eyebrow="Hydroponic Cloud Industries · 3 accounts" title="Overview" subtitle="…"\n  actions={<><Link variant="action" href="/scans">Schedule scans</Link><Button kind="primary" icon="play">Run scan</Button></>} />', render: () => <div style={{ width: '100%' }}><PageHeader eyebrow="Hydroponic Cloud Industries · 3 accounts" title="Overview" subtitle="Last scan finished 2 hours ago. Your posture improved 6 points this week." actions={<><Link variant="action" href="#">Schedule scans</Link><Button kind="primary" icon="play">Run scan</Button></>} /></div> },
      { name: 'With search + switcher', render: () => <div style={{ width: '100%' }}><PageHeader eyebrow="Avistar Demo Org · 10 clients" title="Your clients" actions={<><Search label="Search clients" placeholder="Search clients" style={{ width: 'min(320px,100%)' }} /><ContentSwitcher label="View" options={[{ value: 'c', label: 'Cards', icon: 'grid' }, { value: 'l', label: 'List', icon: 'list' }]} /></>} /></div> },
    ],
  },
  {
    id: 'empty-state', label: 'Empty & error', group: 'Patterns',
    description: 'Empty, error (role="alert") and no-results states with a mascot, plus the full-page "no data yet" layout.',
    imports: "import { EmptyState } from '@avistar/dashboard-ds';",
    examples: [
      { name: 'Empty · error · no results', code: '<EmptyState art="bucket" title="No clouds connected" text="Connect AWS, GCP or Azure…"\n  actions={<Button kind="primary" icon="plus">Connect a cloud</Button>} />', render: () => <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(260px,1fr))', gap: 16, width: '100%' }}><EmptyState art="bucket" title="No clouds connected" text="Connect AWS, GCP or Azure to start mapping machine identities." actions={<Button kind="primary" icon="plus">Connect a cloud</Button>} /><EmptyState variant="error" art="clipboard" title="Couldn't load findings" text="The scanner timed out. Your data is safe, try again." actions={<Button icon="refresh">Retry</Button>} /><EmptyState title={'No clients match "zeta"'} actions={<Button kind="ghost">Clear search</Button>} /></div> },
      { name: 'Page, no data yet', render: () => <div style={{ width: '100%' }}><EmptyState variant="page" art="magnifier" eyebrow="Brightline Labs · No accounts connected" title="No findings yet" text="Findings appear after the first scan. Connect a cloud account and Avistar ranks every misconfiguration by risk." actions={<><Button kind="primary">Connect account</Button><Button>View Production Demo</Button></>} /></div> },
    ],
  },
  {
    id: 'dashboard-layout', label: 'Dashboard layout', group: 'Layouts',
    description: 'App shell: sidebar + sticky top bar + main column. Below 900px (container width) the sidebar becomes a drawer opened from the menu button; below 560px actions stack. Switch the preview width to see it.',
    imports: "import { ThemeProvider, DashboardLayout, defaultNavSections } from '@avistar/dashboard-ds';",
    examples: [{ name: 'Desktop · tablet · mobile', code: "<ThemeProvider storageKey=\"av-theme\">\n  <DashboardLayout sidebar={{ sections: defaultNavSections, activeId: 'overview' }}\n    topBarContext={<AccountSwitcher … />} topBarActions={<NotificationBell unread={2} />}>\n    <PageHeader title=\"Overview\" />\n  </DashboardLayout>\n</ThemeProvider>", render: () => <LayoutDemo /> }],
  },
];
