import { type AnchorHTMLAttributes, type MouseEvent, type ReactNode } from 'react';
import { cx } from '../utils/cx';
import { Icon } from '../icons/Icon';
import { brandMark } from '../assets';
import { NavGlyph } from './NavGlyph';
import type { NavGlyphName } from './navGlyphs';
import { Avatar } from '../components/Avatar';

export interface NavItem {
  id: string;
  label: string;
  /** Built-in glyph, or your own icon element. */
  glyph?: NavGlyphName | ReactNode;
  href?: string;
  /** Count badge. `alert` renders it in the Signal style (e.g. open findings). */
  badge?: ReactNode;
  badgeAlert?: boolean;
}

export interface NavSection { id: string; heading?: string; items: ReadonlyArray<NavItem> }

export interface SidebarProps {
  sections: ReadonlyArray<NavSection>;
  /** id of the current page (aria-current). */
  activeId?: string;
  /** Called on item click. Call `event.preventDefault()` for client-side routing. */
  onNavigate?: (item: NavItem, event: MouseEvent<HTMLAnchorElement>) => void;
  collapsed?: boolean;
  onCollapsedChange?: (collapsed: boolean) => void;
  user?: { name: string; email?: string };
  /** Replace the footer entirely. */
  footer?: ReactNode;
  /** Render a custom link (e.g. your router's Link). */
  renderLink?: (props: AnchorHTMLAttributes<HTMLAnchorElement> & { children: ReactNode }, item: NavItem) => ReactNode;
  /** Mobile drawer mode (used by DashboardLayout under 900px). */
  drawer?: boolean;
  open?: boolean;
  id?: string;
  className?: string;
}

/**
 * Sidebar navigation: mono section heads, 20px duo-tone glyphs, Ion gradient active pill,
 * count badges and a user footer with collapse. Wordmark swaps to ink in light theme.
 */
export function Sidebar({ sections, activeId, onNavigate, collapsed, onCollapsedChange, user, footer, renderLink, drawer, open, id, className }: SidebarProps) {
  return (
    <aside id={id} className={cx('av-sidebar', collapsed && 'av-sidebar--collapsed', drawer && 'av-sidebar--drawer', className)} data-open={drawer || open !== undefined ? String(Boolean(open)) : undefined} aria-label="Main">
      <div className="av-sidebar__brand">
        <img src={brandMark} alt="Avistar" width={28} height={25} />
        <span className="av-wordmark" aria-hidden="true" />
      </div>
      <nav className="av-sidebar__nav" aria-label="Main navigation">
        {sections.map(s => (
          <div key={s.id} role="group" aria-label={s.heading} style={{ display: 'contents' }}>
            {s.heading ? <span className="av-sidebar__head">{s.heading}</span> : null}
            {s.items.map(it => {
              const current = it.id === activeId;
              const glyph = typeof it.glyph === 'string' ? <NavGlyph name={it.glyph as NavGlyphName} /> : it.glyph;
              const children = (
                <>
                  {glyph}
                  <span className="av-nav-item__label">{it.label}</span>
                  {it.badge !== undefined ? <span className={cx('av-nav-item__badge', it.badgeAlert && 'av-nav-item__badge--alert')}>{it.badge}</span> : null}
                </>
              );
              const props: AnchorHTMLAttributes<HTMLAnchorElement> & { children: ReactNode } = {
                className: 'av-nav-item',
                href: it.href ?? '#',
                'aria-current': current ? 'page' : undefined,
                title: collapsed ? it.label : undefined,
                onClick: e => onNavigate?.(it, e),
                children,
              };
              return <span key={it.id} style={{ display: 'contents' }}>{renderLink ? renderLink(props, it) : <a {...props} />}</span>;
            })}
          </div>
        ))}
      </nav>
      {footer ?? (
        <div className="av-sidebar__foot">
          {user ? (
            <div className="av-user">
              <Avatar name={user.name} />
              <span className="av-user__text"><span className="av-user__name">{user.name}</span>{user.email ? <span className="av-user__mail">{user.email}</span> : null}</span>
            </div>
          ) : null}
          {onCollapsedChange ? (
            <button type="button" className="av-sidebar__action" aria-expanded={!collapsed} onClick={() => onCollapsedChange(!collapsed)} aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}>
              <Icon name="collapse" size={18} strokeWidth={1.6} style={collapsed ? { transform: 'scaleX(-1)' } : undefined} />
              <span className="av-nav-item__label">{collapsed ? 'Expand' : 'Collapse'}</span>
            </button>
          ) : null}
        </div>
      )}
    </aside>
  );
}

/** The default Avistar dashboard navigation (Organization · Client · Intel · Workspace). */
export const defaultNavSections: ReadonlyArray<NavSection> = [
  { id: 'org', heading: 'Organization', items: [
    { id: 'portfolio', label: 'All clients', glyph: 'portfolio' },
    { id: 'clients', label: 'Manage clients', glyph: 'clients' },
    { id: 'members', label: 'Members', glyph: 'members' },
  ] },
  { id: 'client', heading: 'Client', items: [
    { id: 'overview', label: 'Overview', glyph: 'overview' },
    { id: 'findings', label: 'Findings', glyph: 'findings' },
    { id: 'identities', label: 'Identities', glyph: 'identities' },
    { id: 'scans', label: 'Scans', glyph: 'scans' },
  ] },
  { id: 'intel', heading: 'Intel', items: [{ id: 'bulletins', label: 'Bulletins', glyph: 'bulletins' }] },
  { id: 'workspace', heading: 'Workspace', items: [{ id: 'settings', label: 'Settings', glyph: 'settings' }] },
];
