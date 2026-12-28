import {
  Card, CardHeader, DashboardCard, PostureScoreCard, FixCard, FixGrid, StatStrip, RingSummaryCard, Mascot, SeverityPill, Link,
  DonutBreakdownCard, LegendRows, PeriodSwitcher, SegmentedDonut, ScoreDonut, Sparkline, StackBar, TrendBars, ChartCard, TrendChart, SeverityRows, SeverityStack, SEVERITY_COLORS,
} from '@avistar/dashboard-ds';
import type { Section } from '../types';

const SCANNERS = [
  { label: 'IAM', value: 151, color: '#F0663F' }, { label: 'S3', value: 76, color: '#C38A7E' }, { label: 'Transmission', value: 31, color: '#93A3AB' },
  { label: 'Logging', value: 35, color: '#4FC6DC' }, { label: 'Security groups', value: 0, color: '#E6E4DF' },
];
const SEV = [
  { key: 'critical', label: 'Critical', count: 5, color: SEVERITY_COLORS.critical }, { key: 'high', label: 'High', count: 64, color: SEVERITY_COLORS.high },
  { key: 'medium', label: 'Medium', count: 133, color: SEVERITY_COLORS.medium }, { key: 'low', label: 'Low', count: 91, color: SEVERITY_COLORS.low },
];

const MIX = [
  { label: 'Clinical & staff users', value: 1180, color: 'var(--av-text-primary)' },
  { label: 'Service accounts', value: 1904, color: '#FF4B1F' },
  { label: 'AI agents', value: 412, color: '#1FDDFF' },
  { label: 'API keys', value: 866, color: '#FFB547' },
  { label: 'OAuth apps', value: 240, color: 'var(--av-support-neutral)' },
];
const PERIODS = [{ value: 'week', label: 'Week' }, { value: 'month', label: 'Month' }, { value: 'quarter', label: 'Quarter' }, { value: 'year', label: 'Year' }];

export const cards: Section[] = [
  {
    id: 'card', label: 'Card anatomy', group: 'Cards & charts',
    description: 'Every dashboard card = Card (16px radius, layer-01, hairline) + optional glow + optional line-weave corner + head (3D icon 40, or tile 44; title 18/600, sub 13).',
    imports: "import { Card, CardHeader, DashboardCard } from '@avistar/dashboard-ds';",
    examples: [{ name: 'Default · glows · weave', code: '<Card glow="ion" weave="tr">\n  <CardHeader icon="rank" title="Compliance" subtitle="Controls passing per framework" />\n</Card>', render: () => <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(min(100%,280px),1fr))', gap: 16, width: '100%' }}><DashboardCard icon="report" title="Activity" subtitle="Last 24 hours"><p style={{ margin: 0, fontSize: 13, color: 'var(--av-text-tertiary)' }}>Card content</p></DashboardCard><Card glow="ion" weave="tr"><CardHeader icon="rank" title="Compliance" subtitle="Controls passing per framework" /></Card><Card glow="signal" weave="tr"><CardHeader icon="fix" title="By severity" subtitle="Open findings over 30 days" /></Card><Card weave="bl" style={{ minHeight: 160 }}><CardHeader icon="access" tile title="Identity mix" subtitle="4,602 identities discovered" /></Card><Card glow="hero"><CardHeader icon="shield" title="Hero glow" subtitle="Dual glow for the score card" action={<Link variant="action" small href="#">Open</Link>} /></Card></div> }],
  },
  {
    id: 'posture', label: 'Posture score', group: 'Cards & charts',
    description: 'Score donut (Ion → Signal), rating from the score (Poor < 65 ≤ Fair < 80 ≤ Good), weekly delta and the next fix.',
    imports: "import { PostureScoreCard, ScoreDonut } from '@avistar/dashboard-ds';",
    examples: [{ name: 'Card · score states', code: '<PostureScoreCard score={64} delta={6} hint={<>Close the 2 public buckets to reach <b>71</b>.</>} />', render: () => <div className="av-stack" style={{ width: '100%' }}><PostureScoreCard score={64} delta={6} hint={<>Close the 2 public buckets to reach <b>71</b>. That's about 4 minutes of work.</>} action={<Link variant="action" href="#" style={{ fontSize: 13 }}>Start with this fix</Link>} /><div className="av-row" style={{ gap: 24 }}><ScoreDonut score={42} size={140} /><ScoreDonut score={72} size={140} /><ScoreDonut score={91} size={140} /></div></div> }],
  },
  {
    id: 'fix-card', label: 'Fix card', group: 'Cards & charts',
    description: '"Fix these first": mascot, severity pill, score gain, what it clears and the effort.',
    imports: "import { FixCard, FixGrid } from '@avistar/dashboard-ds';",
    examples: [{ name: 'Row of three', code: '<FixGrid>\n  <FixCard severity="critical" mascot="bucket" title="Block public write on 2 buckets" meta="S3 · Production Demo" gain={7} clears="2 critical" effort="~4 min" />\n</FixGrid>', render: () => <div style={{ width: '100%' }}><FixGrid><FixCard severity="critical" mascot="bucket" title="Block public write on 2 buckets" meta="S3 · Production Demo" gain={7} clears="2 critical" effort="~4 min" /><FixCard severity="high" mascot="idcard" title="Turn on MFA for 52 console users" meta="IAM · Production Demo" gain={5} clears="52 high" effort="~10 min" /><FixCard severity="medium" mascot="key" title="Rotate 3 access keys older than 365 days" meta="IAM · Staging" gain={3} clears="3 medium" effort="~6 min" /></FixGrid><div className="av-row" style={{ marginTop: 16, gap: 12 }}>{(['critical', 'high', 'medium', 'low'] as const).map(s => <SeverityPill key={s} severity={s} />)}<Mascot name="shield" size="sm" /><Mascot name="magnifier" size="md" /></div></div> }],
  },
  {
    id: 'stat-strip', label: 'Stat strip', group: 'Cards & charts',
    description: 'Row of KPI stats with 3D icons and tinted corner glow.',
    imports: "import { StatStrip } from '@avistar/dashboard-ds';",
    examples: [{ name: 'Strip', code: "<StatStrip items={[{ label: 'Last scan', value: '2h ago', sub: '5m 41s', icon: 'blog', tone: 'ion' }]} />", render: () => <div style={{ width: '100%' }}><StatStrip items={[{ label: 'Last scan', value: '2h ago', sub: '5m 41s · 214 resources', icon: 'blog', tone: 'ion' }, { label: 'New findings', value: '+12', sub: 'since previous scan', icon: 'fix', tone: 'signal' }, { label: 'Resolved', value: '24', sub: 'this week', icon: 'rank', tone: 'success' }]} /></div> }],
  },
  {
    id: 'ring-summary', label: 'Ring summary', group: 'Cards & charts',
    description: 'Segmented donut and legend ("Findings by scanner", "Accounts by provider"). Hovering a legend row highlights its segment.',
    imports: "import { RingSummaryCard, SegmentedDonut, ChartLegend } from '@avistar/dashboard-ds';",
    examples: [{ name: 'Findings by scanner (hover the legend)', code: '<RingSummaryCard icon="blog" title="Findings by scanner" subtitle="Latest sweep" centerLabel="findings" segments={segments} />', render: () => <div className="av-stack" style={{ width: '100%' }}><RingSummaryCard icon="blog" title="Findings by scanner" subtitle="Latest sweep · Oct 13, 3:33 PM" centerLabel="findings" segments={SCANNERS} /><RingSummaryCard glow="ion" icon="cloud" title="Accounts by provider" subtitle="30 cloud accounts" centerLabel="accounts" segments={[{ label: 'AWS', value: 18, color: '#FFB547' }, { label: 'GCP', value: 7, color: '#4FC6DC' }, { label: 'Azure', value: 5, color: '#93A3AB' }]} /></div> }],
  },
  {
    id: 'charts', label: 'Charts', group: 'Cards & charts',
    description: 'Donut breakdown (Identity mix), segmented donut, trend with forecast, severity rows, stacked bar, sparklines, trend bars and table severity stacks. Every chart has a text alternative.',
    imports: "import { DonutBreakdownCard, SegmentedDonut, LegendRows, PeriodSwitcher, TrendChart, SeverityRows, StackBar, Sparkline, TrendBars, SeverityStack } from '@avistar/dashboard-ds';",
    examples: [
      { name: 'Donut breakdown (Identity mix)', note: 'Hover a row to highlight its segment.', code: "<DonutBreakdownCard title=\"Identity mix\" unit=\"identities\" segments={mix}\n  periods={[{ value: 'week', label: 'Week' }, { value: 'month', label: 'Month' }]} defaultPeriod=\"month\" />", render: () => <div style={{ width: '100%', maxWidth: 680 }}><DonutBreakdownCard title="Identity mix" unit="identities" segments={MIX} periods={PERIODS} defaultPeriod="month" /></div> },
      { name: 'Parts: donut · legend rows · period switch', render: () => <div className="av-row" style={{ alignItems: 'center', gap: 32 }}><SegmentedDonut size={180} numberSize={34} centerValue="4.6k" centerLabel="identities" segments={MIX} /><div style={{ width: 360 }}><LegendRows items={MIX} /></div><PeriodSwitcher options={PERIODS} defaultValue="week" /></div> },
      { name: 'Trend with forecast · severity rows', code: '<TrendChart label="Open findings, 30 days and 14-day forecast" values={past} forecast={next} endLabel="338 projected" axis={[\'30d ago\', \'Today\', \'+14d\']} />', render: () => <div style={{ maxWidth: 460, width: '100%' }}><Card glow="signal" weave="tr"><CardHeader icon="fix" title="By severity" subtitle="Open findings over 30 days" /><div style={{ display: 'flex', alignItems: 'baseline', gap: 8 }}><span className="av-kpi__num">293</span><span style={{ fontSize: 13, color: 'var(--av-text-tertiary)' }}>open today</span></div><TrendChart label="Open findings over 30 days with a 14 day forecast" values={[40, 62, 52, 90, 130, 120, 165, 210]} forecast={[240, 275, 310]} endLabel="338 projected" axis={['30d ago', 'Today', '+14d']} /><SeverityRows rows={SEV} /></Card></div> },
      { name: 'Stack bar · sparklines · bars · table stack', render: () => <div className="av-row" style={{ alignItems: 'flex-start', gap: 20 }}><ChartCard title="Open by severity" meta={<span className="av-mono" style={{ fontSize: 11, color: 'var(--av-text-helper)' }}>293</span>} style={{ width: 380 }}><StackBar items={SEV.map(s => ({ label: s.label, value: s.count, color: s.color }))} /></ChartCard><ChartCard title="Findings by week" meta={<span className="av-eyebrow">12 weeks</span>} style={{ width: 380 }}><TrendBars label="Findings by week, last 12 weeks" values={[40, 55, 35, 70, 62, 85, 48, 66, 90, 58, 52, 44]} /></ChartCard><div className="av-stack"><Sparkline label="Trend down" values={[9, 6, 8, 3, 4, 2, 3, 1]} /><Sparkline label="Trend up" color="var(--av-support-high)" values={[1, 9, 4, 5, 2, 3, 1, 7]} /><div style={{ width: 200 }}><SeverityStack counts={{ critical: 5, high: 64, medium: 133, low: 91 }} /></div><SegmentedDonut size={120} numberSize={22} centerLabel="total" segments={SCANNERS} /></div></div> },
    ],
  },
];
