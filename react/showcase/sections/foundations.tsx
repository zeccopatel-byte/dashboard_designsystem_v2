import { colorTokens, baseTokens, typeScale, primitives, Icon, iconPaths, type IconName, NavGlyph, navGlyphs, type NavGlyphName, mascots, icons3d, brandMark, providerLogos, useTheme, typeStyle } from '@avistar/dashboard-ds';
import type { Section } from '../types';

function Swatches({ category }: { category: string }) {
  const { resolvedTheme } = useTheme();
  const rows = colorTokens.filter(t => t.category === category);
  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(min(100%,180px),1fr))', gap: 10, width: '100%' }}>
      {rows.map(t => (
        <div key={t.name} style={{ display: 'flex', flexDirection: 'column', gap: 3, fontSize: 12 }}>
          {/^(#|rgba?\(|color-mix|linear-gradient|radial-gradient)/.test(resolvedTheme === 'light' ? t.light : t.dark)
            ? <span style={{ height: 48, borderRadius: 10, border: '1px solid var(--av-border-subtle-00)', background: `var(${t.name})`, marginBottom: 6 }} />
            : <span className="av-mono" style={{ height: 48, display: 'flex', alignItems: 'center', padding: '0 10px', borderRadius: 10, border: '1px dashed var(--av-border-subtle-01)', marginBottom: 6, fontSize: 11, color: 'var(--av-text-helper)' }}>non-color value</span>}
          <span style={{ fontWeight: 500 }}>{t.name.replace('--av-', '')}</span>
          <span className="av-mono" style={{ fontSize: 11, color: 'var(--av-text-helper)' }}>{resolvedTheme === 'light' ? t.light : t.dark}</span>
          <span style={{ color: 'var(--av-text-tertiary)' }}>{t.usage}</span>
        </div>
      ))}
    </div>
  );
}

const categories = [...new Set(colorTokens.map(t => t.category))];

export const foundations: Section[] = [
  {
    id: 'tokens-color', label: 'Color tokens', group: 'Foundations',
    description: `${colorTokens.length} semantic color tokens with dark (default) and light values, generated from ds/av-tokens.js. Components only reference these variables, so switching the theme recolors everything.`,
    imports: "import { colorTokens, cssVar, colorValue } from '@avistar/dashboard-ds';",
    examples: categories.map(c => ({ name: c, render: () => <Swatches category={c} />, code: c === 'Background' ? "<div style={{ background: cssVar('--av-layer-01') }} />\ncolorValue('--av-text-primary', 'light') // '#141414'" : undefined })),
  },
  {
    id: 'tokens-palette', label: 'Palette', group: 'Foundations',
    description: 'Primitive steps behind the semantic tokens. Use semantic tokens in product code; primitives are for charts, PDFs and places without CSS variables.',
    imports: "import { primitives } from '@avistar/dashboard-ds';",
    examples: Object.entries(primitives).map(([fam, steps]) => ({
      name: fam,
      render: () => (
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, width: '100%' }}>
          {Object.entries(steps).map(([k, v]) => <span key={k} style={{ flex: '1 1 64px', minWidth: 64, display: 'flex', flexDirection: 'column', gap: 4, fontSize: 11 }}><span style={{ height: 40, borderRadius: 8, background: v as string, border: '1px solid var(--av-border-subtle-00)' }} /><b style={{ fontWeight: 500 }}>{k}</b><span className="av-mono" style={{ color: 'var(--av-text-helper)' }}>{v as string}</span></span>)}
        </div>
      ),
    })),
  },
  {
    id: 'tokens-type', label: 'Typography', group: 'Foundations',
    description: 'Inter for UI and data, JetBrains Mono for labels, ids and numbers in tags. Each step is exposed as --av-type-<id>-size / -weight / -tracking / -leading.',
    imports: "import { typeScale, typeStyle } from '@avistar/dashboard-ds';",
    examples: [{
      name: 'Type scale',
      render: () => (
        <div className="av-stack" style={{ gap: 18, width: '100%' }}>
          {typeScale.map(t => (
            <div key={t.id} style={{ display: 'grid', gridTemplateColumns: 'minmax(0,180px) minmax(0,1fr)', gap: 16, alignItems: 'baseline' }}>
              <span className="av-mono" style={{ fontSize: 11, color: 'var(--av-text-helper)' }}>{t.label}<br />{t.size} · {t.weight}</span>
              <span style={typeStyle(t.id)}>{t.sample}</span>
            </div>
          ))}
        </div>
      ),
      code: "<h1 style={typeStyle('heading-01')}>Overview</h1>",
    }],
  },
  {
    id: 'tokens-space', label: 'Space, radius, elevation', group: 'Foundations',
    description: 'Theme-independent tokens: spacing (4px base), radius, shadows, motion, layout and z-index.',
    imports: "import { tokens, baseValue } from '@avistar/dashboard-ds';",
    examples: ['Space', 'Radius', 'Elevation', 'Motion', 'Layout', 'Z-index'].map(cat => ({
      name: cat,
      render: () => (
        <div className="av-stack" style={{ gap: 8, width: '100%' }}>
          {baseTokens.filter(t => t.category === cat).map(t => (
            <div key={t.name} style={{ display: 'grid', gridTemplateColumns: 'minmax(0,200px) minmax(0,1fr) minmax(0,1fr)', gap: 12, alignItems: 'center', fontSize: 12 }}>
              <span className="av-mono">{t.name}</span>
              {cat === 'Space' ? <i style={{ display: 'block', height: 10, width: `var(${t.name})`, borderRadius: 3, background: 'var(--av-gradient-brand)' }} />
                : cat === 'Radius' ? <i style={{ display: 'block', width: 56, height: 36, border: '1px solid var(--av-border-strong-02)', borderRadius: `var(${t.name})` }} />
                : cat === 'Elevation' ? <i style={{ display: 'block', width: 80, height: 36, borderRadius: 10, background: 'var(--av-layer-01)', boxShadow: `var(${t.name})` }} />
                : <span className="av-mono" style={{ color: 'var(--av-text-secondary)' }}>{t.value}</span>}
              <span style={{ color: 'var(--av-text-tertiary)' }}>{t.usage}</span>
            </div>
          ))}
        </div>
      ),
    })),
  },
  {
    id: 'icons', label: 'Icons & art', group: 'Foundations',
    description: 'Line icons (24px grid, round caps, currentColor), duo-tone nav glyphs, v4 mascots, 3D icons, the gradient brand mark and provider logos.',
    imports: "import { Icon, NavGlyph, mascots, icons3d, brandMark, providerLogos } from '@avistar/dashboard-ds';",
    examples: [
      { name: 'Line set', code: '<Icon name="shield" size={20} />\n<Icon name="bell" title="Notifications" />', render: () => (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(96px,1fr))', gap: 10, width: '100%' }}>
          {(Object.keys(iconPaths) as IconName[]).map(n => <div key={n} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8, padding: '14px 6px 10px', border: '1px solid var(--av-border-subtle-00)', borderRadius: 14, background: 'var(--av-layer-01)' }}><Icon name={n} size={20} /><span className="av-mono" style={{ fontSize: 10.5, color: 'var(--av-text-helper)' }}>{n}</span></div>)}
        </div>
      ) },
      { name: 'Nav glyphs', code: '<NavGlyph name="findings" />', render: () => (
        <div className="av-row" style={{ gap: 18 }}>{(Object.keys(navGlyphs) as NavGlyphName[]).map(n => <span key={n} className="av-nav-item" aria-current={n === 'overview' ? 'page' : undefined} style={{ width: 'auto' }}><NavGlyph name={n} /><span className="av-nav-item__label">{n}</span></span>)}</div>
      ) },
      { name: 'Mascots · v4', code: '<img src={mascots.shield} alt="" />', render: () => (
        <div className="av-row" style={{ gap: 12 }}>{Object.entries(mascots).map(([k, v]) => <span key={k} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6 }}><span className="av-mascot av-mascot--lg" style={{ backgroundImage: `url(${v})` }} /><span className="av-mono" style={{ fontSize: 10.5, color: 'var(--av-text-helper)' }}>{k}</span></span>)}</div>
      ) },
      { name: '3D icons', render: () => (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(88px,1fr))', gap: 10, width: '100%' }}>{Object.entries(icons3d).map(([k, v]) => <span key={k} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6 }}><img src={v} alt="" width={36} height={36} style={{ objectFit: 'contain' }} /><span className="av-mono" style={{ fontSize: 10, color: 'var(--av-text-helper)' }}>{k}</span></span>)}</div>
      ) },
      { name: 'Brand & providers', render: () => (
        <div className="av-row" style={{ gap: 24 }}><img src={brandMark} alt="Avistar" width={34} height={30} /><span className="av-wordmark" style={{ display: 'block', width: 110, height: 18 }} />{(['awsDark', 'gcp', 'azure'] as const).map(p => <img key={p} src={providerLogos[p]} alt={p} height={20} />)}</div>
      ) },
    ],
  },
];
