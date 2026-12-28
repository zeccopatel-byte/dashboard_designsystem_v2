import { useState } from 'react';
import {
  Menu, MenuItem, MenuSeparator, MenuGroupLabel, MenuButton, SplitButton, Modal, SideSheet, SidePanel, Popover, PopoverPanel, Tooltip, Definition, Toggletip,
  InlineNotification, Toast, useToast, ProgressBar, Spinner, InlineLoading, Skeleton, ProcessingState, Button, IconButton, Link, Tag, TextInput, Checkbox,
  CodeSnippet, ContentSwitcher, providerLogos, Avatar, mascots,
} from '@avistar/dashboard-ds';
import type { Section } from '../types';

function ModalDemo() {
  const [open, setOpen] = useState<null | 'passive' | 'tx' | 'danger' | 'form' | 'art'>(null);
  const close = () => setOpen(null);
  return (
    <div className="av-row">
      <Button onClick={() => setOpen('passive')}>Passive</Button>
      <Button onClick={() => setOpen('tx')}>Transactional</Button>
      <Button kind="danger" onClick={() => setOpen('danger')}>Danger</Button>
      <Button onClick={() => setOpen('form')}>Form</Button>
      <Button onClick={() => setOpen('art')}>With illustration</Button>
      <Modal open={open === 'passive'} onClose={close} eyebrow="Help" title="Everything flows into one score">Every scan feeds the posture number. Close the top three fixes and watch it climb.</Modal>
      <Modal open={open === 'tx'} onClose={close} title="Run a full scan?" footer={<><Button kind="ghost" onClick={close}>Cancel</Button><Button kind="primary" icon="play" onClick={close}>Run scan</Button></>}>This reads 3 accounts and takes about 6 minutes. You can keep working.</Modal>
      <Modal open={open === 'danger'} danger onClose={close} title="Revoke access key?" footer={<><Button onClick={close}>Cancel</Button><Button kind="danger-solid" onClick={close}>Revoke key</Button></>}>AKIA…7Q2F stops working immediately. 2 workloads depend on it.</Modal>
      <Modal open={open === 'form'} onClose={close} title="Create organization" footer={<><Button kind="ghost" onClick={close}>Cancel</Button><Button kind="primary" onClick={close}>Create</Button></>}><TextInput label="Name" placeholder="Ridgeway Partners MSP" /><Checkbox label="I'm the owner" defaultChecked /></Modal>
      <Modal open={open === 'art'} onClose={close} art={mascots.shield} title="Account connected" footer={<Button kind="primary" iconRight="arrow" onClick={close}>View first scan</Button>}>First scan starts now. We'll notify you when it's done.</Modal>
    </div>
  );
}

function SheetDemo() {
  const [sheet, setSheet] = useState(false);
  const [panel, setPanel] = useState(false);
  return (
    <div className="av-row">
      <Button onClick={() => setSheet(true)}>Open finding sheet</Button>
      <Button onClick={() => setPanel(true)}>Open side panel</Button>
      <SideSheet open={sheet} onClose={() => setSheet(false)} kicker={<Tag variant="severity" severity="critical" style={{ alignSelf: 'flex-start' }}>Critical</Tag>} title="S3 bucket is publicly readable" meta="hci-exports-prod · us-east-1"
        footer={<><Button kind="primary">Mark fixed</Button><Button>Assign</Button></>}>
        Anyone with the URL can list and download objects.
        <CodeSnippet>aws s3api put-public-access-block …</CodeSnippet>
      </SideSheet>
      <SidePanel open={panel} onClose={() => setPanel(false)} title="Run a scan" description="Pick scanners for Production Demo. Takes about 6 minutes."
        footer={<><Button onClick={() => setPanel(false)}>Cancel</Button><Button kind="primary" onClick={() => setPanel(false)}>Run 4 scanners</Button></>}>
        <ContentSwitcher label="Scan type" options={[{ value: 'v', label: 'Vulnerability' }, { value: 'i', label: 'Identity' }]} />
        <Checkbox label="IAM · users, roles, keys, MFA" defaultChecked />
        <Checkbox label="S3 · bucket ACLs, policies, versioning" defaultChecked />
        <Checkbox label="Logging · CloudTrail and access logs" />
      </SidePanel>
    </div>
  );
}

function ToastDemo() {
  const toast = useToast();
  return (
    <div className="av-stack" style={{ width: '100%' }}>
      <div className="av-row">
        <Button onClick={() => toast.show('Scan complete · 3 new findings', { action: { label: 'View' } })}>Default</Button>
        <Button onClick={() => toast.show('Profile updated', { kind: 'success' })}>Success</Button>
        <Button onClick={() => toast.show('Syncing AWS accounts…', { kind: 'quiet' })}>Quiet</Button>
        <Button onClick={() => toast.show("Couldn't reach GCP. Retrying in 30s", { kind: 'error' })}>Error</Button>
      </div>
      <div className="av-stack" style={{ alignItems: 'flex-start' }}>
        <Toast action={{ label: 'View' }}>Scan complete · 3 new findings</Toast>
        <Toast kind="quiet">Syncing AWS accounts…</Toast>
        <Toast kind="error">Couldn't reach GCP. Retrying in 30s</Toast>
        <Toast kind="success">Profile updated</Toast>
      </div>
    </div>
  );
}

const actions = (
  <>
    <MenuItem icon="ext" shortcut="↵">Open details</MenuItem>
    <MenuItem icon="copy" shortcut="⌘C">Copy ARN</MenuItem>
    <MenuItem icon="shield">Request approval</MenuItem>
    <MenuSeparator />
    <MenuItem icon="trash" danger shortcut="⌫">Revoke access</MenuItem>
  </>
);

export const overlays: Section[] = [
  {
    id: 'menu', label: 'Menu', group: 'Overlays',
    description: 'Floating list of actions or options. Arrow keys, Home / End and type-ahead move focus. Rich rows show logo, sub line and posture score.',
    imports: "import { Menu, MenuItem, MenuSeparator, MenuGroupLabel } from '@avistar/dashboard-ds';",
    examples: [
      { name: 'Shortcuts + danger · groups · selectable', code: '<Menu>\n  <MenuItem icon="copy" shortcut="⌘C">Copy ARN</MenuItem>\n  <MenuSeparator />\n  <MenuItem icon="trash" danger>Revoke access</MenuItem>\n</Menu>', render: () => <div className="av-row" style={{ alignItems: 'flex-start', gap: 20 }}><Menu>{actions}</Menu><Menu><MenuGroupLabel>Client</MenuGroupLabel><MenuItem>Hydroponic Cloud</MenuItem><MenuItem>Acme Health · Archived</MenuItem><MenuSeparator /><MenuGroupLabel>Account</MenuGroupLabel><MenuItem>Production Demo Account</MenuItem></Menu><Menu role="listbox" aria-label="Sort"><MenuItem selected={false}>Newest first</MenuItem><MenuItem selected>Severity</MenuItem><MenuItem selected={false}>Fix time</MenuItem></Menu></div> },
      { name: 'Rich · footer action', render: () => <div className="av-row" style={{ alignItems: 'flex-start', gap: 20 }}><Menu width="min(300px,100%)"><MenuItem logo={providerLogos.azure} sub="tenant 4c1e…b20" score={78}>Ashgrove Azure</MenuItem><MenuItem logo={providerLogos.gcp} sub="ash-analytics-01" score={88}>Ashgrove Analytics</MenuItem></Menu><Menu width="min(280px,100%)" footer={<Button kind="ghost" size="sm" icon="plus" style={{ padding: 0 }}>Connect account</Button>}><MenuItem selected>Production Demo Account</MenuItem><MenuItem selected={false}>Staging Account</MenuItem></Menu></div> },
    ],
  },
  {
    id: 'menu-button', label: 'Menu button', group: 'Overlays',
    description: 'Button that opens a menu (Enter, Space or ArrowDown); split button for a primary action with options; ⋯ overflow for table rows.',
    imports: "import { MenuButton, SplitButton, MenuItem } from '@avistar/dashboard-ds';",
    examples: [{ name: 'Secondary · split · overflow', code: '<MenuButton label="Export" icon="download">\n  <MenuItem icon="report">PDF report</MenuItem>\n</MenuButton>', render: () => <div className="av-row" style={{ gap: 16 }}><MenuButton label="Export" icon="download"><MenuItem icon="report">PDF report</MenuItem><MenuItem icon="file">CSV findings</MenuItem></MenuButton><SplitButton label="Run scan" icon="play"><MenuItem>Schedule scan</MenuItem><MenuItem>Scan one account</MenuItem></SplitButton><MenuButton iconOnly label="Row actions">{actions}</MenuButton></div> }],
  },
  {
    id: 'modal', label: 'Modal', group: 'Overlays',
    description: 'Centered dialog. Traps focus, closes on Escape and scrim click, restores focus to the opener, locks scroll. Bottom sheet on narrow screens. Danger uses role="alertdialog".',
    imports: "import { Modal } from '@avistar/dashboard-ds';",
    examples: [{ name: 'Passive · transactional · danger · form · illustration', code: '<Modal open={open} onClose={close} title="Run a full scan?"\n  footer={<><Button kind="ghost" onClick={close}>Cancel</Button><Button kind="primary">Run scan</Button></>}>\n  This reads 3 accounts and takes about 6 minutes.\n</Modal>', render: () => <ModalDemo /> }],
  },
  {
    id: 'sheet', label: 'Side sheet & panel', group: 'Overlays',
    description: 'Side sheet for finding details; v2 side panel (--av-panel-w) for tasks like run scan, schedule and report. Same focus and Escape behavior as Modal.',
    imports: "import { SideSheet, SidePanel } from '@avistar/dashboard-ds';",
    examples: [{ name: 'Open them', code: '<SidePanel open={open} onClose={close} title="Run a scan" description="…" footer={…}>…</SidePanel>', render: () => <SheetDemo /> }],
  },
  {
    id: 'popover', label: 'Popover', group: 'Overlays',
    description: 'Click-triggered panel with title, text and actions. Escape and outside click close it.',
    imports: "import { Popover, PopoverPanel } from '@avistar/dashboard-ds';",
    examples: [
      { name: 'Interactive', code: '<Popover trigger={<Button>Scope down?</Button>} title="Scope down?" actions={…}>Remove write access on 12 unused buckets.</Popover>', render: () => <div style={{ minHeight: 150 }}><Popover trigger={<Button>Scope down?</Button>} title="Scope down?" actions={<><Button kind="primary" size="sm">Scope down</Button><Button size="sm">Details</Button></>}>Remove write access on 12 unused buckets.</Popover></div> },
      { name: 'Static surfaces', render: () => <div className="av-row" style={{ alignItems: 'flex-start', gap: 20 }}><PopoverPanel title="svc-billing-writer">Has s3:PutObject on 14 buckets. Used by 1 workload.</PopoverPanel><div style={{ paddingTop: 8 }}><PopoverPanel caret="top" title="Posture score">0–64 poor · 65–79 fair · 80+ good.</PopoverPanel></div><PopoverPanel style={{ width: 'min(300px,100%)' }}><div className="av-row" style={{ gap: 10 }}><Avatar name="CI" square /><span className="av-stack" style={{ gap: 2 }}><span className="av-popover__title">ci-deploy-runner</span><span className="av-table__id">arn:aws:iam::0105:role/ci</span></span></div><div className="av-popover__stats"><span className="av-popover__stat"><b>14</b>policies</span><span className="av-popover__stat"><b className="av-posture--poor">3</b>critical</span><span className="av-popover__stat"><b>2m</b>last used</span></div></PopoverPanel></div> },
    ],
  },
  {
    id: 'tooltip', label: 'Tooltip & toggletip', group: 'Overlays',
    description: 'Tooltips show on hover and focus (aria-describedby) and hold text only. Toggletips open on click and can hold links.',
    imports: "import { Tooltip, Definition, Toggletip } from '@avistar/dashboard-ds';",
    examples: [{ name: 'Hover / focus · definition · toggletip', code: '<Tooltip content="Copy account ID"><IconButton label="Copy" icon="copy" /></Tooltip>', render: () => <div className="av-row" style={{ gap: 32, paddingTop: 44, paddingBottom: 60 }}><Tooltip content="Copy account ID"><IconButton label="Copy" icon="copy" /></Tooltip><Tooltip content="Collapse sidebar" placement="right"><IconButton label="Collapse" icon="collapse" /></Tooltip><span style={{ color: 'var(--av-text-tertiary)' }}>Fix the <Definition term="blast radius">Resources reachable from this identity</Definition> first.</span><span className="av-row" style={{ gap: 6, fontSize: 13, color: 'var(--av-text-secondary)' }}>Posture score<Toggletip label="About posture score">0–64 poor · 65–79 fair · 80+ good. <Link small href="#">Learn more</Link></Toggletip></span></div> }],
  },
  {
    id: 'notification', label: 'Notification', group: 'Overlays',
    description: 'Inline notices (info, success, warning, error, subtle) and toasts. Errors announce assertively. ToastProvider places toasts bottom-right.',
    imports: "import { InlineNotification, ToastProvider, useToast, Toast } from '@avistar/dashboard-ds';",
    examples: [
      { name: 'Inline kinds', code: '<InlineNotification kind="warning" title="Credentials expiring" action={<Link href="/renew">Renew</Link>}>\n  Azure service principal expires in 6 days.\n</InlineNotification>', render: () => <div className="av-stack" style={{ width: '100%' }}><InlineNotification title="Scan scheduled" action={<Link className="av-notice__action" href="#">Change</Link>}>Next full scan runs tonight at 02:00 UTC.</InlineNotification><InlineNotification kind="success" title="Guardrail applied">"Rotate keys every 90 days" now enforced on 4 clients.</InlineNotification><InlineNotification kind="warning" title="1 of 3 accounts not scanned" action={<Button size="sm" style={{ alignSelf: 'center' }}>Fix permissions</Button>}>Staging is missing permissions.</InlineNotification><InlineNotification kind="error" title="Critical exposure" action={<Link className="av-notice__action" href="#">Revoke now</Link>}>A key for ci-deploy-runner was found in a public repo.</InlineNotification><InlineNotification kind="subtle" title="New: guardrails" onDismiss={() => {}}>Block risky changes before they ship.</InlineNotification></div> },
      { name: 'Toasts (buttons fire real ones)', code: "const toast = useToast();\ntoast.show('Profile updated', { kind: 'success' });", render: () => <ToastDemo /> },
    ],
  },
  {
    id: 'progress', label: 'Progress & loading', group: 'Overlays',
    description: 'Progress bars (brand, status, indeterminate, error), spinners, inline loading, skeletons and the pixel-grid processing card for long jobs (honors reduced motion).',
    imports: "import { ProgressBar, Spinner, InlineLoading, Skeleton, ProcessingState } from '@avistar/dashboard-ds';",
    examples: [
      { name: 'Progress bars', code: '<ProgressBar label="Identity coverage" value={72} />\n<ProgressBar label="Scanning…" helper="Reading IAM roles…" />', render: () => <div className="av-stack" style={{ gap: 16, maxWidth: 460, width: '100%' }}><ProgressBar label="Identity coverage" value={72} /><ProgressBar label="Rotation compliance" value={48} tone="amber" /><ProgressBar label="MFA enforced" value={96} tone="success" /><ProgressBar label="Scanning Production Demo Account" helper="Reading IAM roles…" /><ProgressBar label="Upload" value={31} tone="error" helper="Connection lost" /></div> },
      { name: 'Spinners · inline · skeleton', render: () => <div className="av-row" style={{ alignItems: 'flex-start', gap: 32 }}><div className="av-row" style={{ gap: 24 }}><Spinner size="sm" /><Spinner /><Spinner size="lg" /></div><div className="av-stack"><InlineLoading>Syncing AWS accounts…</InlineLoading><InlineLoading live>Scan in progress · 64%</InlineLoading></div><div className="av-tile" style={{ width: 320 }}><div className="av-row"><Skeleton circle width={40} height={40} /><span className="av-stack" style={{ flex: 1, gap: 8 }}><Skeleton width="70%" /><Skeleton width="45%" height={10} /></span></div><Skeleton height={64} radius={10} /></div></div> },
      { name: 'Processing states', render: () => <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(260px,1fr))', gap: 16, width: '100%' }}><ProcessingState label="Discovering identities" time="14.2s" meta="AWS · Okta · GitHub" /><ProcessingState inverse motion="dots" label="Mapping access" time="18.4s" meta="1,284 identities · 3 hops" value={46} /><ProcessingState motion="orbit" label="Building report" time="1m 15.5s" meta="SOC 2 · quarterly access review" /><ProcessingState status="done" label="Scan finished" time="42.7s" meta="293 findings · 13 root causes" /><ProcessingState status="error" label="Scan failed" time="9.3s" meta="Role cannot be assumed. Check the trust policy." /></div> },
    ],
  },
];
