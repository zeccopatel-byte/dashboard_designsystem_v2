/**
 * SAMPLE DATA for the page templates and the demo app. Not real customer data.
 * Replace with your API responses; every page takes its data as props.
 */
import type { Severity } from '../components/Tag';

export type Sev = Exclude<Severity, 'info'>;

export const sample = {
  org: 'Avistar Demo Org',
  client: 'Tidewell',
  account: 'Production Demo',
  user: { name: 'Zalak', email: 'zalak@avistar.ai' },
  posture: { score: 64, delta: 6, nextScore: 71 },
  severity: { critical: 5, high: 64, medium: 133, low: 91 } as Record<Sev, number>,
  trend: { past: [40, 62, 52, 90, 130, 120, 165, 210, 293], forecast: [310, 325, 338] },
  identityMix: [
    { label: 'Clinical & staff users', value: 1180, color: 'var(--av-text-primary)' },
    { label: 'Service accounts', value: 1904, color: '#FF4B1F' },
    { label: 'AI agents', value: 412, color: '#1FDDFF' },
    { label: 'API keys', value: 866, color: '#FFB547' },
    { label: 'OAuth apps', value: 240, color: 'var(--av-support-neutral)' },
  ],
  scanners: [
    { label: 'IAM', value: 151, color: '#F0663F' }, { label: 'S3', value: 76, color: '#C38A7E' },
    { label: 'Transmission', value: 31, color: '#93A3AB' }, { label: 'Logging', value: 35, color: '#4FC6DC' },
    { label: 'Security groups', value: 0, color: '#E6E4DF' },
  ],
  fixes: [
    { id: 'f1', severity: 'critical' as Sev, mascot: 'bucket' as const, title: 'Block public write on 2 buckets', meta: 'S3 · Production Demo', gain: 7, clears: '2 critical', effort: '~4 min' },
    { id: 'f2', severity: 'high' as Sev, mascot: 'idcard' as const, title: 'Turn on MFA for 52 console users', meta: 'IAM · Production Demo', gain: 5, clears: '52 high', effort: '~10 min' },
    { id: 'f3', severity: 'medium' as Sev, mascot: 'key' as const, title: 'Rotate 3 access keys older than 365 days', meta: 'IAM · Staging', gain: 3, clears: '3 medium', effort: '~6 min' },
  ],
  compliance: [{ name: 'SOC 2', pct: 78 }, { name: 'ISO 27001', pct: 64 }, { name: 'HIPAA', pct: 71 }, { name: 'CIS AWS', pct: 52 }],
  accounts: [
    { id: 'a1', name: 'Production Demo', provider: 'aws' as const, ref: '010545334631', score: 58, status: 'Healthy' },
    { id: 'a2', name: 'Staging', provider: 'aws' as const, ref: '220145778190', score: 71, status: 'Missing permissions' },
    { id: 'a3', name: 'Analytics', provider: 'gcp' as const, ref: 'ash-analytics-01', score: 88, status: 'Healthy' },
  ],
  activity: [
    { id: 'e1', text: 'Scan finished · 3 new findings', when: '2h ago' },
    { id: 'e2', text: 'Maya resolved "S3 versioning off"', when: '5h ago' },
    { id: 'e3', text: 'Guardrail applied to 4 clients', when: 'Yesterday' },
    { id: 'e4', text: 'Azure service principal expires in 6 days', when: 'Yesterday' },
  ],
  identities: [
    { id: 'i1', name: 'ci-deploy-runner', arn: 'arn:aws:iam::0105:role/ci', provider: 'aws' as const, kind: 'Role', why: 'Admin on 14 accounts', sub: 'Unused for 41 days', risk: 'critical' as Sev, lastUsed: '2m ago' },
    { id: 'i2', name: 'svc-billing-writer', arn: 'arn:aws:iam::0105:role/billing', provider: 'aws' as const, kind: 'Role', why: 's3:PutObject on 14 buckets', sub: '1 workload', risk: 'high' as Sev, lastUsed: '1h ago' },
    { id: 'i3', name: 'gke-node-sa', arn: 'node@prod.iam.gserviceaccount.com', provider: 'gcp' as const, kind: 'Service account', why: 'Key older than 365 days', sub: 'Owner unknown', risk: 'medium' as Sev, lastUsed: '3h ago' },
    { id: 'i4', name: 'backup-agent', arn: 'sp-7f2c-backup', provider: 'azure' as const, kind: 'Service principal', why: 'Secret expires in 6 days', sub: 'Platform team', risk: 'low' as Sev, lastUsed: '1d ago' },
  ],
  scans: [
    { id: 's1', when: 'Oct 13, 3:33 PM', took: '5m 41s', status: 'ok' as const, counts: { critical: 5, high: 64, medium: 133, low: 91 } },
    { id: 's2', when: 'Oct 13, 9:30 AM', took: '5m 12s', status: 'ok' as const, counts: { critical: 6, high: 61, medium: 130, low: 90 } },
    { id: 's3', when: 'Oct 12, 9:30 PM', took: '1m 03s', status: 'fail' as const, counts: {} },
  ],
  findings: [
    { id: 'r1', resource: 'hci-exports-prod', type: 'S3 bucket', region: 'us-east-1', items: [
      { id: 'x1', title: 'Bucket is publicly readable', severity: 'critical' as Sev, fix: 'aws s3api put-public-access-block --bucket hci-exports-prod --public-access-block-configuration BlockPublicAcls=true,IgnorePublicAcls=true,BlockPublicPolicy=true,RestrictPublicBuckets=true' },
      { id: 'x2', title: 'Versioning is off', severity: 'medium' as Sev, fix: 'aws s3api put-bucket-versioning --bucket hci-exports-prod --versioning-configuration Status=Enabled' },
    ] },
    { id: 'r2', resource: 'ci-deploy-runner', type: 'IAM role', region: 'global', items: [
      { id: 'x3', title: 'Role has AdministratorAccess', severity: 'high' as Sev, fix: 'aws iam detach-role-policy --role-name ci-deploy-runner --policy-arn arn:aws:iam::aws:policy/AdministratorAccess' },
    ] },
    { id: 'r3', resource: 'sg-0a91f', type: 'Security group', region: 'eu-west-1', items: [
      { id: 'x4', title: 'SSH open to 0.0.0.0/0', severity: 'high' as Sev, fix: 'aws ec2 revoke-security-group-ingress --group-id sg-0a91f --protocol tcp --port 22 --cidr 0.0.0.0/0' },
    ] },
  ],
  bulletins: [
    { id: 'b1', severity: 'critical' as Sev, title: 'Remote code execution in a popular CI runner image', cve: 'CVE-2026-1142', source: 'Vendor advisory', when: '2d ago', affects: 3 },
    { id: 'b2', severity: 'high' as Sev, title: 'Token leakage through misconfigured OAuth redirect', cve: 'CVE-2026-0981', source: 'Research', when: '4d ago', affects: 1 },
    { id: 'b3', severity: 'medium' as Sev, title: 'Default credentials in a managed database template', cve: 'CVE-2026-0712', source: 'Vendor advisory', when: '1w ago', affects: 0 },
  ],
  clients: [
    { id: 'c1', name: 'Tidewell', clouds: 'AWS · GCP', accounts: 2, identities: 1284, score: 64, lastScan: '2h ago' },
    { id: 'c2', name: 'Northwind Health', clouds: 'AWS · Azure', accounts: 4, identities: 2210, score: 82, lastScan: '5h ago' },
    { id: 'c3', name: 'Ashgrove Health', clouds: 'Azure · GCP', accounts: 3, identities: 960, score: 74, lastScan: '1d ago' },
    { id: 'c4', name: 'Brightline Labs', clouds: 'None yet', accounts: 0, identities: 0, score: 0, lastScan: 'Never' },
  ],
  members: [
    { email: 'zalak@avistar.ai', role: 'Owner', joined: 'Jan 4, 2026', you: true },
    { email: 'maya@avistar.ai', role: 'Admin', joined: 'Feb 11, 2026' },
    { email: 'priya@avistar.ai', role: 'Analyst', joined: 'Oct 12, 2026' },
  ] as Array<{ email: string; role: 'Owner' | 'Admin' | 'Analyst'; joined: string; you?: boolean }>,
  notifications: [
    { id: 'n1', kind: 'critical' as const, icon: 'fix' as const, title: 'Public write enabled on 2 S3 buckets', text: 'prod-uploads and partner-drop accept writes from anyone. Fix in 4 min.', when: '12 min ago', unread: true },
    { id: 'n2', kind: 'high' as const, icon: 'access' as const, title: '52 console users without MFA', text: 'Turn on MFA from IAM. About 10 minutes of work.', when: '1 h ago', unread: true },
    { id: 'n3', kind: 'scan' as const, icon: 'blog' as const, title: 'Weekly scan finished · score 64 (+6)', text: '293 open findings across 139 resources.', when: '2 h ago', unread: true },
    { id: 'n4', kind: 'bulletin' as const, icon: 'guide' as const, title: 'New advisory may affect Production Demo', text: 'CVE-2026-1142 · matched 2 buckets.', when: 'Yesterday', unread: false },
],
};

export type SampleData = typeof sample;
