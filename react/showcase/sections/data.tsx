import { useState, type Key } from 'react';
import {
  DataTable, TableIdentity, GridTable, Tag, Button, Search, ContainedList, ContainedListItem, NavGlyph, StructuredList, StructuredTable, Pagination, LoadMore,
  MenuButton, MenuItem, SeverityStack, Avatar, EmptyState, type DataTableColumn,
} from '@avistar/dashboard-ds';
import type { Section } from '../types';

interface Identity { id: string; name: string; arn: string; provider: 'aws' | 'gcp' | 'azure'; risk: 'critical' | 'high' | 'medium' | 'low'; lastUsedMin: number; lastUsed: string }
const RANK = { critical: 4, high: 3, medium: 2, low: 1 } as const;
const IDS: Identity[] = [
  { id: 'ci', name: 'ci-deploy-runner', arn: 'arn:aws:iam::0105:role/ci', provider: 'aws', risk: 'critical', lastUsedMin: 2, lastUsed: '2m ago' },
  { id: 'bill', name: 'svc-billing-writer', arn: 'arn:aws:iam::0105:role/billing', provider: 'aws', risk: 'high', lastUsedMin: 60, lastUsed: '1h ago' },
  { id: 'gke', name: 'gke-node-sa', arn: 'node@prod.iam.gserviceaccount.com', provider: 'gcp', risk: 'medium', lastUsedMin: 180, lastUsed: '3h ago' },
  { id: 'bak', name: 'backup-agent', arn: 'sp-7f2c-backup', provider: 'azure', risk: 'low', lastUsedMin: 1440, lastUsed: '1d ago' },
];
const columns: DataTableColumn<Identity, 'name' | 'provider' | 'risk' | 'lastUsed'>[] = [
  { key: 'name', header: 'Identity', sortable: true, render: r => <TableIdentity name={r.name} id={r.arn} /> },
  { key: 'provider', header: 'Provider', render: r => <Tag variant="provider" provider={r.provider} mono /> },
  { key: 'risk', header: 'Risk', sortable: true, sortValue: r => RANK[r.risk], render: r => <Tag variant="severity" severity={r.risk}>{r.risk[0]!.toUpperCase() + r.risk.slice(1)}</Tag> },
  { key: 'lastUsed', header: 'Last used', numeric: true, sortable: true, sortValue: r => r.lastUsedMin },
];

function SelectableTable() {
  const [sel, setSel] = useState<Key[]>(['bill']);
  const [q, setQ] = useState('');
  const rows = IDS.filter(r => r.name.includes(q));
  return (
    <div style={{ width: '100%' }}>
      <DataTable caption="Machine identities" columns={columns} rows={rows} rowKey={r => r.id} selectable selected={sel} onSelectedChange={setSel} rowLabel={r => `Select ${r.name}`}
        toolbar={{ title: 'Machine identities', count: 48, actions: <><Search label="Search identities" variant="field" size="sm" placeholder="Search identities" onChange={setQ} style={{ width: 'min(220px,100%)' }} /><Button size="sm" icon="filter">Filter</Button></> }}
        batchActions={(keys, clear) => <><Button size="sm">Assign owner</Button><Button kind="danger" size="sm">Revoke {keys.length}</Button><Button kind="ghost" size="sm" style={{ marginLeft: 'auto' }} onClick={clear}>Clear</Button></>}
        empty={<EmptyState title={`No identities match "${q}"`} actions={<Button kind="ghost" onClick={() => setQ('')}>Clear search</Button>} />} />
    </div>
  );
}

function PagerDemo() {
  const [p, setP] = useState(1);
  const [size, setSize] = useState(25);
  return <div className="av-stack" style={{ width: '100%', gap: 20 }}><Pagination page={p} pageSize={size} total={293} onPageChange={setP} /><Pagination page={p} pageSize={size} total={293} onPageChange={setP} pageSizes={[25, 50, 100]} onPageSizeChange={s => { setSize(s); setP(1); }} /><Pagination variant="simple" page={p} pageSize={size} total={293} onPageChange={setP} /><LoadMore onClick={() => {}}>Show 25 more</LoadMore></div>;
}

interface Member { email: string; role: 'Owner' | 'Admin' | 'Analyst'; joined: string; you?: boolean }
const MEMBERS: Member[] = [
  { email: 'zalak@avistar.ai', role: 'Owner', joined: 'Jan 4, 2026', you: true },
  { email: 'maya@avistar.ai', role: 'Admin', joined: 'Feb 11, 2026' },
  { email: 'priya@avistar.ai', role: 'Analyst', joined: 'Oct 12, 2026' },
];
interface Scan { id: string; when: string; status: 'ok' | 'run' | 'fail'; counts: { critical?: number; high?: number; medium?: number; low?: number } }
const SCANS: Scan[] = [
  { id: 's1', when: 'Oct 13, 3:33 PM', status: 'ok', counts: { critical: 5, high: 64, medium: 133, low: 91 } },
  { id: 's2', when: 'Oct 13, 9:30 AM', status: 'run', counts: { critical: 3, high: 40, medium: 70 } },
  { id: 's3', when: 'Oct 12, 9:30 PM', status: 'fail', counts: {} },
];

export const data: Section[] = [
  {
    id: 'data-table', label: 'Data table', group: 'Data',
    description: 'Typed table: sortable headers with aria-sort, row selection with select-all (indeterminate), batch actions bar, toolbar, compact density, dashed intro style, empty state and horizontal scroll.',
    imports: "import { DataTable, TableIdentity, type DataTableColumn } from '@avistar/dashboard-ds';",
    examples: [
      { name: 'Sortable (click headers)', code: "const columns: DataTableColumn<Identity>[] = [\n  { key: 'name', header: 'Identity', sortable: true, render: r => <TableIdentity name={r.name} id={r.arn} /> },\n  { key: 'lastUsed', header: 'Last used', numeric: true },\n];\n<DataTable caption=\"Identities\" columns={columns} rows={rows} rowKey={r => r.id} />", render: () => <div style={{ width: '100%' }}><DataTable caption="Identities" columns={columns} rows={IDS} rowKey={r => r.id} defaultSort={{ key: 'risk', direction: 'descending' }} /></div> },
      { name: 'Toolbar + selection + batch actions (live search)', render: () => <SelectableTable /> },
      { name: 'Compact · dashed', render: () => <div className="av-stack" style={{ width: '100%' }}><DataTable compact caption="Compact" columns={columns} rows={IDS} rowKey={r => r.id} /><DataTable dashed caption="Clients" columns={columns.slice(0, 2)} rows={IDS.slice(0, 2)} rowKey={r => r.id} /></div> },
    ],
  },
  {
    id: 'grid-table', label: 'Grid table (v2)', group: 'Data',
    description: 'Grid-row tables used on Scans, Identities, Bulletins, Manage clients and Members: card with weave, mono uppercase header, horizontal scroll under 600px. Rows can be buttons.',
    imports: "import { GridTable, SeverityStack } from '@avistar/dashboard-ds';",
    examples: [
      { name: 'Members', code: "<GridTable label=\"Members\" rows={members} rowKey={m => m.email} rowPadding=\"12px 20px\"\n  columns={[{ key: 'm', header: 'Member', size: 'minmax(0,2fr)', render: m => … }]} />", render: () => <div style={{ width: '100%' }}><GridTable label="Members" rows={MEMBERS} rowKey={m => m.email} rowPadding="12px 20px" columns={[
        { key: 'm', header: 'Member', size: 'minmax(0,2fr)', render: m => <span className="av-who"><Avatar name={m.email[0]!.toUpperCase()} size="md" color="var(--av-text-secondary)" /><span style={{ fontSize: 14, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{m.email}</span>{m.you ? <span className="av-you">You</span> : null}</span> },
        { key: 'r', header: 'Role', size: 'minmax(0,1fr)', render: m => <span className={`av-role av-role--${m.role.toLowerCase()}`}>{m.role}</span> },
        { key: 'j', header: 'Joined', size: 'minmax(0,1fr)', render: m => <span style={{ fontSize: 13, color: 'var(--av-text-tertiary)' }}>{m.joined}</span> },
        { key: 'a', header: <span className="av-sr-only">Actions</span>, size: '36px', render: m => <MenuButton iconOnly label={`Actions for ${m.email}`}><MenuItem>Change role</MenuItem><MenuItem danger>Remove</MenuItem></MenuButton> },
      ]} /></div> },
      { name: 'Scan history (clickable rows)', render: () => <div style={{ width: '100%' }}><GridTable label="Scan history" title={<><b style={{ fontSize: 16 }}>Scan history</b><span style={{ fontSize: 13, color: 'var(--av-text-helper)' }}>Last 3 scans</span></>} rows={SCANS} rowKey={s => s.id} onRowClick={() => {}} columns={[
        { key: 'w', header: 'Started', size: 'minmax(0,1.2fr)', render: s => <span style={{ fontSize: 14 }}>{s.when}</span> },
        { key: 's', header: 'Status', size: 'minmax(0,1fr)', render: s => <span className={`av-scan-status av-scan-status--${s.status}`}><i aria-hidden="true" />{s.status === 'ok' ? 'Completed' : s.status === 'run' ? 'Running' : 'Failed'}</span> },
        { key: 'f', header: 'Findings', size: 'minmax(0,1.5fr)', render: s => Object.keys(s.counts).length ? <SeverityStack counts={s.counts} /> : <span style={{ color: 'var(--av-text-helper)' }}>—</span> },
      ]} /></div> },
    ],
  },
  {
    id: 'contained-list', label: 'Contained list', group: 'Data',
    description: 'Bordered list with heading, count, search slot and interactive rows (Enter / Space activate).',
    imports: "import { ContainedList, ContainedListItem } from '@avistar/dashboard-ds';",
    examples: [{ name: 'Simple · icons · interactive · actions', code: '<ContainedList title="Members" count={3}>\n  <ContainedListItem>Zalak Patel</ContainedListItem>\n</ContainedList>', render: () => <div className="av-row" style={{ alignItems: 'flex-start', gap: 20 }}><div style={{ width: 300 }}><ContainedList title="Members" count={3}><ContainedListItem>Zalak Patel</ContainedListItem><ContainedListItem>Arjun Kapoor</ContainedListItem><ContainedListItem>Maya Ross</ContainedListItem></ContainedList></div><div style={{ width: 320 }}><ContainedList><ContainedListItem icon={<NavGlyph name="identities" />} title="Vault · secrets" description="1,028 tracked" onActivate={() => {}} /><ContainedListItem icon={<NavGlyph name="clients" />} title="GCP · Analytics" description="3 projects" onActivate={() => {}} /></ContainedList></div><div style={{ width: 380 }}><ContainedList title="Connected accounts" action={<Button size="sm" icon="plus">Connect</Button>} search={<Search label="Filter accounts" variant="field" size="sm" placeholder="Filter accounts" />}><ContainedListItem title="Production Demo Account" description="010545334631" monoDescription end={<><Tag variant="severity" severity="low">Healthy</Tag><MenuButton iconOnly label="Account actions"><MenuItem>Rescan</MenuItem></MenuButton></>} /></ContainedList></div></div> }],
  },
  {
    id: 'structured-list', label: 'Structured list', group: 'Data',
    description: 'Key / value details as a description list, and a three-column variant with a header.',
    imports: "import { StructuredList, StructuredTable } from '@avistar/dashboard-ds';",
    examples: [{ name: 'Key / value · condensed · with header', code: "<StructuredList rows={[{ key: 'p', label: 'Provider', value: 'AWS' }]} />", render: () => <div className="av-row" style={{ alignItems: 'flex-start', gap: 24 }}><div style={{ width: 320 }}><StructuredList rows={[{ key: 'p', label: 'Provider', value: 'AWS' }, { key: 'o', label: 'Owner', value: 'Platform team' }, { key: 'a', label: 'ARN', value: 'arn:aws:iam::0105:role/ci', mono: true }]} /></div><div style={{ width: 260 }}><StructuredList condensed rows={[{ key: 'r', label: 'Region', value: 'us-east-1' }, { key: 'n', label: 'Resources', value: '214' }]} /></div><div style={{ width: 420 }}><StructuredTable label="Policies" headers={['Policy', 'Type', 'Attached']} rows={[{ key: '1', cells: ['SecurityAudit', 'AWS managed', '2y ago'] }, { key: '2', cells: ['ci-deploy-inline', 'Inline', '14d ago'] }]} /></div></div> }],
  },
  {
    id: 'pagination', label: 'Pagination', group: 'Data',
    description: 'Numbered with ellipses and range text, rows-per-page, simple Previous / Next and load more.',
    imports: "import { Pagination, LoadMore } from '@avistar/dashboard-ds';",
    examples: [{ name: 'All variants (live)', code: '<Pagination page={page} pageSize={25} total={293} onPageChange={setPage} />', render: () => <PagerDemo /> }],
  },
];
