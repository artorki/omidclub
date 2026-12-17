interface ArtworkPlateProps {
  variant: 1 | 2 | 3 | 4 | 5 | 6;
  title: string;
  aspect?: 'wide' | 'square' | 'portrait';
}

/**
 * صفحات گرافیکی هندسی نمونه (Editorial Art Plates)
 * جهت نمایش ساختار گالری آنلاین بدون استفاده از تصاویر Stock کلیشه‌ای یا ادعای عکس مستند.
 * در نسخه واقعی، هر اثر با تصویر واقعی هنرجو از API جایگزین می‌شود.
 */
export function ArtworkPlate({
  variant,
  title,
  aspect = 'wide',
}: ArtworkPlateProps) {
  const height = aspect === 'portrait' ? 420 : aspect === 'square' ? 360 : 300;
  const viewBox = `0 0 480 ${height}`;

  return (
    <svg
      viewBox={viewBox}
      fill="none"
      role="img"
      aria-label={`تصویر گرافیکی نمونه برای ${title}`}
      style={{ width: '100%', height: 'auto', display: 'block' }}
    >
      <defs>
        <linearGradient id={`plateGrad-${variant}`} x1="0" y1={height} x2="480" y2="0" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#19DE47" />
          <stop offset="52%" stopColor="#0E6E8B" />
          <stop offset="100%" stopColor="#172497" />
        </linearGradient>
      </defs>

      {variant === 1 && (
        <>
          <rect width="480" height={height} fill="#0D1321" />
          <circle cx="370" cy="84" r="110" fill="#172497" />
          <path d="M56 260L128 54L332 82L274 268L56 260Z" fill={`url(#plateGrad-${variant})`} />
          <path d="M108 232L156 96L284 114L244 238L108 232Z" stroke="#E7ECF0" strokeWidth="2.5" />
          <rect x="332" y="196" width="84" height="58" fill="#CCDF49" />
          <line x1="36" y1="42" x2="210" y2="42" stroke="#E7ECF0" strokeWidth="1.5" strokeOpacity="0.45" />
        </>
      )}

      {variant === 2 && (
        <>
          <rect width="480" height={height} fill="#E7ECF0" />
          <path d="M0 240L480 96V300H0V240Z" fill="#0D1321" />
          <polygon points="84,48 250,48 220,210 54,210" fill="#172497" />
          <polygon points="116,74 218,74 198,184 96,184" stroke="#E7ECF0" strokeWidth="2" />
          <polygon points="274,64 416,102 396,188 254,150" fill="#E15224" />
          <circle cx="372" cy="232" r="36" fill="#19DE47" />
        </>
      )}

      {variant === 3 && (
        <>
          <rect width="480" height={height} fill="#172497" />
          <rect x="38" y="36" width="404" height={height - 72} stroke="#E7ECF0" strokeWidth="1.5" strokeOpacity="0.35" />
          <polygon points="74,244 198,56 322,244" fill="#0D1321" />
          <polygon points="198,56 322,244 418,128" fill="#19DE47" fillOpacity="0.88" />
          <circle cx="136" cy="96" r="28" fill="#CCDF49" />
        </>
      )}

      {variant === 4 && (
        <>
          <rect width="480" height={height} fill="#F3F6F8" />
          <circle cx="120" cy="148" r="96" fill="#0D1321" />
          <path d="M180 42L420 74L394 260L154 228L180 42Z" fill="#172497" />
          <path d="M214 82L382 104L364 222L196 200L214 82Z" fill="#E7ECF0" />
          <path d="M242 118L348 132L338 190L232 176L242 118Z" fill="#E15224" />
        </>
      )}

      {variant === 5 && (
        <>
          <rect width="480" height={height} fill="#0D1321" />
          {[0, 1, 2, 3, 4, 5, 6].map((i) => (
            <polygon
              key={i}
              points={`${42 + i * 56},${224 - i * 18} ${90 + i * 56},${206 - i * 18} ${96 + i * 56},${232 - i * 18} ${48 + i * 56},${250 - i * 18}`}
              fill={`url(#plateGrad-${variant})`}
            />
          ))}
          <circle cx="388" cy="218" r="44" stroke="#CCDF49" strokeWidth="3" />
          <circle cx="388" cy="218" r="10" fill="#19DE47" />
        </>
      )}

      {variant === 6 && (
        <>
          <rect width="480" height={height} fill="#DCE2E8" />
          <rect x="64" y="40" width="160" height={height - 80} fill="#172497" />
          <rect x="244" y="40" width="172" height="104" fill="#0D1321" />
          <rect x="244" y="160" width="172" height={height - 200} fill="#19DE47" />
          <line x1="90" y1="88" x2="198" y2="88" stroke="#E7ECF0" strokeWidth="2.5" />
          <line x1="90" y1="112" x2="170" y2="112" stroke="#CCDF49" strokeWidth="2.5" />
          <polyline points="282,92 318,92 342,68" stroke="#E15224" strokeWidth="4" />
        </>
      )}
    </svg>
  );
}
