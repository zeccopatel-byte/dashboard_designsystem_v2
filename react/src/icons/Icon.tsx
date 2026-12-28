import type { SVGProps } from 'react';
import { iconPaths, type IconName } from './paths';
import { cx } from '../utils/cx';

export interface IconProps extends Omit<SVGProps<SVGSVGElement>, 'name'> {
  /** Icon from the Avistar line set. */
  name: IconName;
  /** Pixel size (square). @default 16 */
  size?: number;
  /** Stroke width. @default 1.8 */
  strokeWidth?: number;
  /** Fill the shape instead of stroking it (play, solid glyphs). */
  filled?: boolean;
  /** Accessible name. Without it the icon is decorative (aria-hidden). */
  title?: string;
}

/** Line icon. Same output as `ic()` in the design system source: 24px grid, round caps, currentColor. */
export function Icon({ name, size = 16, strokeWidth = 1.8, filled = false, title, className, ...rest }: IconProps) {
  return (
    <svg
      className={cx('av-icon', className)}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill={filled ? 'currentColor' : 'none'}
      stroke={filled ? 'none' : 'currentColor'}
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden={title ? undefined : true}
      role={title ? 'img' : undefined}
      aria-label={title}
      focusable="false"
      {...rest}
    >
      <path d={iconPaths[name]} />
    </svg>
  );
}
