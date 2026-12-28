import { useState } from 'react';
import { PageHeader } from '../patterns/PageHeader';
import { Button } from '../components/Button';
import { DataTable } from '../components/DataTable';
import { MenuButton } from '../components/MenuButton';
import { MenuItem, MenuSeparator } from '../components/Menu';
import { Modal } from '../components/Modal';
import { TextInput } from '../components/TextInput';
import { useOptionalToast } from '../components/Notification';
import { StatStrip } from '../cards/DashboardCards';
import { sample } from './sampleData';
import type { PageProps } from './OverviewPage';

/** Manage clients: KPI strip, clients table with row actions, add and typed-confirm remove. */
export function ClientsPage({ data = sample }: PageProps) {
  const [clients, setClients] = useState(data.clients);
  const [adding, setAdding] = useState(false);
  const [removing, setRemoving] = useState<null | (typeof clients)[number]>(null);
  const [typed, setTyped] = useState('');
  const [name, setName] = useState('');
  const toast = useOptionalToast();
  return (
    <>
      <PageHeader eyebrow={data.org} title="Manage clients" subtitle={`${clients.length} clients · ${clients.reduce((a, c) => a + c.accounts, 0)} cloud accounts`} actions={<><Button>Portfolio report</Button><Button kind="primary" icon="plus" onClick={() => setAdding(true)}>Add client</Button></>} />
      <StatStrip items={[{ label: 'Clients', value: clients.length, sub: `${clients.filter(c => !c.accounts).length} without clouds`, icon: 'blkOrg', tone: 'none' }, { label: 'Identities', value: clients.reduce((a, c) => a + c.identities, 0).toLocaleString(), sub: 'across all clients', icon: 'users', tone: 'ion' }, { label: 'Needs attention', value: clients.filter(c => c.accounts && c.score < 65).length, sub: 'score under 65', icon: 'threat', tone: 'signal' }]} />
      <DataTable caption="Clients" rows={clients} rowKey={c => c.id} columns={[
        { key: 'name', header: 'Client', sortable: true, render: c => <><span className="av-table__primary">{c.name}</span><span className="av-table__id">{c.clouds}</span></> },
        { key: 'accounts', header: 'Accounts', numeric: true, sortable: true },
        { key: 'identities', header: 'Identities', numeric: true, sortable: true, render: c => c.identities.toLocaleString() },
        { key: 'score', header: 'Posture', numeric: true, sortable: true, render: c => (c.accounts ? <span className={c.score >= 80 ? 'av-posture--good' : c.score >= 65 ? 'av-posture--fair' : 'av-posture--poor'}>{c.score}</span> : '—') },
        { key: 'lastScan', header: 'Last scan', numeric: true },
        { key: 'actions', header: 'Actions', hideHeader: true, width: 52, render: c => (
          <MenuButton iconOnly label={`Actions for ${c.name}`}>
            <MenuItem icon="edit">Rename</MenuItem><MenuItem icon="report">Download report</MenuItem><MenuSeparator />
            <MenuItem icon="trash" danger onClick={() => { setTyped(''); setRemoving(c); }}>Remove client</MenuItem>
          </MenuButton>
        ) },
      ]} />
      <Modal open={adding} onClose={() => setAdding(false)} title="Add client" footer={<><Button kind="ghost" onClick={() => setAdding(false)}>Cancel</Button><Button kind="primary" disabled={!name.trim()} onClick={() => { setClients(x => [...x, { id: `c${Date.now()}`, name: name.trim(), clouds: 'None yet', accounts: 0, identities: 0, score: 0, lastScan: 'Never' }]); setAdding(false); setName(''); toast?.show('Client added', { kind: 'success' }); }}>Add client</Button></>}>
        <TextInput label="Client name" placeholder="e.g. Northwind Health" value={name} onChange={e => setName(e.target.value)} />
      </Modal>
      <Modal open={!!removing} danger onClose={() => setRemoving(null)} title={`Remove ${removing?.name}?`} footer={<><Button onClick={() => setRemoving(null)}>Cancel</Button><Button kind="danger-solid" disabled={typed !== removing?.name} onClick={() => { setClients(x => x.filter(c => c.id !== removing?.id)); setRemoving(null); toast?.show('Client removed'); }}>Remove client</Button></>}>
        Its accounts, scans and findings are deleted. This can't be undone.
        <TextInput label={<>Type <b>{removing?.name}</b> to confirm</>} value={typed} onChange={e => setTyped(e.target.value)} autoComplete="off" />
      </Modal>
    </>
  );
}
