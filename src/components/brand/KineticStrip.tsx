interface KineticStripProps {
  items: string[];
  tone?: 'green' | 'lime' | 'ink';
}

/**
 * نوار تایپوگرافی پویا (Kinetic Typography Strip)
 * ریتم پیوسته، آرام و قابل توقف هنگام Hover یا Reduced Motion
 */
export function KineticStrip({ items, tone = 'green' }: KineticStripProps) {
  const repeated = [...items, ...items, ...items];

  return (
    <div
      className={`kinetic-strip kinetic-strip--${tone}`}
      aria-hidden="true"
    >
      <div className="kinetic-strip__track">
        {repeated.map((label, idx) => (
          <span key={`${label}-${idx}`} className="kinetic-strip__item">
            <span>{label}</span>
            <span className="kinetic-strip__slash" />
          </span>
        ))}
      </div>
    </div>
  );
}
