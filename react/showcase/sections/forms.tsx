import { useState } from 'react';
import {
  TextInput, PasswordInput, TextArea, NumberInput, Search, Select, Dropdown, Checkbox, Fieldset, RadioGroup, Toggle, Slider,
  DatePicker, DatePresets, FileDropzone, FileItem, Form, FormRow, FormSection, FormTitle, SettingRow, Button, Steps, providerLogos, IconButton,
} from '@avistar/dashboard-ds';
import type { Section } from '../types';

function DropdownDemo() {
  const [env, setEnv] = useState('prod');
  const [acct, setAcct] = useState('a1');
  return (
    <div className="av-row" style={{ alignItems: 'flex-start', gap: 20 }}>
      <Dropdown label="Environment" value={env} onChange={setEnv} options={[{ value: 'all', label: 'All environments' }, { value: 'prod', label: 'Production' }, { value: 'stg', label: 'Staging' }]} />
      <Dropdown ariaLabel="Account" value={acct} onChange={setAcct} style={{ minWidth: 'min(300px,100%)' }} options={[
        { value: 'a1', label: 'Production Demo Account', sub: '010545334631', logo: providerLogos.awsDark, score: 58 },
        { value: 'a2', label: 'Northwind Commerce', sub: 'alvl-vulnlab-d6a0cd', logo: providerLogos.gcp, score: 96 },
        { value: 'a3', label: 'Ashgrove Azure', sub: 'tenant 4c1e…b20', logo: providerLogos.azure, score: 78 },
      ]} />
      <Dropdown inline prefix="Severity:" ariaLabel="Severity filter" defaultValue="all" options={[{ value: 'all', label: 'All' }, { value: 'crit', label: 'Critical' }, { value: 'high', label: 'High' }]} />
    </div>
  );
}

function ChecksDemo() {
  const [sev, setSev] = useState({ Critical: true, High: true, Medium: false, Low: false });
  const vals = Object.values(sev), all = vals.every(Boolean), some = !all && vals.some(Boolean);
  return (
    <div className="av-row" style={{ alignItems: 'flex-start', gap: 40 }}>
      <Fieldset legend="Severity">
        <Checkbox label={`Select all (${vals.filter(Boolean).length} of 4)`} checked={all} indeterminate={some} onChange={c => setSev({ Critical: c, High: c, Medium: c, Low: c })} />
        {Object.entries(sev).map(([k, v]) => <Checkbox key={k} label={k} checked={v} onChange={c => setSev(s => ({ ...s, [k]: c }))} />)}
      </Fieldset>
      <div className="av-stack">
        <Checkbox label="Notify owners" helper="Email identity owners when a finding is assigned." defaultChecked />
        <Checkbox label="Managed by SSO" disabled />
        <Checkbox label="Read-only access" disabled defaultChecked />
        <Checkbox label="I confirm this role is read-only" error="Required to continue" />
      </div>
    </div>
  );
}

function UploadDemo() {
  const [files, setFiles] = useState<string[]>(['outputs.json']);
  return (
    <div className="av-stack" style={{ gap: 8, width: '100%', maxWidth: 460 }}>
      <FileDropzone title="Drop certificate or browse" hint=".PEM .CER .PFX · MAX 2 MB" accept=".pem,.cer,.pfx" onFiles={f => setFiles(x => [...x, ...f.map(y => y.name)])} />
      <FileItem name="avistar-entra.pfx" status="uploading" progress={62} onCancel={() => {}} />
      {files.map(f => <FileItem key={f} name={f} status="done" meta="4.2 KB · VALIDATED" onRemove={() => setFiles(x => x.filter(y => y !== f))} />)}
      <FileItem name="cert.txt" status="error" meta="UNSUPPORTED FILE TYPE" onRetry={() => {}} />
    </div>
  );
}

function DatesDemo() {
  const [d, setD] = useState<Date | null>(new Date(2026, 9, 14));
  const [p, setP] = useState('7d');
  return (
    <div className="av-row" style={{ alignItems: 'flex-start', gap: 24 }}>
      <div style={{ width: 240 }}><DatePicker label="Scan from" value={d} onChange={setD} /></div>
      <DatePresets value={p} onChange={setP} options={[{ value: '24h', label: 'Last 24h' }, { value: '7d', label: 'Last 7 days' }, { value: '30d', label: 'Last 30 days' }, { value: 'custom', label: 'Custom…' }]} />
      <div style={{ width: 240 }}><DatePicker label="Ends" error="Pick a date after the start" /></div>
      <div style={{ width: 240 }}><DatePicker label="Locked" disabled defaultValue={new Date(2026, 0, 1)} /></div>
    </div>
  );
}

export const forms: Section[] = [
  {
    id: 'text-input', label: 'Text input', group: 'Forms',
    description: 'Single-line field. With a label it renders the full field: label, optional marker, helper, error (aria-invalid + aria-describedby). Heights 36 / 44 / 52; mono for ids.',
    imports: "import { TextInput } from '@avistar/dashboard-ds';",
    examples: [
      { name: 'Default · invalid · states', code: '<TextInput label="Client name" placeholder="e.g. Northwind Health" helper="Shown on reports and invoices." />\n<TextInput label="Email" defaultValue="zalak@" error="Enter a full email address" />', render: () => <div className="av-stack" style={{ maxWidth: 360, width: '100%' }}><TextInput label="Client name" placeholder="e.g. Northwind Health" helper="Shown on reports and invoices." /><TextInput label="Industry" optional placeholder="Healthcare" /><TextInput label="Email" defaultValue="zalak@" error="Enter a full email address" /><TextInput defaultValue="Managed by SSO" disabled aria-label="Disabled" /><TextInput mono defaultValue="av-7f2c9d" readOnly aria-label="Read only" /></div> },
      { name: 'Sizes · with icon', render: () => <div className="av-stack" style={{ maxWidth: 360, width: '100%' }}><TextInput size="sm" placeholder="Small · 36" aria-label="Small" /><TextInput placeholder="Medium · 44" aria-label="Medium" /><TextInput size="lg" placeholder="Large · 52" aria-label="Large" /><TextInput icon="mail" placeholder="name@company.com" aria-label="Email" /></div> },
    ],
  },
  {
    id: 'password-input', label: 'Password input', group: 'Forms',
    description: 'Reveal toggle (aria-pressed) and optional 4-segment strength meter.',
    imports: "import { PasswordInput } from '@avistar/dashboard-ds';",
    examples: [{ name: 'Hidden · visible · strength', code: '<PasswordInput label="New password" strength={2} helper="Fair · add a symbol or 4 more characters" />', render: () => <div className="av-stack" style={{ maxWidth: 320, width: '100%' }}><PasswordInput label="Password" defaultValue="correct horse" /><PasswordInput label="Client secret" mono defaultVisible defaultValue="Zx8~q1Lr-2mp" /><PasswordInput label="New password" defaultValue="hunter22" strength={2} helper="Fair · add a symbol or 4 more characters" autoComplete="new-password" /></div> }],
  },
  {
    id: 'text-area', label: 'Text area', group: 'Forms',
    description: 'Multi-line text with a live counter.',
    imports: "import { TextArea } from '@avistar/dashboard-ds';",
    examples: [{ name: 'Default · counter · invalid · disabled', code: '<TextArea label="Description" maxLength={200} showCounter />', render: () => <div className="av-stack" style={{ maxWidth: 440, width: '100%' }}><TextArea label="Approval note" placeholder="Why does this identity need write access?" /><TextArea label="Description" maxLength={200} showCounter defaultValue="Read-only role used by the nightly export job." /><TextArea label="Justification" error="Add a reason before requesting access" /><TextArea aria-label="Locked" disabled defaultValue="Locked by policy" /></div> }],
  },
  {
    id: 'number-input', label: 'Number input', group: 'Forms',
    description: 'Steppers with min / max clamping and a mono unit.',
    imports: "import { NumberInput } from '@avistar/dashboard-ds';",
    examples: [{ name: 'Default · unit · invalid · disabled', code: '<NumberInput label="Key max age" unit="DAYS" min={1} max={365} defaultValue={90} />', render: () => <div className="av-row" style={{ alignItems: 'flex-start', gap: 20 }}><NumberInput label="Retention" defaultValue={30} min={1} /><NumberInput label="Key max age" unit="DAYS" defaultValue={90} min={1} max={365} /><NumberInput label="Key max age" unit="DAYS" defaultValue={400} error="Max 365 days" /><NumberInput label="Locked" defaultValue={7} disabled /></div> }],
  },
  {
    id: 'search', label: 'Search', group: 'Forms',
    description: 'Pill (client picker) and field (toolbars) variants, shortcut hint, clear button; Escape clears.',
    imports: "import { Search } from '@avistar/dashboard-ds';",
    examples: [{ name: 'Variants', code: '<Search label="Search clients" placeholder="Search clients" onChange={setQuery} />', render: () => <div className="av-stack" style={{ maxWidth: 420, width: '100%' }}><Search label="Search clients" placeholder="Search clients" /><Search label="Search identities" variant="field" placeholder="Search identities, keys, roles" /><Search label="Search" variant="field" size="sm" placeholder="Search" shortcut="⌘K" style={{ maxWidth: 280 }} /><Search label="Search clients" defaultValue="tide" /></div> }],
  },
  {
    id: 'select', label: 'Select', group: 'Forms',
    description: 'Native select with Avistar styling: best for plain lists and mobile pickers.',
    imports: "import { Select } from '@avistar/dashboard-ds';",
    examples: [{ name: 'Default · label · inline · invalid · disabled', code: "<Select label=\"Region\" helper=\"Where the role lives.\" options={[{ value: 'us-east-1', label: 'us-east-1' }]} />", render: () => <div className="av-stack" style={{ maxWidth: 280, width: '100%' }}><Select aria-label="Environment" options={[{ value: 'all', label: 'All environments' }, { value: 'prod', label: 'Production' }]} /><Select label="Region" helper="Where the role lives." options={[{ value: 'use1', label: 'us-east-1' }, { value: 'euw1', label: 'eu-west-1' }]} /><Select inline aria-label="Sort" options={[{ value: 's', label: 'Sort: Severity' }, { value: 'n', label: 'Sort: Newest' }]} /><Select label="Owner" error="Required" options={[{ value: '', label: 'Choose…' }]} /><Select aria-label="Policy" disabled options={[{ value: 'p', label: 'Managed by policy' }]} /></div> }],
  },
  {
    id: 'dropdown', label: 'Dropdown', group: 'Forms',
    description: 'Custom listbox for rich options (logo, sub line, posture score). Arrow keys, Home / End and type-ahead; Escape closes and returns focus.',
    imports: "import { Dropdown } from '@avistar/dashboard-ds';",
    examples: [
      { name: 'Default · rich · inline filter', code: "<Dropdown label=\"Environment\" value={env} onChange={setEnv}\n  options={[{ value: 'prod', label: 'Production' }, { value: 'stg', label: 'Staging' }]} />", render: () => <DropdownDemo /> },
      { name: 'Disabled · invalid', render: () => <div className="av-row" style={{ alignItems: 'flex-start', gap: 20 }}><Dropdown ariaLabel="Region" disabled defaultValue="r" options={[{ value: 'r', label: 'Region locked by policy' }]} /><Dropdown label="Owner" placeholder="Choose an owner" error="Every identity needs an owner" options={[{ value: 'z', label: 'Zalak' }, { value: 'm', label: 'Maya' }]} /></div> },
    ],
  },
  {
    id: 'checkbox', label: 'Checkbox', group: 'Forms',
    description: 'Label, helper, indeterminate (aria-checked="mixed"), disabled, invalid and grouped in a fieldset.',
    imports: "import { Checkbox, Fieldset } from '@avistar/dashboard-ds';",
    examples: [{ name: 'States (select all is live)', code: '<Checkbox label="Select all" checked={all} indeterminate={some} onChange={toggleAll} />', render: () => <ChecksDemo /> }],
  },
  {
    id: 'radio', label: 'Radio', group: 'Forms',
    description: 'Single choice. List, row and choice cards; native arrow-key behavior.',
    imports: "import { RadioGroup } from '@avistar/dashboard-ds';",
    examples: [
      { name: 'List · row · invalid', code: "<RadioGroup legend=\"Scan frequency\" defaultValue=\"6h\" options={[{ value: '6h', label: 'Every 6 hours' }, { value: 'd', label: 'Daily' }]} />", render: () => <div className="av-row" style={{ alignItems: 'flex-start', gap: 40 }}><RadioGroup legend="Scan frequency" defaultValue="6h" options={[{ value: '6h', label: 'Every 6 hours' }, { value: 'd', label: 'Daily' }, { value: 'w', label: 'Weekly' }]} /><RadioGroup label="Provider" variant="row" defaultValue="aws" options={[{ value: 'aws', label: 'AWS' }, { value: 'az', label: 'Azure' }, { value: 'gcp', label: 'GCP' }]} /><RadioGroup label="Role" error="Choose a role" options={[{ value: 'o', label: 'Owner' }, { value: 'a', label: 'Analyst' }]} /><RadioGroup label="Access" disabled defaultValue="ro" options={[{ value: 'ro', label: 'Read-only (required)' }, { value: 'rw', label: 'Read-write' }]} /></div> },
      { name: 'Choice cards', render: () => <div style={{ maxWidth: 420, width: '100%' }}><RadioGroup label="Connection method" variant="cards" defaultValue="quick" options={[{ value: 'quick', label: 'Quick connect', description: 'One-click CloudFormation stack · ~2 min' }, { value: 'manual', label: 'Manual', description: 'Create the IAM role yourself · ~5 min' }]} /></div> },
    ],
  },
  {
    id: 'toggle', label: 'Toggle', group: 'Forms',
    description: 'On / off switch with role="switch". Settings row puts the switch on the right.',
    imports: "import { Toggle } from '@avistar/dashboard-ds';",
    examples: [{ name: 'Default · small · row · disabled', code: '<Toggle label="Auto-remediate" defaultChecked />\n<Toggle row label="Weekly digest" description="Every Monday 09:00" />', render: () => <div className="av-stack" style={{ maxWidth: 420, width: '100%' }}><Toggle label="Auto-remediate" defaultChecked /><Toggle label="Slack alerts" /><Toggle size="sm" showState defaultChecked aria-label="Enabled" /><Toggle row label="Weekly digest" description="Every Monday 09:00" defaultChecked /><Toggle label="Required by org policy" defaultChecked disabled /></div> }],
  },
  {
    id: 'slider', label: 'Slider', group: 'Forms',
    description: 'Range with filled track, value readout, optional number box and scale labels.',
    imports: "import { Slider } from '@avistar/dashboard-ds';",
    examples: [{ name: 'Default · input · scale', code: '<Slider label="Alert threshold" defaultValue={65} />', render: () => <div className="av-stack" style={{ maxWidth: 420, width: '100%', gap: 24 }}><Slider label="Alert threshold" defaultValue={65} /><Slider label="Key max age (days)" withInput min={30} max={365} defaultValue={90} /><Slider label="Severity floor" min={0} max={3} defaultValue={2} formatValue={v => ['LOW', 'MEDIUM', 'HIGH', 'CRITICAL'][v]} scale={['LOW', 'MEDIUM', 'HIGH', 'CRITICAL']} /><Slider label="Locked" defaultValue={40} disabled /></div> }],
  },
  {
    id: 'date-picker', label: 'Date picker', group: 'Forms',
    description: 'Field with calendar popover. In the calendar: arrows move by day / week, PageUp / PageDown by month. Presets are filter chips.',
    imports: "import { DatePicker, DatePresets, Calendar } from '@avistar/dashboard-ds';",
    examples: [{ name: 'Single · presets · invalid · disabled', code: '<DatePicker label="Scan from" value={date} onChange={setDate} />', render: () => <DatesDemo /> }],
  },
  {
    id: 'file-uploader', label: 'File uploader', group: 'Forms',
    description: 'Drop zone (keyboard opens the picker) and file rows for uploading, validated and error states.',
    imports: "import { FileDropzone, FileItem } from '@avistar/dashboard-ds';",
    examples: [{ name: 'Drop zone and files', code: '<FileDropzone title="Drop certificate or browse" hint=".PEM .CER .PFX · MAX 2 MB" onFiles={upload} />', render: () => <UploadDemo /> }],
  },
  {
    id: 'form', label: 'Form layout', group: 'Forms',
    description: 'Stacked, two-column, sectioned, carded and multi-step forms plus settings rows.',
    imports: "import { Form, FormRow, FormSection, FormTitle, SettingRow } from '@avistar/dashboard-ds';",
    examples: [
      { name: 'Stacked', code: '<Form footer={<><Button kind="ghost">Cancel</Button><Button kind="primary" type="submit">Add client</Button></>}>…</Form>', render: () => <div style={{ maxWidth: 480, width: '100%' }}><Form onSubmit={e => e.preventDefault()} footer={<><Button kind="ghost">Cancel</Button><Button kind="primary" type="submit">Add client</Button></>}><TextInput label="Client name" placeholder="e.g. Northwind Health" /><TextInput label="Industry" optional placeholder="Healthcare" /></Form></div> },
      { name: 'Two column · sections', render: () => <div style={{ maxWidth: 560, width: '100%' }}><Form onSubmit={e => e.preventDefault()}><FormTitle>Organization</FormTitle><FormRow><TextInput label="Account name" defaultValue="Production AWS" /><Select label="Region" options={[{ value: 'use1', label: 'us-east-1' }, { value: 'euw1', label: 'eu-west-1' }]} /></FormRow><FormSection title="Security"><Toggle label="Require SSO" defaultChecked /></FormSection></Form></div> },
      { name: 'In card · multi-step', render: () => <div className="av-row" style={{ alignItems: 'flex-start', gap: 24 }}><div style={{ maxWidth: 480, width: '100%' }}><Form card onSubmit={e => e.preventDefault()} footer={<><Button kind="ghost">Cancel</Button><Button kind="primary" type="submit">Send invite</Button></>}><FormTitle>Invite member</FormTitle><TextInput label="Email" placeholder="name@company.com" /><Select label="Role" options={[{ value: 'a', label: 'Analyst' }, { value: 'o', label: 'Owner' }]} /></Form></div><div className="av-form" style={{ maxWidth: 560, width: '100%' }}><Steps current={1} steps={[{ label: 'Provider' }, { label: 'Credentials' }, { label: 'Verify' }]} /><TextInput label="Role ARN" mono placeholder="arn:aws:iam::…" /><div className="av-form__actions"><Button kind="ghost">Back</Button><Button kind="primary">Continue</Button></div></div></div> },
      { name: 'Settings rows', render: () => <div style={{ maxWidth: 640, width: '100%' }}><SettingRow title="Scan frequency" description="How often Avistar re-reads your cloud." control={<Select aria-label="Scan frequency" options={[{ value: '6h', label: 'Every 6 hours' }, { value: 'd', label: 'Daily' }]} />} /><SettingRow title="Weekly digest" description="Email summary every Monday." control={<Toggle aria-label="Weekly digest" defaultChecked />} /><SettingRow title="API key" description="Last used 2h ago." control={<IconButton label="Copy API key" icon="copy" />} /></div> },
    ],
  },
];
