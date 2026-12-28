import { StrictMode, useEffect, useMemo, useState } from 'react';
import { createRoot } from 'react-dom/client';
import '../src/styles/index.css';
import './showcase.css';
import { ThemeProvider, ToastProvider, useTheme, IconButton, ContentSwitcher, brandMark, CodeSnippet, InlineNotification, DashboardApp, Button, type AppPage } from '@avistar/dashboard-ds';
import type { Section } from './types';
import { foundations } from './sections/foundations';
import { components } from './sections/components';
import { forms } from './sections/forms';
import { overlays } from './sections/overlays';
import { data } from './sections/data';
import { patterns } from './sections/patterns';
import { cards } from './sections/cards';

const SECTIONS: Section[] = [...foundations, ...components, ...forms, ...overlays, ...data, ...patterns.filter(p => p.group === 'Patterns'), ...cards, ...patterns.filter(p => p.group === 'Layouts')];
const GROUPS = ['Foundations', 'Components', 'Forms', 'Overlays', 'Data', 'Patterns', 'Cards & charts', 'Layouts'] as const;
type Width = 'auto' | '820px' | '390px';

function useHash() {
  const [h, setH] = useState(() => window.location.hash.slice(1));
  useEffect(() => { const on = () => setH(window.location.hash.slice(1)); window.addEventListener('hashchange', on); return () => window.removeEventListener('hashchange', on); }, []);
  return h;
}

function GettingStarted() {
  return (
    <div className="sc-body">
      <div className="sc-head">
        <span className="av-eyebrow">Avistar Dashboard DS · v2.3 · React + TypeScript</span>
        <h1>Getting started</h1>
        <p>Typed React components for the Avistar dashboard. Styles, tokens, icons and art are generated from the design system source in <code className="av-code-inline">ds/</code>, so the components render exactly the markup and classes documented at dashboarddesignsystemv2.vercel.app.</p>
      </div>
      <div className="av-tile av-tile--glow-ion" style={{ display: 'flex', flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', gap: 16, justifyContent: 'space-between' }}>
        <span className="av-stack" style={{ gap: 4 }}><span className="av-tile__title">The whole dashboard, in TSX</span><span className="av-tile__text">Overview, Findings, Identities, Scans, Bulletins, All clients, Manage clients, Members, Settings and Connect account, with the sidebar, top bar, account switcher and notifications. Sample data only.</span></span>
        <Button kind="primary" href="#app/overview" iconRight="arrow">Open the dashboard app</Button>
      </div>
      <CodeSnippet variant="multi" code={`import '@avistar/dashboard-ds/styles.css';\nimport { ThemeProvider, ToastProvider, Button } from '@avistar/dashboard-ds';`}>{`// 1. Fonts (index.html)
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;600&display=swap" rel="stylesheet">

// 2. Styles once, at the app root
import '@avistar/dashboard-ds/styles.css';

// 3. Theme + toasts around the app
import { ThemeProvider, ToastProvider, Button } from '@avistar/dashboard-ds';

export function App() {
  return (
    <ThemeProvider defaultTheme="dark" storageKey="av-theme">
      <ToastProvider>
        <Button kind="primary" icon="plus">Connect account</Button>
      </ToastProvider>
    </ThemeProvider>
  );
}`}</CodeSnippet>
      <InlineNotification kind="info" title="Responsive behavior">Breakpoints are container queries on <code className="av-code-inline">.av-root</code> (900px drawer, 640px crumbs, 560px stacking), so components adapt to the space they get. Use the width switch in the top bar to preview any example at tablet or phone width.</InlineNotification>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(220px,1fr))', gap: 12 }}>
        {GROUPS.map(g => (
          <a key={g} href={`#${SECTIONS.find(s => s.group === g)!.id}`} className="av-tile av-tile--clickable" style={{ textDecoration: 'none', color: 'inherit' }}>
            <span className="av-tile__title">{g}</span>
            <span className="av-tile__text">{SECTIONS.filter(s => s.group === g).map(s => s.label).join(' · ')}</span>
          </a>
        ))}
      </div>
    </div>
  );
}

function SectionView({ s, width }: { s: Section; width: Width }) {
  const { resolvedTheme } = useTheme();
  return (
    <div className="sc-body">
      <div className="sc-head">
        <span className="av-eyebrow">{s.group}</span>
        <h1>{s.label}</h1>
        <p>{s.description}</p>
      </div>
      <pre className="sc-code" style={{ borderRadius: 12, border: '1px solid var(--av-border-subtle-00)' }}>{s.imports}</pre>
      {s.examples.map(ex => (
        <section key={ex.name} className="sc-ex" aria-label={ex.name}>
          <div className="sc-ex__head"><b>{ex.name}</b>{ex.note ? <span>{ex.note}</span> : null}</div>
          <div className="sc-ex__stage">
            <div className="sc-ex__frame" style={{ maxWidth: width === 'auto' ? '100%' : width }}>
              <ThemeProvider scope="wrapper" theme={resolvedTheme} style={{ display: 'flex', justifyContent: 'flex-start' }}>
                {ex.render()}
              </ThemeProvider>
            </div>
          </div>
          {ex.code ? <pre className="sc-code">{ex.code}</pre> : null}
        </section>
      ))}
    </div>
  );
}

const APP_PAGES: Array<{ id: AppPage; label: string }> = [
  { id: 'overview', label: 'Overview' }, { id: 'findings', label: 'Findings' }, { id: 'identities', label: 'Identities' }, { id: 'scans', label: 'Scans' },
  { id: 'bulletins', label: 'Bulletins' }, { id: 'portfolio', label: 'All clients' }, { id: 'clients', label: 'Manage clients' }, { id: 'members', label: 'Members' },
  { id: 'settings', label: 'Settings' }, { id: 'connect', label: 'Connect account' },
];

function AppView({ page }: { page: AppPage }) {
  return (
    <>
      <DashboardApp page={page} onPageChange={p => { window.location.hash = `app/${p}`; }} />
      <a href="#" className="av-btn av-btn--secondary av-btn--sm" style={{ position: 'fixed', right: 16, bottom: 16, zIndex: 70, background: 'var(--av-layer-01)' }}>← Components</a>
    </>
  );
}

function Shell() {
  const hash = useHash();
  const { resolvedTheme, toggleTheme } = useTheme();
  const [width, setWidth] = useState<Width>('auto');
  const [navOpen, setNavOpen] = useState(false);
  const current = useMemo(() => SECTIONS.find(s => s.id === hash), [hash]);
  useEffect(() => { window.scrollTo(0, 0); setNavOpen(false); document.title = `${current ? current.label + ' · ' : ''}Avistar Dashboard DS · React`; }, [current]);
  if (hash === 'app' || hash.startsWith('app/')) {
    const p = (hash.split('/')[1] as AppPage) || 'overview';
    return <AppView page={APP_PAGES.some(x => x.id === p) ? p : 'overview'} />;
  }
  return (
    <div className="sc">
      <nav className="sc-nav" data-open={navOpen} aria-label="Sections">
        <div className="sc-brand"><img src={brandMark} alt="" width={26} height={23} /><span><b>Avistar Dashboard DS</b><small>React · v2.3</small></span></div>
        <a href="#" aria-current={!current ? 'page' : undefined}>Getting started</a>
        <h2>Dashboard app</h2>
        {APP_PAGES.map(p => <a key={p.id} href={`#app/${p.id}`}>{p.label}</a>)}
        {GROUPS.map(g => (
          <div key={g}>
            <h2>{g}</h2>
            {SECTIONS.filter(s => s.group === g).map(s => <a key={s.id} href={`#${s.id}`} aria-current={current?.id === s.id ? 'page' : undefined}>{s.label}</a>)}
          </div>
        ))}
      </nav>
      <div className="sc-main">
        <div className="sc-bar">
          <span className="sc-menu-btn"><IconButton label="Sections" icon="list" expanded={navOpen} onClick={() => setNavOpen(o => !o)} /></span>
          <span className="av-eyebrow" style={{ flex: 1 }}>{current ? `${current.group} / ${current.label}` : 'Overview'}</span>
          <ContentSwitcher label="Preview width" variant="sm" value={width} onChange={setWidth} options={[{ value: 'auto', label: 'Desktop' }, { value: '820px', label: 'Tablet' }, { value: '390px', label: 'Mobile' }]} />
          <IconButton label={resolvedTheme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'} icon={resolvedTheme === 'dark' ? 'sun' : 'moon'} onClick={toggleTheme} />
        </div>
        <main id="main">{current ? <SectionView s={current} width={width} /> : <GettingStarted />}</main>
      </div>
    </div>
  );
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ThemeProvider defaultTheme="dark" storageKey="avds-react-theme">
      <ToastProvider>
        <Shell />
      </ToastProvider>
    </ThemeProvider>
  </StrictMode>,
);
