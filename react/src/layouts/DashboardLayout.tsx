import { useEffect, useId, useState, type ReactNode } from 'react';
import { cx } from '../utils/cx';
import { Sidebar, type SidebarProps } from '../patterns/Sidebar';
import { TopBar } from '../patterns/TopBar';

export interface DashboardLayoutProps {
  /** Sidebar config. `collapsed` is managed here unless you pass it. */
  sidebar: Omit<SidebarProps, 'drawer' | 'open' | 'id'>;
  /** Top bar context slot (AccountSwitcher). */
  topBarContext?: ReactNode;
  /** Top bar actions (Connect account, bell). */
  topBarActions?: ReactNode;
  /** Page content. Rendered inside <main class="av-main">. */
  children: ReactNode;
  /** Start with the sidebar collapsed (desktop). */
  defaultCollapsed?: boolean;
  className?: string;
}

/**
 * App shell: sidebar + sticky top bar + main column (`.av-shell`).
 * Under 900px (container width) the sidebar becomes a drawer opened from the top bar menu button.
 * Must sit inside ThemeProvider (the `.av-root` container drives the breakpoints).
 */
export function DashboardLayout({ sidebar, topBarContext, topBarActions, children, defaultCollapsed = false, className }: DashboardLayoutProps) {
  const [collapsedInner, setCollapsedInner] = useState(defaultCollapsed);
  const collapsed = sidebar.collapsed ?? collapsedInner;
  const [drawerOpen, setDrawerOpen] = useState(false);
  const navId = useId();

  useEffect(() => {
    if (!drawerOpen) return;
    const k = (e: KeyboardEvent) => { if (e.key === 'Escape') setDrawerOpen(false); };
    document.addEventListener('keydown', k);
    return () => document.removeEventListener('keydown', k);
  }, [drawerOpen]);

  return (
    <div className={cx('av-shell', collapsed && 'av-shell--collapsed', className)}>
      <Sidebar
        {...sidebar}
        id={navId}
        collapsed={collapsed}
        open={drawerOpen}
        onCollapsedChange={c => { setCollapsedInner(c); sidebar.onCollapsedChange?.(c); }}
        onNavigate={(item, e) => { setDrawerOpen(false); sidebar.onNavigate?.(item, e); }}
      />
      {drawerOpen ? <div className="av-drawer-scrim" onClick={() => setDrawerOpen(false)} aria-hidden="true" /> : null}
      <div className="av-shell__body">
        <TopBar context={topBarContext} actions={topBarActions} onMenuClick={() => setDrawerOpen(o => !o)} menuExpanded={drawerOpen} menuControls={navId} />
        <main className="av-main" id="main">{children}</main>
      </div>
    </div>
  );
}
