import type { ReactNode } from 'react';

export interface Example {
  name: string;
  note?: string;
  render: () => ReactNode;
  /** Usage snippet shown under the example. */
  code?: string;
}

export interface Section {
  id: string;
  label: string;
  group: 'Foundations' | 'Components' | 'Forms' | 'Overlays' | 'Data' | 'Patterns' | 'Cards & charts' | 'Layouts';
  description: string;
  /** Import line(s) for the code panel. */
  imports: string;
  examples: Example[];
}
