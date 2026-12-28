import { useState } from 'react';
import { PageHeader } from '../patterns/PageHeader';
import { EmptyState } from '../patterns/EmptyState';
import { Button } from '../components/Button';
import { Search } from '../components/Search';
import { ContentSwitcher } from '../components/ContentSwitcher';
import { DataTable } from '../components/DataTable';
import { Tile } from '../components/Tile';
import { StatStrip } from '../cards/DashboardCards';
import { ScoreDonut } from '../charts/Charts';
import { sample } from './sampleData';
import type { PageProps } from './OverviewPage';

/** All clients (MSP portfolio): KPI strip, start-here tile, client cards or list. */
export function PortfolioPage({ data = sample, onNavigate }: PageProps) {
  const [q, setQ] = useState('');
  const [view, setView] = useState<'cards' | 'list'>('cards');
  const list = data.clients.filter(c => c.name.toLowerCase().includes(q.toLowerCase()));
  const scored = data.clients.filter(c => c.accounts);
  return (
    <>
      <PageHeader eyebrow={`${data.org} · ${data.clients.length} clients`} title="Your clients"
        actions={<><Search label="Search clients" placeholder="Search clients" value={q} onChange={setQ} style={{ width: 'min(320px,100%)' }} /><ContentSwitcher label="View" value={view} onChange={setView} options={[{ value: 'cards', label: 'Cards', icon: 'grid' }, { value: 'list', label: 'List', icon: 'list' }]} /></>} />
      <StatStrip items={[{ label: 'Average posture', value: Math.round(scored.reduce((a, c) => a + c.score, 0) / (scored.length || 1)), sub: 'across scored clients', icon: 'rank', tone: 'ion' }, { label: 'Clients at risk', value: scored.filter(c => c.score < 65).length, sub: 'score under 65', icon: 'threat', tone: 'signal' }, { label: 'Cloud accounts', value: data.clients.reduce((a, c) => a + c.accounts, 0), sub: 'connected', icon: 'cloud', tone: 'none' }]} />
      <Tile glow="signal" eyebrow="Start here" title={`${data.clients[0]?.name} has the lowest score`} text="Close its two public buckets to lift the portfolio average." />
      {list.length === 0 ? <EmptyState title={`No clients match "${q}"`} actions={<Button kind="ghost" onClick={() => setQ('')}>Clear search</Button>} /> : view === 'cards' ? (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(min(100%,260px),1fr))', gap: 16 }}>
          {list.map(c => (
            <button key={c.id} type="button" className="av-tile av-tile--clickable" onClick={() => onNavigate?.('overview')} style={{ alignItems: 'stretch' }}>
              <span className="av-row" style={{ justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <span className="av-stack" style={{ gap: 4 }}><span className="av-tile__title">{c.name}</span><span className="av-tile__text">{c.clouds}</span></span>
                {c.accounts ? <ScoreDonut score={c.score} size={72} numberSize={20} /> : null}
              </span>
              <span className="av-tile__text">{c.accounts} accounts · {c.identities.toLocaleString()} identities · last scan {c.lastScan}</span>
              <span className="av-link av-link--standalone" style={{ fontSize: 13 }}>{c.accounts ? 'Open client →' : 'Connect a cloud →'}</span>
            </button>
          ))}
        </div>
      ) : (
        <DataTable caption="Clients" rows={list} rowKey={c => c.id} onRowClick={() => onNavigate?.('overview')} columns={[
          { key: 'name', header: 'Client', sortable: true, render: c => <span className="av-table__primary">{c.name}</span> },
          { key: 'clouds', header: 'Clouds' },
          { key: 'accounts', header: 'Accounts', numeric: true, sortable: true },
          { key: 'score', header: 'Posture', numeric: true, sortable: true, render: c => (c.accounts ? c.score : '—') },
        ]} />
      )}
    </>
  );
}
