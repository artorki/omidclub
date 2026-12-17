import { Link } from 'react-router-dom';
import { SITE_CONFIG } from '../../config/site';
import { BrandWordmark } from '../brand/BrandWordmark';

export function Footer() {
  return (
    <footer className="site-footer surface-ink">
      <div className="container">
        <div className="grid-12">
          <div className="col-span-5 stack-4">
            <BrandWordmark inverted />
            <p
              style={{
                color: 'var(--color-ink-inverse-muted)',
                fontSize: 'var(--text-sm)',
                maxInlineSize: '42ch',
              }}
            >
              فضای تخصصی کشف استعداد، آموزش کارگاهی و تجربه جمعی هنر برای نوجوانان ۱۲ تا ۱۸ سال
              استان فارس.
            </p>
            <div
              style={{
                width: '120px',
                height: '3px',
                background: 'var(--gradient-brand)',
              }}
              aria-hidden="true"
            />
          </div>

          <div className="col-span-3 stack-3">
            <h2
              style={{
                fontSize: 'var(--text-xs)',
                fontWeight: 700,
                color: 'var(--color-accent-lime)',
              }}
            >
              بخش‌های وب‌سایت
            </h2>
            <ul style={{ listStyle: 'none', padding: 0, display: 'grid', gap: '4px' }}>
              {SITE_CONFIG.navigation.map((item) => (
                <li key={item.to}>
                  <Link to={item.to} className="site-footer__link">
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link to="/design-system" className="site-footer__link">
                  سیستم طراحی و توکن‌ها
                </Link>
              </li>
            </ul>
          </div>

          <div className="col-span-4 stack-3">
            <h2
              style={{
                fontSize: 'var(--text-xs)',
                fontWeight: 700,
                color: 'var(--color-accent-lime)',
              }}
            >
              ارتباط با خانه هنر نوجوان فارس
            </h2>
            <dl
              style={{
                margin: 0,
                display: 'grid',
                gap: 'var(--space-2)',
                fontSize: 'var(--text-sm)',
                color: 'var(--color-ink-inverse-muted)',
              }}
            >
              <div>
                <dt className="sr-only">نشانی</dt>
                <dd style={{ margin: 0 }}>{SITE_CONFIG.contact.address}</dd>
              </div>
              <div>
                <dt className="sr-only">تلفن</dt>
                <dd style={{ margin: 0 }}>{SITE_CONFIG.contact.phone}</dd>
              </div>
              <div>
                <dt className="sr-only">ساعات پاسخگویی</dt>
                <dd style={{ margin: 0 }}>{SITE_CONFIG.contact.hours}</dd>
              </div>
              <div>
                <dt className="sr-only">شناسه کانال</dt>
                <dd style={{ margin: 0 }}>
                  شناسه کانال اطلاع‌رسانی:{' '}
                  <span className="type-mono" style={{ color: 'var(--color-brand-green)' }}>
                    {SITE_CONFIG.contact.channelHandle}
                  </span>
                </dd>
              </div>
            </dl>
          </div>
        </div>

        <div className="site-footer__bottom">
          <span>© ۱۴۰۵ {SITE_CONFIG.fullTitle} — تمامی حقوق محفوظ است.</span>
          <span>طراحی‌شده بر پایه هویت بصری اختصاصی برند (Geometric Minimalism + Swiss Grid)</span>
        </div>
      </div>
    </footer>
  );
}
