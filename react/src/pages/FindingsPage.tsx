import { useMemo, useState } from 'react';
import { PageHeader } from '../patterns/PageHeader';
import { EmptyState } from '../patterns/EmptyState';
import { Button } from '../components/Button';
import { Tabs } from '../components/Tabs';
import { Tag, FilterChip } from '../components/Tag';
import { Search } from '../components/Search';
import { Dropdown } from '../components/Dropdown';
import { Accordion, AccordionItem } from '../components/Accordion';
import { CodeSnippet } from '../components/CodeSnippet';
import { InlineNotification } from '../components/Notification';
import { useOptionalToast } from '../components/Notification';
import { Card, CardHeader } from '../cards/Card';
import { SeverityRows, SEVERITY_COLORS } from '../charts/Charts';
import { sample, type Sev } from './sampleData';
import type { PageProps } from './OverviewPage';

/** Findings: tabs, severity summary as filter, toolbar, resources with expandable findings and fix commands. */
export function FindingsPage({ data = sample }: PageProps) {
  const [tab, setTab] = useState('open');
  const [q, setQ] = useState('');
  const [sevFilter, setSevFilter] = useState<Set<Sev>>(new Set());
  const [provider, setProvider] = useState('all');
  const ctx = useOptionalToast();
  const rows = useMemo(() => data.findings.map(r => ({ ...r, items: r.items.filter(i => (!sevFilter.size || sevFilter.has(i.severity)) && (r.resource + i.title).toLowerCase().includes(q.toLowerCase())) })).filter(r => r.items.length), [data.findings, sevFilter, q]);
  const toggle = (s: Sev) => setSevFilter(prev => { const n = new Set(prev); if (n.has(s)) n.delete(s); else n.add(s); return n; });
  const sev = data.severity;
  return (
    <>
      <PageHeader eyebrow={`${data.client} · ${data.account}`} title="Findings" subtitle="Every misconfiguration, ranked by risk." actions={<><Button icon="download">Export CSV</Button><Button kind="primary" icon="refresh">Rescan</Button></>} />
      <Tabs label="Finding state" value={tab} onChange={setTab} items={[{ value: 'open', label: 'Open', count: sev.critical + sev.high + sev.medium + sev.low }, { value: 'resolved', label: 'Resolved', count: '1,204' }, { value: 'ignored', label: 'Ignored', count: 12 }]} />
      <InlineNotification kind="warning" title="1 of 3 accounts not scanned" action={<Button size="sm" style={{ alignSelf: 'center' }}>Fix permissions</Button>}>Staging is missing permissions, so its findings are not shown.</InlineNotification>
      <Card glow="signal" weave="tr">
        <CardHeader icon="fix" title="Summary" subtitle="Pick a severity to filter the list" />
        <SeverityRows rows={(['critical', 'high', 'medium', 'low'] as const).map(k => ({ key: k, label: k[0]!.toUpperCase() + k.slice(1), count: sev[k], color: SEVERITY_COLORS[k] }))} onSelect={k => toggle(k as Sev)} />
      </Card>
      <div className="av-table-toolbar" style={{ padding: 0 }}>
        <div className="av-row" style={{ gap: 8, flex: 1 }}>
          <Search label="Search findings" variant="field" size="sm" placeholder="Search resources and findings" value={q} onChange={setQ} style={{ width: 'min(320px,100%)' }} />
          <Dropdown inline prefix="Provider:" ariaLabel="Provider" value={provider} onChange={setProvider} options={[{ value: 'all', label: 'All' }, { value: 'aws', label: 'AWS' }, { value: 'gcp', label: 'GCP' }]} />
        </div>
        <div className="av-row" style={{ gap: 6 }}>
          {(['critical', 'high', 'medium', 'low'] as const).map(s => <FilterChip key={s} selected={sevFilter.has(s)} onSelectedChange={() => toggle(s)}>{s[0]!.toUpperCase() + s.slice(1)}</FilterChip>)}
        </div>
      </div>
      {tab !== 'open' ? <EmptyState art="clipboard" title={`No ${tab} findings in the sample`} text="Connect your API to load them." /> : rows.length === 0 ? (
        <EmptyState title={`No findings match "${q}"`} actions={<Button kind="ghost" onClick={() => { setQ(''); setSevFilter(new Set()); }}>Clear filters</Button>} />
      ) : (
        <Accordion variant="contained">
          {rows.map(r => (
            <AccordionItem key={r.id} open={r.id === 'r1'} title={<span className="av-row" style={{ gap: 10 }}><b style={{ fontWeight: 500 }}>{r.resource}</b><span className="av-table__id">{r.type} · {r.region}</span>{r.items.map(i => <Tag key={i.id} variant="severity" severity={i.severity}>{i.severity}</Tag>)}</span>} meta={`${r.items.length} finding${r.items.length > 1 ? 's' : ''}`}>
              <div className="av-stack" style={{ gap: 16 }}>
                {r.items.map(i => (
                  <div key={i.id} className="av-stack" style={{ gap: 8 }}>
                    <div className="av-row" style={{ justifyContent: 'space-between' }}>
                      <span className="av-row" style={{ gap: 8 }}><Tag variant="severity" severity={i.severity}>{i.severity[0]!.toUpperCase() + i.severity.slice(1)}</Tag><b style={{ fontWeight: 500 }}>{i.title}</b></span>
                      <span className="av-row" style={{ gap: 8 }}><Button size="sm" kind="ghost">Ignore</Button><Button size="sm" kind="primary" onClick={() => ctx?.show('Marked as fixed', { kind: 'success' })}>Mark fixed</Button></span>
                    </div>
                    <CodeSnippet onCopy={() => ctx?.show('Command copied', { kind: 'success' })}>{i.fix}</CodeSnippet>
                  </div>
                ))}
              </div>
            </AccordionItem>
          ))}
        </Accordion>
      )}
    </>
  );
}
