import { navGlyphs, type NavGlyphName } from './navGlyphs';

/** Duo-tone sidebar glyph (line + Ion highlight + gap), 20px. */
export function NavGlyph({ name }: { name: NavGlyphName }) {
  const g = navGlyphs[name];
  return (
    <svg className="av-nav-glyph" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      {/* Static SVG fragments generated from the design system source. */}
      <g className="av-nav-glyph__hi" dangerouslySetInnerHTML={{ __html: g.hi }} />
      <g className="av-nav-glyph__line" dangerouslySetInnerHTML={{ __html: g.line }} />
      {'gap' in g && g.gap ? <path className="av-nav-glyph__gap" d={g.gap} /> : null}
    </svg>
  );
}
