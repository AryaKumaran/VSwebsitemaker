// Thin wrapper around `pretext` text-measurement library.
// Falls back to canvas.measureText if pretext isn't available at runtime
// so the app remains runnable even before `npm install`.
let pretextLib: any = null;
try {
  // eslint-disable-next-line @typescript-eslint/no-var-requires
  pretextLib = await import('pretext').catch(() => null);
} catch { /* ignore */ }

export interface MeasureOpts {
  font?: string;       // CSS font shorthand
  maxWidth?: number;   // px
  lineHeight?: number; // px
  maxLines?: number;
}

const ctx: CanvasRenderingContext2D | null =
  typeof document !== 'undefined'
    ? document.createElement('canvas').getContext('2d')
    : null;

export function measureText(text: string, opts: MeasureOpts = {}) {
  if (pretextLib?.measure) return pretextLib.measure(text, opts);
  if (!ctx) return { width: text.length * 8, height: opts.lineHeight ?? 16, lines: 1 };
  ctx.font = opts.font ?? '16px Inter, system-ui, sans-serif';
  const width = ctx.measureText(text).width;
  return { width, height: opts.lineHeight ?? 20, lines: 1 };
}

/** Truncate text to fit width with ellipsis (pretext-accurate when available). */
export function truncateToFit(text: string, opts: MeasureOpts) {
  if (pretextLib?.truncate) return pretextLib.truncate(text, opts);
  const max = opts.maxWidth ?? 240;
  let lo = 0, hi = text.length, fit = text;
  while (lo <= hi) {
    const mid = (lo + hi) >> 1;
    const candidate = text.slice(0, mid).trimEnd() + '…';
    const { width } = measureText(candidate, opts);
    if (width <= max) { fit = candidate; lo = mid + 1; } else { hi = mid - 1; }
  }
  return fit;
}

/** Pick the largest font size in [min,max] that fits text within width. */
export function fitFontSize(text: string, width: number, min = 32, max = 80, family = 'Inter') {
  if (pretextLib?.fitFontSize) return pretextLib.fitFontSize(text, { width, min, max, family });
  for (let size = max; size >= min; size--) {
    const { width: w } = measureText(text, { font: `${size}px ${family}` });
    if (w <= width) return size;
  }
  return min;
}

export function fitsWithinConstraints(text: string, opts: MeasureOpts) {
  const { width, lines } = measureText(text, opts);
  if (opts.maxWidth && width > opts.maxWidth && (!opts.maxLines || opts.maxLines === 1)) return false;
  if (opts.maxLines && lines > opts.maxLines) return false;
  return true;
}
