import { useState } from 'react';
import { PageHeader } from '../patterns/PageHeader';
import { EmptyState } from '../patterns/EmptyState';
import { FilterChip } from '../components/Tag';
import { Icon } from '../icons/Icon';
import { SeverityPill } from '../cards/Card';
import { StatStrip } from '../cards/DashboardCards';
import { sample, type Sev } from './sampleData';
import type { PageProps } from './OverviewPage';

/** Bulletins: KPI strip, filters and advisories that affect your stack. */
export function BulletinsPage({ data = sample }: PageProps) {
  const [only, setOnly] = useState<'all' | 'affects' | Sev>('all');
  const list = data.bulletins.filter(b => only === 'all' || (only === 'affects' ? b.affects > 0 : b.severity === only));
  return (
    <>
      <PageHeader eyebrow="Intel" title="Bulletins" subtitle="Advisories matched against your identities and clouds." />
      <StatStrip items={[{ label: 'New this week', value: 3, sub: '1 critical', icon: 'threat', tone: 'signal' }, { label: 'Affect you', value: data.bulletins.filter(b => b.affects).length, sub: 'matched to your stack', icon: 'shield', tone: 'ion' }, { label: 'Tracked sources', value: 12, sub: 'vendors and research', icon: 'guide', tone: 'none' }]} />
      <div className="av-row" style={{ gap: 6 }} role="group" aria-label="Filter bulletins">
        {(['all', 'affects', 'critical', 'high', 'medium'] as const).map(f => <FilterChip key={f} selected={only === f} onSelectedChange={() => setOnly(f)}>{f === 'all' ? 'All' : f === 'affects' ? 'Affects me' : f[0]!.toUpperCase() + f.slice(1)}</FilterChip>)}
      </div>
      <div className="av-gtable">
        {list.length === 0 ? <div style={{ padding: 20 }}><EmptyState title="No bulletins match" /></div> : list.map(b => (
          <article key={b.id} className="av-bul">
            <SeverityPill severity={b.severity} />
            <div className="av-bul__body">
              <span className="av-bul__t">{b.title}</span>
              <span className="av-bul__meta"><span className="av-bul__cve">{b.cve}</span><span>{b.source}</span><span>{b.when}</span>{b.affects ? <span className="av-affects"><Icon name="alert" size={12} />Affects {b.affects} identit{b.affects > 1 ? 'ies' : 'y'}</span> : null}</span>
            </div>
            <a className="av-ext-btn" href="#" aria-label={`Open ${b.cve}`} onClick={e => e.preventDefault()}><Icon name="ext" size={16} /></a>
          </article>
        ))}
      </div>
    </>
  );
}
