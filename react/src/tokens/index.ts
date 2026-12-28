import { baseTokens, colorTokens, primitives, typeScale, type BaseTokenName, type ColorTokenName, type TypeStyleId } from './generated';

export * from './generated';

export type TokenName = ColorTokenName | BaseTokenName;

/** `var(--av-…)` reference for a token. Use it in inline styles so values follow the active theme. */
export function cssVar<N extends TokenName>(name: N, fallback?: string): `var(${N})` | string {
  return fallback ? `var(${name}, ${fallback})` : (`var(${name})` as `var(${N})`);
}

/** Raw value of a color token for a theme (for canvas, email, PDF and other places without CSS variables). */
export function colorValue(name: ColorTokenName, theme: 'dark' | 'light' = 'dark'): string {
  const t = colorTokens.find(x => x.name === name);
  if (!t) throw new Error(`Unknown color token ${name}`);
  return theme === 'light' ? t.light : t.dark;
}

/** Raw value of a theme-independent token (space, radius, shadow, motion…). */
export function baseValue(name: BaseTokenName): string {
  const t = baseTokens.find(x => x.name === name);
  if (!t) throw new Error(`Unknown token ${name}`);
  return t.value;
}

/** Token lookups grouped by category, e.g. `tokens.space['--av-space-4']`. */
function group(category: string) {
  return Object.fromEntries(baseTokens.filter(t => t.category === category).map(t => [t.name, t.value])) as Record<string, string>;
}
export const tokens = {
  color: colorTokens,
  primitives,
  type: typeScale,
  space: group('Space'),
  radius: group('Radius'),
  elevation: group('Elevation'),
  motion: group('Motion'),
  layout: group('Layout'),
  zIndex: group('Z-index'),
  font: group('Type'),
} as const;

/** CSS variables for one step of the type scale, for inline styles. */
export function typeStyle(id: TypeStyleId) {
  const t = typeScale.find(x => x.id === id)!;
  return {
    fontFamily: t.family === 'mono' ? 'var(--av-font-mono)' : 'var(--av-font-sans)',
    fontSize: `var(--av-type-${id}-size)`,
    fontWeight: `var(--av-type-${id}-weight)` as unknown as number,
    letterSpacing: `var(--av-type-${id}-tracking)`,
    lineHeight: `var(--av-type-${id}-leading)`,
  };
}
