import type * as React from 'react';
import { useState, type ReactNode } from 'react';
import { cx } from '../utils/cx';
import { icons3d, mascots, type Icon3dName } from '../assets';

export interface NotificationEntry {
  id: string;
  kind: 'critical' | 'high' | 'medium' | 'low' | 'scan' | 'bulletin';
  icon?: Icon3dName;
  title: ReactNode;
  text?: ReactNode;
  when: ReactNode;
  unread?: boolean;
}

export interface NotificationsPanelProps {
  items: ReadonlyArray<NotificationEntry>;
  onMarkAllRead?: () => void;
  onOpen?: (item: NotificationEntry) => void;
  className?: string;
  style?: React.CSSProperties;
}

const TAG: Record<NotificationEntry['kind'], string> = { critical: 'Critical', high: 'High', medium: 'Medium', low: 'Low', scan: 'Scan', bulletin: 'Bulletin' };

/** Notifications panel opened from the bell (`.av-notif`): All / Unread / Critical tabs, unread dots, empty state. */
export function NotificationsPanel({ items, onMarkAllRead, onOpen, className, style }: NotificationsPanelProps) {
  const [tab, setTab] = useState<'all' | 'unread' | 'critical'>('all');
  const unread = items.filter(i => i.unread).length;
  const list = items.filter(i => tab === 'all' || (tab === 'unread' ? i.unread : i.kind === 'critical'));
  return (
    <div className={cx('av-notif', className)} role="dialog" aria-label="Notifications" style={style}>
      <div className="av-notif__head">
        <span className="av-notif__title">Notifications{unread ? <span className="av-notif__new">{unread} new</span> : null}</span>
        <button type="button" className="av-notif__readall" onClick={onMarkAllRead} disabled={!unread}>Mark all as read</button>
      </div>
      <div className="av-notif__tabs" role="group" aria-label="Filter notifications">
        {(['all', 'unread', 'critical'] as const).map(t => <button key={t} type="button" aria-pressed={tab === t} onClick={() => setTab(t)}>{t[0]!.toUpperCase() + t.slice(1)}</button>)}
      </div>
      <div className="av-notif__list">
        {list.length === 0 ? (
          <div className="av-notif__empty">
            <span className="av-mascot av-mascot--xl" style={{ backgroundImage: `url(${mascots.shield})` }} aria-hidden="true" />
            <span className="av-notif__empty-t">You're all caught up</span>
            <span className="av-notif__empty-s">New findings and scan results will show here.</span>
          </div>
        ) : list.map(i => (
          <button key={i.id} type="button" className={cx('av-notif-item', i.unread && 'av-notif-item--unread')} onClick={() => onOpen?.(i)}>
            {i.icon ? <img className="av-i3 av-i3--md" src={icons3d[i.icon]} alt="" /> : null}
            <span className="av-notif-item__body">
              <span className="av-notif-item__meta"><span className={`av-notif-item__tag av-notif-item__tag--${i.kind}`}>{TAG[i.kind]}</span><span className="av-notif-item__time">{i.when}</span></span>
              <span className="av-notif-item__title">{i.title}</span>
              {i.text ? <span className="av-notif-item__sub">{i.text}</span> : null}
            </span>
            <span className="av-notif-item__dot" aria-hidden="true" />
            {i.unread ? <span className="av-sr-only"> (unread)</span> : null}
          </button>
        ))}
      </div>
    </div>
  );
}
