interface EditorialCalloutProps {
  label: string;
  code?: string;
  tone?: 'blue' | 'green' | 'orange' | 'ink' | 'lime';
}

const TONE_COLOR_MAP: Record<NonNullable<EditorialCalloutProps['tone']>, string> = {
  blue: 'var(--color-brand-blue)',
  green: 'var(--color-brand-green-ink)',
  orange: 'var(--color-accent-orange-ink)',
  ink: 'var(--color-ink-primary)',
  lime: 'var(--color-accent-lime)',
};

/**
 * نشانگر تحریریه‌ای با خط و نقطه انتهایی (مستخرج از سیستم معرفی رنگ در مستند دوم برند)
 */
export function EditorialCallout({
  label,
  code,
  tone = 'blue',
}: EditorialCalloutProps) {
  return (
    <div className="editorial-callout" style={{ color: TONE_COLOR_MAP[tone] }}>
      <div className="cluster" style={{ gap: '8px' }}>
        <span style={{ fontSize: 'var(--text-xs)', fontWeight: 700 }}>{label}</span>
        {code ? (
          <span className="type-mono" style={{ opacity: 0.8 }}>
            {code}
          </span>
        ) : null}
      </div>
      <div className="editorial-callout__line" aria-hidden="true">
        <span className="editorial-callout__dot" />
        <span className="editorial-callout__rule" />
      </div>
    </div>
  );
}
