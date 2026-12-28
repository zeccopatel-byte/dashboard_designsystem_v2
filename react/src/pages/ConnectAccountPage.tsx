import { useState } from 'react';
import { PageHeader } from '../patterns/PageHeader';
import { Button } from '../components/Button';
import { Steps } from '../components/Steps';
import { SelectableTile } from '../components/Tile';
import { RadioGroup } from '../components/RadioGroup';
import { TextInput } from '../components/TextInput';
import { CodeSnippet } from '../components/CodeSnippet';
import { ProcessingState } from '../components/Progress';
import { EmptyState } from '../patterns/EmptyState';
import { Card } from '../cards/Card';
import { providerLogos } from '../assets';
import type { PageProps } from './OverviewPage';

type Provider = 'aws' | 'gcp' | 'azure';

/** Connect account flow: pick provider → set up access → verify → connected. */
export function ConnectAccountPage({ onNavigate }: PageProps) {
  const [step, setStep] = useState(0);
  const [provider, setProvider] = useState<Provider>('aws');
  const [method, setMethod] = useState('quick');
  const [arn, setArn] = useState('');
  const arnOk = /^arn:aws:iam::\d{12}:role\/.+/.test(arn);
  const next = () => setStep(s => s + 1);
  return (
    <>
      <PageHeader eyebrow="Connect account" title="Connect a cloud" subtitle="Read-only access. Avistar never writes to your cloud." />
      <Steps current={step} steps={[{ label: 'Pick provider' }, { label: 'Set up access' }, { label: 'Verify' }, { label: 'Connected' }]} />
      <Card>
        {step === 0 ? (
          <div className="av-stack" style={{ gap: 16 }}>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(min(100%,180px),1fr))', gap: 12 }}>
              {(['aws', 'gcp', 'azure'] as const).map(p => <SelectableTile key={p} title={p === 'aws' ? 'AWS' : p === 'gcp' ? 'GCP' : 'Azure'} text={p === 'aws' ? 'IAM role · ~2 min' : p === 'gcp' ? 'Service account · ~3 min' : 'App registration · ~4 min'} logo={p === 'aws' ? providerLogos.awsDark : providerLogos[p]} selected={provider === p} onSelectedChange={() => setProvider(p)} />)}
            </div>
            <div className="av-form__actions"><Button kind="primary" iconRight="arrow" onClick={next}>Continue</Button></div>
          </div>
        ) : step === 1 ? (
          <div className="av-stack" style={{ gap: 16, maxWidth: 560 }}>
            <RadioGroup label="Connection method" variant="cards" value={method} onChange={setMethod} options={[{ value: 'quick', label: 'Quick connect', description: 'One-click CloudFormation stack · ~2 min' }, { value: 'manual', label: 'Manual', description: 'Create the IAM role yourself · ~5 min' }]} />
            {method === 'manual' ? <CodeSnippet>aws iam create-role --role-name AvistarReadOnly --assume-role-policy-document file://trust.json</CodeSnippet> : null}
            <TextInput label="Role ARN" mono placeholder="arn:aws:iam::123456789012:role/AvistarReadOnly" value={arn} onChange={e => setArn(e.target.value)} error={arn && !arnOk ? 'Enter a valid role ARN: arn:aws:iam::<account>:role/<name>' : undefined} />
            <TextInput label="External ID" mono readOnly defaultValue="av-7f2c9d" helper="Paste it into the trust policy." />
            <div className="av-form__actions"><Button kind="ghost" onClick={() => setStep(0)}>Back</Button><Button kind="primary" disabled={!arnOk} onClick={() => { next(); setTimeout(() => setStep(3), 2500); }}>Verify</Button></div>
          </div>
        ) : step === 2 ? (
          <ProcessingState label="Checking read-only access" time="2.4s" meta="AssumeRole · ListRoles · GetBucketPolicy" />
        ) : (
          <EmptyState art="shield" title="Account connected" text="First scan starts now. We'll notify you when it's done." actions={<Button kind="primary" iconRight="arrow" onClick={() => onNavigate?.('scans')}>View first scan</Button>} />
        )}
      </Card>
    </>
  );
}
