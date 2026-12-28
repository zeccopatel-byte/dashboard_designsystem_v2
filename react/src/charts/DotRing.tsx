import { useEffect, useRef, type CSSProperties } from 'react';
import { useTheme } from '../themes/ThemeProvider';

const BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];

export interface DotRingProps {
  /** Segment values (any scale; they are normalized). */
  values: ReadonlyArray<number>;
  /** One color per segment. CSS colors or `var(--av-…)` tokens. */
  colors: ReadonlyArray<string>;
  /** Brand gradient on the first segment (Ion → Signal) with the second as the track (score rings). */
  gradient?: boolean;
  /** Dim every segment except this index. */
  highlight?: number;
  /** Diameter in px. @default 160 */
  size?: number;
  /** Sweep-in animation. Off when the user prefers reduced motion. @default true */
  animate?: boolean;
  /** Accessible description, e.g. "Posture 64 of 100". */
  label: string;
  className?: string;
  style?: CSSProperties;
}

function resolve(el: HTMLElement, c: string) {
  const m = /^var\((--[^)]+)\)$/.exec(c);
  return m ? getComputedStyle(el).getPropertyValue(m[1]!).trim() || '#3A3A40' : c;
}

function draw(el: HTMLCanvasElement, values: ReadonlyArray<number>, colors: ReadonlyArray<string>, opt: { sweep: number; grad?: boolean; hi?: number }) {
  const d = Math.min(2, window.devicePixelRatio || 1), W = Math.round(el.clientWidth * d), H = Math.round(el.clientHeight * d);
  if (!W || !H) return;
  if (el.width !== W || el.height !== H) { el.width = W; el.height = H; }
  const ctx = el.getContext('2d');
  if (!ctx) return;
  ctx.clearRect(0, 0, W, H);
  const cols = colors.map(c => resolve(el, c)), n = values.length, tot = values.reduce((a, b) => a + b, 0) || 1, cum: number[] = [];
  let acc = 0;
  values.forEach(v => { cum.push(acc); acc += v / tot; });
  const cx = W / 2, cy = H / 2, ro = Math.min(W, H) * 0.48, ri = ro * 0.6, cell = Math.max(3 * d, Math.round(W / 56)), gap = 0.014;
  for (let y = 0; y < H; y += cell) for (let x = 0; x < W; x += cell) {
    const dx = x + cell / 2 - cx, dy = y + cell / 2 - cy, r = Math.hypot(dx, dy);
    if (r < ri || r > ro) continue;
    let a = (Math.atan2(dy, dx) + Math.PI / 2) / (Math.PI * 2);
    if (a < 0) a += 1;
    if (a > opt.sweep) continue;
    let s = -1;
    for (let i = n - 1; i >= 0; i--) if (a >= cum[i]!) { s = i; break; }
    if (s < 0 || values[s]! <= 0) continue;
    const st = cum[s]!, en = s < n - 1 ? cum[s + 1]! : 1;
    if (a < st + gap / 2 || a > en - gap / 2) continue;
    const m = 1 - Math.abs((r - (ri + ro) / 2) / ((ro - ri) / 2));
    const lit = 0.35 + 0.65 * (m * 0.6 + (0.5 + 0.5 * Math.cos((a - 0.15) * Math.PI * 2)) * 0.4);
    let col = cols[s] ?? '#3A3A40';
    if (opt.grad && s === 0) {
      const t = Math.min(1, (a - st) / Math.max(0.001, en - st)), A = [31, 221, 255], Z = [255, 75, 31];
      col = `rgb(${A.map((c, i) => Math.round(c + (Z[i]! - c) * t)).join(',')})`;
    }
    const th = BAYER[((x / cell | 0) % 4) * 4 + ((y / cell | 0) % 4)]! / 16, on = lit > th, trk = opt.grad && s === 1;
    const sz = trk ? cell * 0.62 : on ? cell * 0.82 : cell * 0.38, dim = opt.hi != null && opt.hi !== s ? 0.22 : 1;
    ctx.fillStyle = col;
    ctx.globalAlpha = trk ? 0.85 : (on ? 0.95 : 0.5) * dim;
    ctx.fillRect(x + (cell - sz) / 2, y + (cell - sz) / 2, sz, sz);
  }
  ctx.globalAlpha = 1;
}

/** Dot-matrix (Bayer-dithered) ring from av-charts.js. Redraws on theme change and resize. */
export function DotRing({ values, colors, gradient, highlight, size = 160, animate = true, label, className, style }: DotRingProps) {
  const ref = useRef<HTMLCanvasElement>(null);
  const { resolvedTheme } = useTheme();
  const key = JSON.stringify([values, colors, gradient, highlight]);
  const drawn = useRef(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const reduce = typeof window.matchMedia === 'function' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let raf = 0;
    if (animate && !reduce && !drawn.current) {
      const t0 = performance.now(), D = 1100;
      const step = (now: number) => {
        const q = Math.min(1, (now - t0) / D), e = 1 - Math.pow(1 - q, 3);
        draw(el, values, colors, { sweep: e, grad: gradient, hi: highlight });
        if (q < 1) raf = requestAnimationFrame(step); else drawn.current = true;
      };
      raf = requestAnimationFrame(step);
    } else {
      // Wait a frame so token colors of a theme switch are applied before reading them.
      raf = requestAnimationFrame(() => draw(el, values, colors, { sweep: 1, grad: gradient, hi: highlight }));
    }
    const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(() => draw(el, values, colors, { sweep: 1, grad: gradient, hi: highlight })) : null;
    ro?.observe(el);
    return () => { cancelAnimationFrame(raf); ro?.disconnect(); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key, resolvedTheme, animate]);
  return <canvas ref={ref} role="img" aria-label={label} className={className} style={{ width: size, height: size, display: 'block', ...style }} />;
}
