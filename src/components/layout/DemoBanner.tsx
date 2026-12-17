import { useState } from 'react';
import { appEnv } from '../../config/env';

export function DemoBanner() {
  const [dismissed, setDismissed] = useState(false);

  if (appEnv.dataMode !== 'demo' || dismissed) {
    return null;
  }

  return (
    <aside className="demo-banner" aria-label="اطلاعیه حالت نمایشی">
      <div className="container demo-banner__inner">
        <div className="demo-banner__text">
          <span className="demo-banner__dot" aria-hidden="true" />
          <span>
            حالت پیش‌نمایش فعال است: محتوای فعلی نمونه است و پس از اتصال به{' '}
            <strong style={{ color: 'var(--color-ink-inverse)' }}>
              Google Apps Script &amp; Google Sheets
            </strong>{' '}
            به‌طور خودکار از شیت مجموعه خوانده می‌شود.
          </span>
        </div>
        <button
          type="button"
          className="demo-banner__close"
          onClick={() => setDismissed(true)}
        >
          بستن
        </button>
      </div>
    </aside>
  );
}
