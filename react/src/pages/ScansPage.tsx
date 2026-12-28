import { useState } from 'react';
import { PageHeader } from '../patterns/PageHeader';
import { Button } from '../components/Button';
import { Checkbox } from '../components/Checkbox';
import { ContentSwitcher } from '../components/ContentSwitcher';
import { GridTable } from '../components/DataTable';
import { SidePanel } from '../components/Modal';
import { useOptionalToast } from '../components/Notification';
import { ProcessingState } from '../components/Progress';
import { RingSummaryCard, StatStrip } from '../cards/DashboardCards';
import { SeverityStack } from '../charts/Charts';
import { sample } from './sampleData';
import type { PageProps } from './OverviewPage';

const SCANNERS = ['IAM · users, roles, keys, MFA', 'S3 · bucket ACLs, policies, versioning', 'Transmission · TLS and encryption in transit', 'Logging · CloudTrail and access logs', 'Security groups · open ports and ingress'];

/** Scans: KPI strip, findings by scanner, history and the Run scan side panel. */
export function ScansPage({ data = sample }: PageProps) {
  const [open, setOpen] = useState(false);
  const [picked, setPicked] = useState<Set<number>>(new Set([0, 1, 2, 4]));
  const [running, setRunning] = useState(false);
  const toast = useOptionalToast();
  return (
    <>
      <PageHeader eyebrow={`${data.client} · ${data.account}`} title="Scans" subtitle="Every 6 hours by default." actions={<><Button icon="calendar">Schedule</Button><Button kind="primary" icon="play" onClick={() => setOpen(true)}>Run scan</Button></>} />
      {running ? <ProcessingState label={`Scanning ${data.account}`} time="6.1s" meta={`${picked.size} scanners`} /> : null}
      <StatStrip items={[{ label: 'Last scan', value: '2h ago', sub: '5m 41s · 214 resources', icon: 'blog', tone: 'ion' }, { label: 'New findings', value: '+12', sub: 'since previous scan', icon: 'fix', tone: 'signal' }, { label: 'Resolved', value: 24, sub: 'this week', icon: 'rank', tone: 'success' }]} />
      <RingSummaryCard icon="blog" title="Findings by scanner" subtitle="Latest sweep · Oct 13, 3:33 PM" centerLabel="findings" segments={data.scanners} />
      <GridTable label="Scan history" title={<b style={{ fontSize: 16 }}>Scan history</b>} rows={data.scans} rowKey={s => s.id} onRowClick={() => {}} columns={[
        { key: 'w', header: 'Started', size: 'minmax(0,1.2fr)', render: s => s.when },
        { key: 't', header: 'Duration', size: 'minmax(0,0.8fr)', render: s => <span className="av-mono" style={{ fontSize: 12 }}>{s.took}</span> },
        { key: 's', header: 'Status', size: 'minmax(0,1fr)', render: s => <span className={`av-scan-status av-scan-status--${s.status}`}><i aria-hidden="true" />{s.status === 'ok' ? 'Completed' : 'Failed'}</span> },
        { key: 'f', header: 'Findings', size: 'minmax(0,1.6fr)', render: s => Object.keys(s.counts).length ? <SeverityStack counts={s.counts} /> : <span style={{ color: 'var(--av-text-helper)' }}>Role could not be assumed</span> },
      ]} />
      <SidePanel open={open} onClose={() => setOpen(false)} title="Run a scan" description={`Pick scanners for ${data.account}. Takes about 6 minutes.`}
        footer={<><Button onClick={() => setOpen(false)}>Cancel</Button><Button kind="primary" disabled={!picked.size} onClick={() => { setOpen(false); setRunning(true); toast?.show('Scan started'); setTimeout(() => setRunning(false), 6000); }}>Run {picked.size} scanners</Button></>}>
        <ContentSwitcher label="Scan type" options={[{ value: 'v', label: 'Vulnerability' }, { value: 'i', label: 'Identity' }]} />
        {SCANNERS.map((s, i) => <Checkbox key={s} label={s} checked={picked.has(i)} onChange={c => setPicked(p => { const n = new Set(p); if (c) n.add(i); else n.delete(i); return n; })} />)}
      </SidePanel>
    </>
  );
}
