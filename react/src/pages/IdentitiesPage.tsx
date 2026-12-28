import { PageHeader } from '../patterns/PageHeader';
import { Button } from '../components/Button';
import { Tag } from '../components/Tag';
import { GridTable } from '../components/DataTable';
import { MenuButton } from '../components/MenuButton';
import { MenuItem } from '../components/Menu';
import { StatStrip } from '../cards/DashboardCards';
import { DonutBreakdownCard } from '../charts/Breakdown';
import { SeverityStack } from '../charts/Charts';
import { sample } from './sampleData';
import type { PageProps } from './OverviewPage';

/** Identities: found summary, blast radius, riskiest non-human identities, scan history. */
export function IdentitiesPage({ data = sample }: PageProps) {
  const total = data.identityMix.reduce((a, s) => a + s.value, 0);
  return (
    <>
      <PageHeader eyebrow={`${data.client} · ${data.account}`} title="Identities" subtitle="Every human and machine identity, with what it can reach." actions={<><Button icon="download">Export</Button><Button kind="primary" icon="play">Scan identities</Button></>} />
      <DonutBreakdownCard title="Identities found" unit="identities" segments={data.identityMix} />
      <StatStrip items={[
        { label: 'Blast radius', value: '14 accounts', sub: 'reachable from ci-deploy-runner', icon: 'network', tone: 'signal' },
        { label: 'Non-human', value: (total - (data.identityMix[0]?.value ?? 0)).toLocaleString(), sub: `${Math.round(((total - (data.identityMix[0]?.value ?? 0)) / total) * 100)}% of all identities`, icon: 'chip', tone: 'ion' },
        { label: 'Without owner', value: 37, sub: 'assign before the audit', icon: 'member', tone: 'amber' },
      ]} />
      <GridTable label="Riskiest non-human identities" title={<><b style={{ fontSize: 16 }}>Riskiest non-human identities</b><span style={{ fontSize: 13, color: 'var(--av-text-helper)' }}>Sorted by risk, then blast radius</span></>}
        rows={data.identities} rowKey={r => r.id} columns={[
          { key: 'n', header: 'Identity', size: 'minmax(0,2fr)', render: r => <span className="av-nhi__name"><b>{r.name}</b><span>{r.kind} · {r.provider.toUpperCase()}</span></span> },
          { key: 'w', header: 'Why it matters', size: 'minmax(0,2fr)', render: r => <span className="av-nhi__why">{r.why}<span>{r.sub}</span></span> },
          { key: 'r', header: 'Risk', size: 'minmax(0,1fr)', render: r => <Tag variant="severity" severity={r.risk}>{r.risk[0]!.toUpperCase() + r.risk.slice(1)}</Tag> },
          { key: 'u', header: 'Last used', size: 'minmax(0,1fr)', render: r => <span className="av-mono" style={{ fontSize: 12 }}>{r.lastUsed}</span> },
          { key: 'a', header: <span className="av-sr-only">Actions</span>, size: '36px', render: r => <MenuButton iconOnly label={`Actions for ${r.name}`}><MenuItem icon="ext">Open details</MenuItem><MenuItem icon="copy">Copy ARN</MenuItem><MenuItem icon="trash" danger>Revoke access</MenuItem></MenuButton> },
        ]} />
      <GridTable label="Identity scan history" title={<b style={{ fontSize: 16 }}>Scan history</b>} rows={data.scans} rowKey={s => s.id} columns={[
        { key: 'w', header: 'Started', size: 'minmax(0,1.2fr)', render: s => s.when },
        { key: 's', header: 'Status', size: 'minmax(0,1fr)', render: s => <span className={`av-scan-status av-scan-status--${s.status}`}><i aria-hidden="true" />{s.status === 'ok' ? 'Completed' : 'Failed'}</span> },
        { key: 'f', header: 'Findings', size: 'minmax(0,1.6fr)', render: s => Object.keys(s.counts).length ? <SeverityStack counts={s.counts} /> : <span style={{ color: 'var(--av-text-helper)' }}>No results</span> },
      ]} />
    </>
  );
}
