interface BrandPatternProps {
  variant?: 'hero' | 'divider' | 'accent';
  className?: string;
}

/**
 * پترن هندسی پلکانی مورب — مستخرج مستقیم از مستند سوم هویت بصری برند
 * ریتم صعودی از سبز خلاق (#19DE47) به آبی عمیق هنری (#172497)
 * صرفاً به‌عنوان عنصر گرافیکی کنترل‌شده بدون اختلال در خوانایی متن.
 */
export function BrandPattern({ variant = 'hero', className }: BrandPatternProps) {
  const rows = variant === 'divider' ? 3 : 6;
  const cols = variant === 'divider' ? 10 : 8;

  const segments: Array<{
    key: string;
    points: string;
    opacity: number;
  }> = [];

  for (let r = 0; r < rows; r += 1) {
    for (let c = 0; c < cols; c += 1) {
      // افزایش فضای منفی و زاویه در ردیف‌های بالاتر، مطابق ریتم مستند مرجع
      if (variant === 'hero' && r === 0 && c < 2) continue;
      if (variant === 'hero' && r === 1 && c === 0) continue;

      const xBase = c * 68 + (rows - r) * 18;
      const yBase = r * 44 - c * 11 + 78;
      const width = 54 - r * 2;
      const height = 13 + r * 1.4;
      const skewY = -10 - (rows - r) * 1.6;

      const x1 = xBase;
      const y1 = yBase;
      const x2 = xBase + width;
      const y2 = yBase + skewY;
      const x3 = x2 + 6;
      const y3 = y2 + height;
      const x4 = x1 + 6;
      const y4 = y1 + height;

      segments.push({
        key: `${r}-${c}`,
        points: `${x1.toFixed(1)},${y1.toFixed(1)} ${x2.toFixed(1)},${y2.toFixed(1)} ${x3.toFixed(1)},${y3.toFixed(1)} ${x4.toFixed(1)},${y4.toFixed(1)}`,
        opacity: Math.max(0.35, 0.95 - (rows - 1 - r) * 0.08),
      });
    }
  }

  const viewHeight = variant === 'divider' ? 160 : 340;
  const gradId = `omidPatternGrad-${variant}`;

  return (
    <svg
      viewBox={`0 0 680 ${viewHeight}`}
      fill="none"
      aria-hidden="true"
      className={className}
      style={{ width: '100%', height: 'auto', display: 'block' }}
    >
      <defs>
        <linearGradient id={gradId} x1="40" y1={viewHeight} x2="640" y2="20" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#19DE47" />
          <stop offset="48%" stopColor="#0E6E8B" />
          <stop offset="100%" stopColor="#172497" />
        </linearGradient>
      </defs>
      {segments.map((seg) => (
        <polygon
          key={seg.key}
          points={seg.points}
          fill={`url(#${gradId})`}
          fillOpacity={seg.opacity}
        />
      ))}
    </svg>
  );
}
