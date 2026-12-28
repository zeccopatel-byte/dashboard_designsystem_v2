import { useState } from 'react';
import {
  Button, IconButton, Link, Tag, FilterChip, RemovableChip, StatusDot, Breadcrumb, ContentSwitcher, Tabs, Accordion, AccordionItem,
  Avatar, AvatarStack, UserChip, Tile, ClickableTile, SelectableTile, CodeSnippet, CodeComment, CodeKeyword, CodeString, InlineCode, Steps, providerLogos,
} from '@avistar/dashboard-ds';
import type { Section } from '../types';

function TabsDemo() {
  const [v, setV] = useState('summary');
  return (
    <div className="av-stack" style={{ gap: 24, width: '100%' }}>
      <Tabs label="Identity" value={v} onChange={setV} items={[{ value: 'summary', label: 'Summary' }, { value: 'permissions', label: 'Permissions' }, { value: 'activity', label: 'Activity' }, { value: 'policies', label: 'Policies', disabled: true }]} />
      <Tabs label="Findings" items={[{ value: 'open', label: 'Open', count: 293 }, { value: 'resolved', label: 'Resolved', count: '1,204' }, { value: 'ignored', label: 'Ignored', count: 12 }]} />
      <Tabs label="Chart" variant="pill" items={[{ value: 'trend', label: 'Trend' }, { value: 'sev', label: 'By severity' }, { value: 'prov', label: 'By provider' }]} />
    </div>
  );
}

function ChipsDemo() {
  const [on, setOn] = useState<Record<string, boolean>>({ Critical: true, High: false });
  const [env, setEnv] = useState(true);
  return (
    <div className="av-row" style={{ gap: 6 }}>
      {Object.keys(on).map(k => <FilterChip key={k} selected={on[k]} onSelectedChange={s => setOn(o => ({ ...o, [k]: s }))}>{k}</FilterChip>)}
      {env ? <RemovableChip onRemove={() => setEnv(false)}>env: staging</RemovableChip> : <Button kind="ghost" size="sm" onClick={() => setEnv(true)}>Reset</Button>}
    </div>
  );
}

function SelectableTiles() {
  const [sel, setSel] = useState({ aws: true, gcp: false });
  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(min(100%,180px),1fr))', gap: 12, width: '100%' }}>
      <SelectableTile title="AWS" text="IAM role · ~2 min" logo={providerLogos.awsDark} selected={sel.aws} onSelectedChange={s => setSel(x => ({ ...x, aws: s }))} />
      <SelectableTile title="GCP" text="Service account · ~3 min" logo={providerLogos.gcp} selected={sel.gcp} onSelectedChange={s => setSel(x => ({ ...x, gcp: s }))} />
    </div>
  );
}

export const components: Section[] = [
  {
    id: 'button', label: 'Button', group: 'Components',
    description: 'Pill-shaped actions. One primary (Signal) per view. Heights 32 / 40 / 44 / 52. Renders an <a> when href is set. Loading sets aria-busy and shows the spinner.',
    imports: "import { Button } from '@avistar/dashboard-ds';",
    examples: [
      { name: 'Kinds', code: '<Button kind="primary" icon="plus">Connect account</Button>\n<Button kind="link">Schedule scans</Button>', render: () => <div className="av-row"><Button kind="primary" icon="plus">Connect account</Button><Button>Portfolio report</Button><Button kind="tertiary">Export CSV</Button><Button kind="ghost">Cancel</Button><Button kind="link">Schedule scans</Button></div> },
      { name: 'Danger', render: () => <div className="av-row"><Button kind="danger" icon="trash">Remove client</Button><Button kind="danger-solid">Revoke key</Button></div> },
      { name: 'Sizes', code: '<Button kind="primary" size="xl" icon="plus">Create organization</Button>', render: () => <div className="av-row"><Button kind="primary" size="sm">Small · 32</Button><Button kind="primary">Medium · 40</Button><Button kind="primary" size="lg">Large · 44</Button><Button kind="primary" size="xl" icon="plus">Create organization</Button></div> },
      { name: 'With icon', render: () => <div className="av-row"><Button kind="primary" icon="play">Run scan</Button><Button icon="download">Download PDF</Button><Button icon="refresh">Rescan</Button></div> },
      { name: 'States', note: 'Disabled, loading and link-as-button.', code: '<Button kind="primary" loading>Scanning…</Button>\n<Button href="/reports" kind="secondary">Reports</Button>', render: () => <div className="av-row"><Button kind="primary" disabled>Disabled</Button><Button disabled>Disabled</Button><Button kind="primary" loading>Scanning…</Button><Button href="#reports">Link button</Button></div> },
    ],
  },
  {
    id: 'icon-button', label: 'Icon button', group: 'Components',
    description: 'Every icon-only button is a circle. Outline 40px is the default; ghost 36px only inside rows; primary 44px for send / connect. Selected or open = inverse fill. A label is required.',
    imports: "import { IconButton } from '@avistar/dashboard-ds';",
    examples: [{ name: 'One system', code: '<IconButton label="Notifications" icon="bell" dot />\n<IconButton label="More actions" icon="dots" kind="ghost" />', render: () => <div className="av-row" style={{ gap: 12 }}><IconButton label="Notifications" icon="bell" dot /><IconButton label="Settings" icon="gear" /><IconButton label="Settings" icon="gear" pressed /><IconButton label="Open" icon="arrow" /><IconButton label="Expand" icon="chevDown" expanded /><IconButton label="More actions" icon="dots" kind="ghost" /><IconButton label="Send" icon="up" kind="primary" /><IconButton label="Disabled" icon="x" disabled /></div> }],
  },
  {
    id: 'link', label: 'Link', group: 'Components',
    description: 'Inline links in copy, action links with an arrow, quiet and standalone links. External links open in a new tab and say so to screen readers.',
    imports: "import { Link } from '@avistar/dashboard-ds';",
    examples: [
      { name: 'Variants', code: '<Link variant="action" href="/scans">Schedule scans</Link>\n<Link external href="https://console.aws.amazon.com">Open AWS console</Link>', render: () => <div className="av-stack"><p style={{ margin: 0, color: 'var(--av-text-tertiary)' }}>Close the 2 public buckets to reach 71. <Link href="#">See which ones</Link>.</p><div className="av-row" style={{ gap: 24 }}><Link variant="action" href="#">Schedule scans</Link><Link variant="quiet" href="#">View all bulletins</Link><Link variant="standalone" href="#">Open →</Link><Link external variant="action" href="https://example.com">Open AWS console</Link><Link small href="#">Start with this fix</Link><Link disabled>Download report</Link></div></div> },
    ],
  },
  {
    id: 'tag', label: 'Tag & status', group: 'Components',
    description: 'Severity, provider, role, count and delta chips; toggleable filter chips; status dots.',
    imports: "import { Tag, FilterChip, RemovableChip, StatusDot } from '@avistar/dashboard-ds';",
    examples: [
      { name: 'Severity', code: '<Tag variant="severity" severity="critical">Critical</Tag>', render: () => <div className="av-row" style={{ gap: 8 }}>{(['critical', 'high', 'medium', 'low', 'info'] as const).map(s => <Tag key={s} variant="severity" severity={s}>{s[0]!.toUpperCase() + s.slice(1)}</Tag>)}</div> },
      { name: 'Provider · role · count', render: () => <div className="av-row" style={{ gap: 8 }}><Tag variant="provider" provider="aws" mono /><Tag variant="provider" provider="aws" /><Tag variant="provider" provider="azure" /><Tag variant="provider" provider="gcp" /><Tag variant="role">OWNER</Tag><Tag variant="count">293</Tag><Tag variant="count" neutral>3 new</Tag><Tag variant="new" /></div> },
      { name: 'Delta', render: () => <div className="av-row" style={{ gap: 8 }}><Tag variant="delta">6 this week</Tag><Tag variant="delta" direction="up">12 more</Tag></div> },
      { name: 'Filter chips (interactive)', code: '<FilterChip selected={on} onSelectedChange={setOn}>Critical</FilterChip>', render: () => <ChipsDemo /> },
      { name: 'Status dot', render: () => <div className="av-row" style={{ gap: 20 }}><StatusDot color="var(--av-posture-poor)">293 open · scanned 2h ago</StatusDot><StatusDot ring color="var(--av-support-success)">Healthy</StatusDot><StatusDot ring color="var(--av-support-low)">Scanning</StatusDot></div> },
    ],
  },
  {
    id: 'breadcrumb', label: 'Breadcrumb', group: 'Components',
    description: 'Path to the current page. The last item is aria-current="page". Context variant is the top bar switcher; mono is an eyebrow.',
    imports: "import { Breadcrumb } from '@avistar/dashboard-ds';",
    examples: [
      { name: 'Default', code: "<Breadcrumb items={[{ label: 'Avistar Demo Org', href: '/' }, { label: 'Tidewell', href: '/c/tidewell' }, { label: 'Findings' }]} />", render: () => <Breadcrumb items={[{ label: 'Avistar Demo Org', href: '#' }, { label: 'Tidewell', href: '#' }, { label: 'Findings' }]} /> },
      { name: 'Overflow', render: () => <Breadcrumb maxItems={2} items={[{ label: 'Avistar Demo Org', href: '#' }, { label: 'Tidewell', href: '#' }, { label: 'Identities', href: '#' }, { label: 'ci-deploy-runner' }]} /> },
      { name: 'Context (top bar)', render: () => <Breadcrumb variant="context" chevron items={[{ label: 'Avistar Demo Org' }, { label: 'Tidewell' }, { label: 'Production Demo Account', logo: providerLogos.awsDark, logoAlt: 'AWS' }]} /> },
      { name: 'Mono eyebrow', render: () => <Breadcrumb variant="mono" items={[{ label: 'Avistar Demo Org' }, { label: '10 clients' }]} /> },
    ],
  },
  {
    id: 'content-switcher', label: 'Content switcher', group: 'Components',
    description: 'Segmented control for views. Arrow keys move between options.',
    imports: "import { ContentSwitcher } from '@avistar/dashboard-ds';",
    examples: [
      { name: 'Icon + label', code: "<ContentSwitcher label=\"View\" options={[{ value: 'cards', label: 'Cards', icon: 'grid' }, { value: 'list', label: 'List', icon: 'list' }]} />", render: () => <ContentSwitcher label="View" options={[{ value: 'cards', label: 'Cards', icon: 'grid' }, { value: 'list', label: 'List', icon: 'list' }]} /> },
      { name: 'Text · small · soft · icon only', render: () => <div className="av-row" style={{ gap: 16 }}><ContentSwitcher label="Range" defaultValue="7d" options={[{ value: '24h', label: '24h' }, { value: '7d', label: '7 days' }, { value: '30d', label: '30 days' }]} /><ContentSwitcher label="Kind" variant="sm" options={[{ value: 'all', label: 'All' }, { value: 'h', label: 'Human' }, { value: 'm', label: 'Machine' }]} /><ContentSwitcher label="State" variant="soft" options={[{ value: 'o', label: 'Open' }, { value: 'r', label: 'Resolved' }, { value: 'i', label: 'Ignored' }]} /><ContentSwitcher label="Layout" iconOnly options={[{ value: 'cards', label: 'Cards', icon: 'grid' }, { value: 'list', label: 'List', icon: 'list' }]} /></div> },
    ],
  },
  {
    id: 'tabs', label: 'Tabs', group: 'Components',
    description: 'Line, pill and vertical tabs with roving focus (arrows, Home, End). Tabs that do not fit collapse into a ⋯ menu; the selected tab always stays visible.',
    imports: "import { Tabs } from '@avistar/dashboard-ds';",
    examples: [
      { name: 'Line · counts · pill', code: "<Tabs label=\"Findings\" value={tab} onChange={setTab}\n  items={[{ value: 'open', label: 'Open', count: 293 }, { value: 'resolved', label: 'Resolved' }]} />", render: () => <TabsDemo /> },
      { name: 'Overflow → more menu', note: 'Narrow container (340px).', render: () => <div style={{ maxWidth: 340, width: '100%' }}><Tabs label="Identity" items={['Summary', 'Permissions', 'Activity', 'Policies', 'Access keys', 'Settings'].map(l => ({ value: l, label: l }))} /></div> },
      { name: 'Vertical', render: () => <Tabs label="Settings" variant="vertical" items={['General', 'Members', 'Billing', 'Danger zone'].map(l => ({ value: l, label: l }))} /> },
    ],
  },
  {
    id: 'accordion', label: 'Accordion', group: 'Components',
    description: 'Native <details> disclosure for FAQs, remediation steps and advanced settings.',
    imports: "import { Accordion, AccordionItem } from '@avistar/dashboard-ds';",
    examples: [
      { name: 'Default · open · disabled', code: '<Accordion>\n  <AccordionItem title="How often do scans run?">Every 6 hours.</AccordionItem>\n</Accordion>', render: () => <div style={{ width: '100%' }}><Accordion><AccordionItem title="How is the posture score calculated?">Each open finding subtracts points weighted by severity and blast radius.</AccordionItem><AccordionItem open title="Step 1 · Block public access" meta="~2 min">Open the S3 console, select the bucket and enable "Block all public access".</AccordionItem><AccordionItem disabled title="Azure policies (connect Azure first)" /></Accordion></div> },
      { name: 'Contained', render: () => <div style={{ width: '100%' }}><Accordion variant="contained"><AccordionItem open title="Advanced scan options">Include archived regions and inactive identities.</AccordionItem><AccordionItem title="Notifications">Slack and email digests.</AccordionItem></Accordion></div> },
    ],
  },
  {
    id: 'avatar', label: 'Avatar', group: 'Components',
    description: 'Initials avatars in four sizes, square for orgs and workloads, stacks and a user chip with presence.',
    imports: "import { Avatar, AvatarStack, UserChip } from '@avistar/dashboard-ds';",
    examples: [{ name: 'Sizes · square · stack · user', code: '<Avatar name="Zalak Patel" size="lg" />\n<AvatarStack names={["Zalak Patel", "Arjun Kapoor", "Maya Ross", "A", "B"]} />', render: () => <div className="av-row" style={{ gap: 20 }}><Avatar name="Z" size="sm" /><Avatar name="Z" /><Avatar name="Z" size="md" /><Avatar name="Zalak Patel" size="lg" /><Avatar name="Northwind" square /><Avatar name="CI" square color="var(--av-support-low)" /><AvatarStack names={['Zalak Patel', 'Arjun Kapoor', 'Maya Ross', 'Priya', 'Sam', 'Lee', 'Kai']} colors={[undefined as unknown as string, 'var(--av-support-medium)', 'var(--av-support-high)']} /><UserChip name="Zalak" email="zalak@avistar.ai" presence /></div> }],
  },
  {
    id: 'tile', label: 'Tile', group: 'Components',
    description: 'Plain surfaces with Signal / Ion glow, clickable tiles and selectable tiles (aria-pressed).',
    imports: "import { Tile, ClickableTile, SelectableTile } from '@avistar/dashboard-ds';",
    examples: [
      { name: 'Base + glows', render: () => <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(min(100%,220px),1fr))', gap: 16, width: '100%' }}><Tile eyebrow="Default" title="Identity coverage" text="Machine identities with an owner and rotation policy." /><Tile glow="signal" eyebrow="Attention" title="3 keys older than 365 days" text="Rotate before the audit window closes." /><Tile glow="ion" eyebrow="Positive" title="Posture up 6" text="Best week this quarter." /></div> },
      { name: 'Clickable · selectable', render: () => <div className="av-stack" style={{ width: '100%' }}><ClickableTile style={{ maxWidth: 320 }} title="Northwind Health" text="4 clouds · 1,284 identities · last scan 2h ago" cta="Open client →" /><SelectableTiles /></div> },
    ],
  },
  {
    id: 'code-snippet', label: 'Code snippet', group: 'Components',
    description: 'Inline code, single-line copy field and multi-line blocks with a copy button (announced to screen readers).',
    imports: "import { CodeSnippet, InlineCode } from '@avistar/dashboard-ds';",
    examples: [
      { name: 'Inline · single line', code: '<CodeSnippet>arn:aws:iam::010545334631:role/AvistarReadOnly</CodeSnippet>', render: () => <div className="av-stack" style={{ width: '100%' }}><p style={{ margin: 0, color: 'var(--av-text-tertiary)' }}>Attach <InlineCode>SecurityAudit</InlineCode> to the role.</p><CodeSnippet>arn:aws:iam::010545334631:role/AvistarReadOnly</CodeSnippet></div> },
      { name: 'Multi line', render: () => <div style={{ width: '100%' }}><CodeSnippet variant="multi" code={'aws iam create-role --role-name AvistarReadOnly --assume-role-policy-document file://trust.json'}><CodeComment># Create the read-only role</CodeComment>{'\n'}<CodeKeyword>aws</CodeKeyword>{' iam create-role \\\n  --role-name AvistarReadOnly \\\n  --assume-role-policy-document '}<CodeString>file://trust.json</CodeString></CodeSnippet></div> },
    ],
  },
  {
    id: 'steps', label: 'Progress indicator', group: 'Components',
    description: 'Steps for multi-step flows (connect account, create org). Done steps show a check; the current step has aria-current="step".',
    imports: "import { Steps } from '@avistar/dashboard-ds';",
    examples: [
      { name: 'Horizontal', code: "<Steps current={2} steps={[{ label: 'Connect cloud' }, { label: 'Scan identities' }, { label: 'Review findings' }, { label: 'Set guardrails' }]} />", render: () => <Steps current={2} steps={[{ label: 'Connect cloud' }, { label: 'Scan identities' }, { label: 'Review findings' }, { label: 'Set guardrails' }]} /> },
      { name: 'Vertical with descriptions', render: () => <Steps vertical current={1} steps={[{ label: 'Provider', description: 'AWS selected' }, { label: 'Credentials', description: 'Paste the role ARN' }, { label: 'Verify', description: 'Read-only checks' }]} /> },
    ],
  },
];
