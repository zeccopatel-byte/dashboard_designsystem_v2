import { type HTMLAttributes, type ReactNode } from 'react';
import { cx } from '../utils/cx';

export interface AvatarProps extends HTMLAttributes<HTMLSpanElement> {
  /** Initials (1–2 letters) or a full name to derive them from. */
  name: string;
  size?: 'sm' | 'default' | 'md' | 'lg';
  /** Rounded square for orgs, clients and workloads. */
  square?: boolean;
  /** Initials color (token var). */
  color?: string;
  /** Online presence dot. */
  presence?: boolean;
  /** Image instead of initials. */
  src?: string;
}

export function initials(name: string) {
  const parts = name.trim().split(/[\s@._-]+/).filter(Boolean);
  if (parts.length === 1 && parts[0]!.length <= 2) return parts[0]!.toUpperCase();
  return ((parts[0]?.[0] ?? '') + (parts.length > 1 ? parts[1]![0] : '')).toUpperCase();
}

/** Initials avatar (`.av-avatar`). */
export function Avatar({ name, size = 'default', square, color, presence, src, className, style, ...rest }: AvatarProps) {
  return (
    <span className={cx('av-avatar', size !== 'default' && `av-avatar--${size}`, square && 'av-avatar--square', className)} style={{ color, ...style }} role="img" aria-label={name} {...rest}>
      {src ? <img src={src} alt="" style={{ width: '100%', height: '100%', borderRadius: 'inherit', objectFit: 'cover' }} /> : <span aria-hidden="true">{initials(name)}</span>}
      {presence ? <span className="av-avatar__presence" aria-hidden="true" /> : null}
    </span>
  );
}

/** Overlapping avatars with a "+N" overflow. */
export function AvatarStack({ names, max = 3, colors }: { names: ReadonlyArray<string>; max?: number; colors?: ReadonlyArray<string> }) {
  const shown = names.slice(0, max);
  const more = names.length - shown.length;
  return (
    <span className="av-avatar-stack" role="group" aria-label={`${names.length} people`}>
      {shown.map((n, i) => <Avatar key={n + i} name={n} size="md" color={colors?.[i]} />)}
      {more > 0 ? <span className="av-avatar av-avatar--md" style={{ color: 'var(--av-text-tertiary)' }} aria-label={`${more} more`}>+{more}</span> : null}
    </span>
  );
}

/** Avatar with name and email. */
export function UserChip({ name, email, presence, avatar }: { name: ReactNode; email?: ReactNode; presence?: boolean; avatar?: string }) {
  return (
    <div className="av-user">
      <Avatar name={avatar ?? (typeof name === 'string' ? name : '?')} size="md" presence={presence} />
      <span className="av-user__text"><span className="av-user__name">{name}</span>{email ? <span className="av-user__mail">{email}</span> : null}</span>
    </div>
  );
}
