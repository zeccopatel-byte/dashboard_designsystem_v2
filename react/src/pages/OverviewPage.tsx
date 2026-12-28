import { useState } from 'react';
import { PageHeader } from '../patterns/PageHeader';
import { Button } from '../components/Button';
import { Link } from '../components/Link';
import { Tag } from '../components/Tag';
import { ProgressBar } from '../components/Progress';
import { ContainedList, ContainedListItem } from '../components/ContainedList';
import { GridTable, TableIdentity } from '../components/DataTable';
import { Card, CardHeader } from '../cards/Card';
import { FixCard, FixGrid, PostureScoreCard, RingSummaryCard, StatStrip } from '../cards/DashboardCards';
import { TrendChart, SeverityRows, SEVERITY_COLORS } from '../charts/Charts';
import { DonutBreakdownCard } from '../charts/Breakdown';
import { providerLogos } from '../assets';
import { sample, type SampleData } from './sampleData';

export interface PageProps {
  data?: SampleData;
  /** Navigate inside the app (page id). */
  onNavigate?: (page: string) => void;
}

const PERIODS = [{ value: 'week', label: 'Week' }, { value: 'month', label: 'Month' }, { value: 'quarter', label: 'Quarter' }, { value: 'year', label: 'Year' }];

/** Client Overview: posture, key numbers, fixes, severity trend, identity mix, compliance, accounts, activity, riskiest identities, scanners. */
export function OverviewPage({ data = sample, onNavigate }: PageProps) {
  const [period, setPeriod] = useState('month');
  const sev = data.severity;
  const total = sev.critical + sev.high + sev.medium + sev.low;
  return (
    <>
      <PageHeader eyebrow={`${data.client} · ${data.accounts.length} accounts`} title="Overview" subtitle="Last scan finished 2 hours ago."
        actions={<><Button kind="ghost" icon="grid">Customize</Button><Link variant="action" href="#scans" onClick={e => { e.preventDefault(); onNavigate?.('scans'); }}>Schedule scans</Link><Button kind="primary" icon="play">Run scan</Button></>} />
      <PostureScoreCard score={data.posture.score} delta={data.posture.delta} hint={<>Close the 2 public buckets to reach <b>{data.posture.nextScore}</b>. That's about 4 minutes of work.</>}
        action={<Link variant="action" href="#findings" style={{ fontSize: 13 }} onClick={e => { e.preventDefault(); onNavigate?.('findings'); }}>Start with this fix</Link>} />
      <StatStrip items={[
        { label: 'Open findings', value: total, sub: `${sev.critical} critical · ${sev.high} high`, icon: 'fix', tone: 'signal' },
        { label: 'Identities', value: data.identityMix.reduce((a, s) => a + s.value, 0).toLocaleString(), sub: '412 AI agents', icon: 'identity', tone: 'ion' },
        { label: 'Last scan', value: '2h ago', sub: '5m 41s · 214 resources', icon: 'blog', tone: 'none' },
        { label: 'Resolved', value: 24, sub: 'this week', icon: 'rank', tone: 'success' },
      ]} />
      <section className="av-stack" style={{ gap: 16 }} aria-labelledby="fix-first">
        <h2 id="fix-first" className="av-eyebrow" style={{ margin: 0 }}>Fix these first</h2>
        <FixGrid>{data.fixes.map(f => <FixCard key={f.id} {...f} onAction={() => onNavigate?.('findings')} />)}</FixGrid>
      </section>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(min(100%,420px),1fr))', gap: 16 }}>
        <Card glow="signal" weave="tr">
          <CardHeader icon="fix" title="By severity" subtitle="Open findings over 30 days" />
          <div style={{ display: 'flex', alignItems: 'baseline', gap: 8 }}><span className="av-kpi__num">{total}</span><span style={{ fontSize: 13, color: 'var(--av-text-tertiary)' }}>open today</span></div>
          <TrendChart label={`Open findings over 30 days, ${total} today, forecast ${data.trend.forecast.at(-1)}`} values={data.trend.past} forecast={data.trend.forecast} endLabel={`${data.trend.forecast.at(-1)} projected`} axis={['30d ago', 'Today', '+14d']} />
          <SeverityRows rows={(['critical', 'high', 'medium', 'low'] as const).map(k => ({ key: k, label: k[0]!.toUpperCase() + k.slice(1), count: sev[k], color: SEVERITY_COLORS[k] }))} onSelect={() => onNavigate?.('findings')} />
        </Card>
        <DonutBreakdownCard title="Identity mix" unit="identities" segments={data.identityMix} periods={PERIODS} period={period} onPeriodChange={setPeriod} />
        <Card glow="ion" weave="tr">
          <CardHeader icon="rank" title="Compliance" subtitle="Controls passing per framework" />
          <div className="av-stack" style={{ gap: 16 }}>{data.compliance.map(c => <ProgressBar key={c.name} label={c.name} value={c.pct} tone={c.pct >= 75 ? 'success' : c.pct >= 60 ? 'brand' : 'amber'} />)}</div>
        </Card>
        <Card>
          <CardHeader icon="cloud" title="Cloud accounts" subtitle={`${data.accounts.length} connected`} action={<Button size="sm" icon="plus" onClick={() => onNavigate?.('connect')}>Connect</Button>} />
          <ContainedList>
            {data.accounts.map(a => (
              <ContainedListItem key={a.id} icon={<img src={a.provider === 'aws' ? providerLogos.awsDark : providerLogos[a.provider]} alt={a.provider.toUpperCase()} className={a.provider === 'aws' ? 'av-logo-aws' : undefined} style={{ width: 22, height: 16, objectFit: 'contain' }} />}
                title={a.name} description={a.ref} monoDescription end={<Tag variant="severity" severity={a.status === 'Healthy' ? 'low' : 'medium'}>{a.status}</Tag>} />
            ))}
          </ContainedList>
        </Card>
        <Card>
          <CardHeader icon="report" title="Activity" subtitle="Last 24 hours" />
          <ContainedList>{data.activity.map(e => <ContainedListItem key={e.id} title={e.text} description={e.when} />)}</ContainedList>
        </Card>
        <RingSummaryCard icon="blog" title="Findings by scanner" subtitle="Latest sweep · Oct 13, 3:33 PM" centerLabel="findings" segments={data.scanners} />
      </div>
      <GridTable label="Riskiest identities" title={<><b style={{ fontSize: 16 }}>Riskiest identities</b><span style={{ fontSize: 13, color: 'var(--av-text-helper)' }}>Ranked by blast radius</span></>}
        rows={data.identities} rowKey={r => r.id} onRowClick={() => onNavigate?.('identities')} columns={[
          { key: 'n', header: 'Identity', size: 'minmax(0,2fr)', render: r => <span className="av-stack" style={{ gap: 2 }}><TableIdentity name={r.name} id={r.arn} /></span> },
          { key: 'w', header: 'Why', size: 'minmax(0,2fr)', render: r => <span className="av-nhi__why">{r.why}<span>{r.sub}</span></span> },
          { key: 'r', header: 'Risk', size: 'minmax(0,1fr)', render: r => <Tag variant="severity" severity={r.risk}>{r.risk[0]!.toUpperCase() + r.risk.slice(1)}</Tag> },
          { key: 'l', header: 'Last used', size: 'minmax(0,1fr)', align: 'end', render: r => <span className="av-mono" style={{ fontSize: 12 }}>{r.lastUsed}</span> },
        ]} />
    </>
  );
}
