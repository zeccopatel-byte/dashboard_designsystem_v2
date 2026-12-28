import { type HTMLAttributes, type ReactNode } from 'react';
import { cx } from '../utils/cx';
import { icons3d, mascots, type Icon3dName, type MascotName } from '../assets';

export type CardGlow = 'none' | 'ion' | 'signal' | 'hero';

export interface CardProps extends HTMLAttributes<HTMLElement> {
  /** Radial glow: ion (positive / interactive), signal (attention), hero (dual, score card). */
  glow?: CardGlow;
  /** Line-weave corner texture: top-right, bottom-left or both. */
  weave?: 'none' | 'tr' | 'bl' | 'both';
  /** Element to render. @default 'section' */
  as?: 'section' | 'article' | 'div';
}

/** Dashboard card (`.av-card`): 16px radius, layer-01, hairline, optional glow and weave. */
export function Card({ glow = 'none', weave = 'none', as = 'section', className, children, ...rest }: CardProps) {
  const Tag = as;
  return (
    <Tag className={cx('av-card', glow !== 'none' && `av-card--glow-${glow}`, className)} {...rest}>
      {weave === 'tr' || weave === 'both' ? <Weave /> : null}
      {weave === 'bl' || weave === 'both' ? <Weave position="bl" /> : null}
      {children}
    </Tag>
  );
}

/** Line-weave corner texture. Decorative. */
export function Weave({ position = 'tr' }: { position?: 'tr' | 'bl' }) {
  return <div className={cx('av-weave', position === 'bl' && 'av-weave--bl')} aria-hidden="true" />;
}

export interface CardHeaderProps extends Omit<HTMLAttributes<HTMLDivElement>, 'title'> {
  title: ReactNode;
  subtitle?: ReactNode;
  /** 3D icon (40px) from icons-3d, or an image URL. */
  icon?: Icon3dName | (string & {});
  /** Show the icon inside a 44px tile instead of bare. */
  tile?: boolean;
  /** Heading level of the title. @default 2 */
  level?: 2 | 3 | 4;
  /** Right-side slot (link, menu, switcher). */
  action?: ReactNode;
}

/** Card head: 3D icon or tile, title 18/600, sub 13. */
export function CardHeader({ title, subtitle, icon, tile, level = 2, action, className, ...rest }: CardHeaderProps) {
  const H = `h${level}` as 'h2';
  const src = icon ? (icon in icons3d ? icons3d[icon as Icon3dName] : icon) : undefined;
  return (
    <div className={cx('av-card__head', className)} {...rest}>
      {src ? (tile ? <span className="av-card__tile"><img src={src} alt="" /></span> : <img className="av-card__glyph" src={src} alt="" />) : null}
      <span className="av-card__heading"><H className="av-card__title">{title}</H>{subtitle ? <span className="av-card__sub">{subtitle}</span> : null}</span>
      {action ? <span style={{ marginLeft: 'auto' }}>{action}</span> : null}
    </div>
  );
}

export interface MascotProps { name: MascotName; size?: 'sm' | 'md' | 'lg' | 'xl' | 'hero'; bare?: boolean; className?: string }

/** Mascot tile (constant light backdrop in both themes). Decorative. */
export function Mascot({ name, size = 'md', bare, className }: MascotProps) {
  return <span className={cx('av-mascot', `av-mascot--${size}`, bare && 'av-mascot--bare', className)} style={{ backgroundImage: `url(${mascots[name]})` }} aria-hidden="true" />;
}

/** Lower-case severity pill used on fix cards and bulletins (`.av-sev-pill`). */
export function SeverityPill({ severity }: { severity: 'critical' | 'high' | 'medium' | 'low' }) {
  return <span className={cx('av-sev-pill', `av-sev-pill--${severity}`)}>{severity}</span>;
}
