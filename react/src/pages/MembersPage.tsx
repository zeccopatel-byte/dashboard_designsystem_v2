import { useState } from 'react';
import { PageHeader } from '../patterns/PageHeader';
import { Button } from '../components/Button';
import { Avatar } from '../components/Avatar';
import { GridTable } from '../components/DataTable';
import { MenuButton } from '../components/MenuButton';
import { MenuItem } from '../components/Menu';
import { Modal } from '../components/Modal';
import { TextInput } from '../components/TextInput';
import { Select } from '../components/Select';
import { useOptionalToast } from '../components/Notification';
import { StatStrip } from '../cards/DashboardCards';
import { sample } from './sampleData';
import type { PageProps } from './OverviewPage';

/** Members: KPI strip, members grid table and the invite dialog. */
export function MembersPage({ data = sample }: PageProps) {
  const [members, setMembers] = useState(data.members);
  const [open, setOpen] = useState(false);
  const [email, setEmail] = useState('');
  const [role, setRole] = useState<'Analyst' | 'Admin' | 'Owner'>('Analyst');
  const valid = /.+@.+\..+/.test(email);
  const toast = useOptionalToast();
  return (
    <>
      <PageHeader eyebrow={data.org} title="Members" subtitle="People who can see and act on your clients." actions={<Button kind="primary" icon="plus" onClick={() => setOpen(true)}>Invite member</Button>} />
      <StatStrip items={[{ label: 'Members', value: members.length, sub: 'in this organization', icon: 'team', tone: 'none' }, { label: 'Owners', value: members.filter(m => m.role === 'Owner').length, sub: 'full access', icon: 'key', tone: 'ion' }, { label: 'Pending invites', value: 0, sub: 'none waiting', icon: 'member', tone: 'none' }]} />
      <GridTable label="Members" rows={members} rowKey={m => m.email} rowPadding="12px 20px" columns={[
        { key: 'm', header: 'Member', size: 'minmax(0,2fr)', render: m => <span className="av-who"><Avatar name={m.email[0]!.toUpperCase()} size="md" color="var(--av-text-secondary)" /><span style={{ fontSize: 14, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{m.email}</span>{m.you ? <span className="av-you">You</span> : null}</span> },
        { key: 'r', header: 'Role', size: 'minmax(0,1fr)', render: m => <span className={`av-role av-role--${m.role.toLowerCase()}`}>{m.role}</span> },
        { key: 'j', header: 'Joined', size: 'minmax(0,1fr)', render: m => <span style={{ fontSize: 13, color: 'var(--av-text-tertiary)' }}>{m.joined}</span> },
        { key: 'a', header: <span className="av-sr-only">Actions</span>, size: '36px', render: m => m.you ? null : <MenuButton iconOnly label={`Actions for ${m.email}`}><MenuItem>Change role</MenuItem><MenuItem danger onClick={() => setMembers(x => x.filter(y => y.email !== m.email))}>Remove</MenuItem></MenuButton> },
      ]} />
      <Modal open={open} onClose={() => setOpen(false)} title="Invite member" footer={<><Button kind="ghost" onClick={() => setOpen(false)}>Cancel</Button><Button kind="primary" disabled={!valid} onClick={() => { setMembers(x => [...x, { email, role, joined: 'Invited' }]); setOpen(false); setEmail(''); toast?.show(`Invite sent to ${email}`, { kind: 'success' }); }}>Send invite</Button></>}>
        <TextInput label="Email" type="email" placeholder="name@company.com" value={email} onChange={e => setEmail(e.target.value)} error={email && !valid ? 'Enter a full email address' : undefined} />
        <Select label="Role" value={role} onChange={e => setRole(e.target.value as typeof role)} options={[{ value: 'Analyst', label: 'Analyst' }, { value: 'Admin', label: 'Admin' }, { value: 'Owner', label: 'Owner' }]} />
      </Modal>
    </>
  );
}
