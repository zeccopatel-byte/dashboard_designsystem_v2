// Avistar Dashboard DS · av-tsx.js — turns every documented HTML snippet into a ready-to-paste React + TypeScript component.
// Usage: AvTSX.convert(html, 'Breadcrumb', 'Context switcher (top bar)') → string of TSX.
// Output keeps the exact markup and av-* classes, so it renders identically with tokens.css + components.css.
(function () {
  const VOID = new Set(['area', 'base', 'br', 'col', 'embed', 'hr', 'img', 'input', 'link', 'meta', 'source', 'track', 'wbr']);
  const ATTR = {
    class: 'className', for: 'htmlFor', tabindex: 'tabIndex', readonly: 'readOnly', maxlength: 'maxLength', minlength: 'minLength',
    colspan: 'colSpan', rowspan: 'rowSpan', autocomplete: 'autoComplete', autofocus: 'autoFocus', spellcheck: 'spellCheck',
    contenteditable: 'contentEditable', crossorigin: 'crossOrigin', enctype: 'encType', srcset: 'srcSet', inputmode: 'inputMode',
    allowfullscreen: 'allowFullScreen', frameborder: 'frameBorder', novalidate: 'noValidate', datetime: 'dateTime', 'accept-charset': 'acceptCharset',
    'xlink:href': 'xlinkHref', 'xml:space': 'xmlSpace', 'xmlns:xlink': 'xmlnsXlink', viewbox: 'viewBox', preserveaspectratio: 'preserveAspectRatio',
  };
  const NUM = new Set(['tabIndex', 'colSpan', 'rowSpan', 'maxLength', 'minLength', 'rows', 'cols', 'size', 'span', 'start', 'aria-valuenow', 'aria-valuemin', 'aria-valuemax', 'aria-level', 'aria-setsize', 'aria-posinset', 'aria-colcount', 'aria-rowcount', 'aria-colindex', 'aria-rowindex']);
  const BOOL = new Set(['disabled', 'hidden', 'multiple', 'required', 'open', 'autofocus', 'novalidate', 'readonly', 'allowfullscreen', 'default']);
  const camel = s => s.replace(/[-:]([a-z])/g, (m, c) => c.toUpperCase());
  const q = s => JSON.stringify(s);
  // JSX attribute: plain quotes when safe, an expression otherwise (quotes, backslashes, entities, newlines).
  const av = v => (/["\\&\n{}]/.test(v) ? `{${q(v)}}` : `"${v}"`);

  function styleObj(css) {
    const map = new Map(); let custom = false;
    css.split(';').forEach(decl => {
      const i = decl.indexOf(':'); if (i < 0) return;
      const k = decl.slice(0, i).trim(), v = decl.slice(i + 1).trim(); if (!k) return;
      if (k.startsWith('--')) custom = true;
      const key = k.startsWith('--') ? q(k) : camel(k.toLowerCase().replace(/^-ms-/, 'ms-'));
      map.delete(key); // later declarations win, as in CSS
      map.set(key, q(v));
    });
    const body = `{ ${[...map].map(([k, v]) => `${k}: ${v}`).join(', ')} }`;
    return custom ? `{${body} as CSSProperties}` : `{${body}}`;
  }

  function attrs(el) {
    const tag = el.tagName.toLowerCase(), list = [];
    let selectDefault = null;
    for (const a of Array.from(el.attributes)) {
      let n = a.name, v = a.value;
      if (/^on[a-z]+$/.test(n)) continue; // inline handlers: wire your own onClick / onChange
      if (n === 'style') { if (v.trim()) list.push(`style=${styleObj(v)}`); continue; }
      if (n === 'checked') { list.push('defaultChecked'); continue; }
      if (n === 'value' && (tag === 'input' || tag === 'select')) { list.push(`defaultValue=${av(v)}`); continue; }
      if (n === 'selected' && tag === 'option') { selectDefault = true; continue; }
      if (n.startsWith('aria-') && v === '' && /^aria-(expanded|pressed|selected|checked|hidden|current|disabled|busy|haspopup)$/.test(n)) v = 'true';
      const key = ATTR[n] || (n.startsWith('aria-') || n.startsWith('data-') ? n : n.includes('-') || n.includes(':') ? camel(n) : n);
      if (BOOL.has(n) && (v === '' || v === n)) { list.push(ATTR[n] || n); continue; }
      if (NUM.has(key) && /^-?\d+(\.\d+)?$/.test(v.trim())) { list.push(`${key}={${v.trim()}}`); continue; }
      list.push(`${key}=${av(v)}`);
    }
    return { list, selectDefault };
  }

  function text(t) {
    if (!t) return '';
    if (/[{}<>&]/.test(t)) return `{${q(t)}}`;
    return t;
  }

  function node(n, ind) {
    const pad = '  '.repeat(ind);
    if (n.nodeType === 3) {
      const t = n.nodeValue;
      if (!t.trim()) return /\n/.test(t) ? '' : (t ? `${pad}{' '}` : '');
      const pre = n.parentElement && n.parentElement.closest && n.parentElement.closest('pre,textarea');
      if (pre) return `${pad}{${q(t)}}`;
      const body = t.replace(/\s+/g, ' ');
      const lead = /^\s/.test(t) ? `{' '}` : '', trail = /\s$/.test(t) ? `{' '}` : '';
      return pad + lead + text(body.trim()) + trail;
    }
    if (n.nodeType === 8) return `${pad}{/* ${n.nodeValue.trim().replace(/\*\//g, '* /')} */}`;
    if (n.nodeType !== 1) return '';
    const tag = n.tagName.toLowerCase() === n.tagName ? n.tagName : n.tagName.toLowerCase();
    const realTag = n.namespaceURI === 'http://www.w3.org/2000/svg' ? n.tagName : tag;
    // Unknown tags (e.g. a stray "<grad>" in doc text): the browser shows only their content, so emit only the content.
    if (n.namespaceURI !== 'http://www.w3.org/2000/svg' && !tag.includes('-') && document.createElement(tag) instanceof HTMLUnknownElement) {
      return Array.from(n.childNodes).map(c => node(c, ind)).filter(Boolean).join('\n');
    }
    const { list } = attrs(n);
    if (realTag === 'select') {
      const sel = Array.from(n.querySelectorAll('option')).find(o => o.hasAttribute('selected'));
      if (sel && !list.some(a => a.startsWith('defaultValue'))) list.push(`defaultValue=${av(sel.getAttribute('value') ?? sel.textContent)}`);
    }
    if (realTag === 'textarea') {
      const v = n.textContent;
      if (v) list.push(`defaultValue={${q(v)}}`);
      return `${pad}<textarea${list.length ? ' ' + list.join(' ') : ''} />`;
    }
    const open = `<${realTag}${list.length ? ' ' + list.join(' ') : ''}`;
    if (VOID.has(tag) || !n.childNodes.length) return `${pad}${open} />`;
    const kids = Array.from(n.childNodes).map(c => node(c, ind + 1)).filter(Boolean);
    const inline = kids.length === 1 && !kids[0].trim().startsWith('<') && kids[0].trim().length < 80;
    if (inline) return `${pad}${open}>${kids[0].trim()}</${realTag}>`;
    return `${pad}${open}>\n${kids.join('\n')}\n${pad}</${realTag}>`;
  }

  function pascal(...parts) {
    const s = parts.join(' ').normalize('NFKD').replace(/[^A-Za-z0-9]+/g, ' ').trim().split(/\s+/).map(w => w[0].toUpperCase() + w.slice(1)).join('');
    return /^[A-Za-z]/.test(s) ? s : 'Av' + s;
  }

  function jsx(html, ind) {
    const tpl = document.createElement('template');
    tpl.innerHTML = html.trim();
    const kids = Array.from(tpl.content.childNodes).map(c => node(c, ind)).filter(s => s && s.trim());
    return kids;
  }

  /** One variant → a typed React component. */
  function convert(html, page, variant) {
    const name = pascal(page || 'Avistar', variant || 'Example');
    const kids = jsx(html, 3);
    const single = kids.length === 1 && kids[0].trim().startsWith('<');
    const body = single ? kids[0].replace(/^ {6}/, '').split('\n').map((l, i) => (i ? l.replace(/^ {2}/, '') : l)).join('\n')
      : `<>\n${kids.map(k => k.replace(/^ {2}/gm, '')).join('\n')}\n    </>`;
    const needsAssets = /assets\//.test(html);
    return [
      `// ${page} · ${variant} · Avistar Dashboard DS v2`,
      `// Needs tokens.css + components.css (sidebar ▸ Downloads)${needsAssets ? '. Image paths point to /assets; copy that folder to your public dir.' : '.'}`,
      body.includes('CSSProperties') ? `import type { CSSProperties, JSX } from 'react';` : `import type { JSX } from 'react';`,
      ``,
      `export function ${name}(): JSX.Element {`,
      `  return (`,
      `    ${body}`,
      `  );`,
      `}`,
      ``,
    ].join('\n');
  }

  /** Many variants in one file (no duplicate imports or names). */
  function bundle(items) {
    const seen = new Map();
    const parts = items.map(({ html, page, variant }) => {
      let c = convert(html, page, variant).split('\n').filter(l => !l.startsWith('import type') && !l.startsWith('// Needs')).join('\n');
      const m = /export function (\w+)/.exec(c);
      if (m) { const n = seen.get(m[1]) || 0; seen.set(m[1], n + 1); if (n) c = c.replace(`export function ${m[1]}`, `export function ${m[1]}${n + 1}`); }
      return c;
    });
    return [
      '// Avistar Dashboard DS v2 · every documented example as a React + TypeScript component.',
      '// Needs tokens.css + components.css. Image paths point to /assets; copy that folder to your public dir.',
      "import type { CSSProperties, JSX } from 'react';",
      '',
      ...parts,
    ].join('\n');
  }

  window.AvTSX = { convert, bundle, pascal };
})();
