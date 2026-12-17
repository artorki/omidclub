import { BrandFrame } from '../components/brand/BrandFrame';
import { BrandPattern } from '../components/brand/BrandPattern';
import { EditorialCallout } from '../components/brand/EditorialCallout';
import { Button } from '../components/ui/Button';
import { EmptyState, ErrorState, LoadingState } from '../components/ui/FeedbackStates';
import { TextInput } from '../components/ui/FormFields';
import { Tag } from '../components/ui/Tag';

const COLOR_SWATCHES = [
  { name: 'آبی عمیق هنری', token: '--color-brand-blue', hex: '#172497', textDark: false, role: 'رنگ هویتی اصلی، اقدامات کلیدی و تأکید ساختاری' },
  { name: 'سبز خلاق و زنده', token: '--color-brand-green', hex: '#19DE47', textDark: true, role: 'رنگ هویتی دوم، پویایی و گرادیان امضا' },
  { name: 'خاکستری آبی مه‌آلود', token: '--color-surface-canvas', hex: '#E7ECF0', textDark: true, role: 'سطح اصلی آرام و فضای منفی' },
  { name: 'سرمه‌ای جوهری عمیق', token: '--color-surface-ink', hex: '#0D1321', textDark: false, role: 'متن با کنتراست بالا و بخش‌های تیره' },
  { name: 'نارنجی آتشی پویا', token: '--color-accent-orange', hex: '#E15224', textDark: false, role: 'نقطه تأکید محدود (Accent) برای فراخوان‌ها' },
  { name: 'زرد لیمویی گرم', token: '--color-accent-lime', hex: '#CCDF49', textDark: true, role: 'نقطه تأکید محدود روی سطوح تیره سرمه‌ای' },
];

export function DesignSystemPage() {
  return (
    <>
      <section className="section-compact surface-canvas border-bottom-hairline">
        <div className="container stack-4">
          <EditorialCallout label="مستند زنده سیستم طراحی (Living Design System)" tone="blue" />
          <h1 className="type-display">سیستم طراحی باشگاه امید</h1>
          <p className="type-lead">
            مرجع متمرکز توکن‌های رنگ، تایپوگرافی فارسی، فرم، پترن و وضعیت‌های کامپوننت‌ها؛
            استخراج‌شده از سه سند هویت بصری برند بر پایه Geometric Minimalism و Swiss Grid.
          </p>
        </div>
      </section>

      {/* Colors */}
      <section className="section surface-elevated border-bottom-hairline">
        <div className="container stack-6">
          <h2 className="type-h2">۱. سیستم رنگ و گرادیان امضا</h2>
          <div className="grid-12">
            {COLOR_SWATCHES.map((swatch) => (
              <div key={swatch.hex} className="col-span-4 stack-2">
                <div
                  style={{
                    backgroundColor: swatch.hex,
                    color: swatch.textDark ? '#0D1321' : '#F3F6F8',
                    padding: 'var(--space-6)',
                    borderRadius: 'var(--radius-sm)',
                    border: '1px solid var(--color-border-subtle)',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 'var(--space-2)',
                  }}
                >
                  <strong>{swatch.name}</strong>
                  <span className="type-mono">{swatch.hex}</span>
                </div>
                <span className="type-mono type-sm">{swatch.token}</span>
                <p className="type-sm">{swatch.role}</p>
              </div>
            ))}
          </div>

          <div
            style={{
              background: 'var(--gradient-brand)',
              color: '#F3F6F8',
              padding: 'var(--space-6)',
              borderRadius: 'var(--radius-sm)',
              display: 'flex',
              justifyContent: 'space-between',
              flexWrap: 'wrap',
              gap: 'var(--space-4)',
            }}
          >
            <strong>گرادیان امضای برند (آبی عمیق هنری ← سبز خلاق و زنده)</strong>
            <span className="type-mono">--gradient-brand (کاربرد محدود به عناصر شاخص)</span>
          </div>
        </div>
      </section>

      {/* Components & States */}
      <section className="section surface-canvas border-bottom-hairline">
        <div className="container stack-8">
          <h2 className="type-h2">۲. کامپوننت‌های تعاملی و وضعیت‌ها</h2>

          <div className="stack-3">
            <h3 className="type-h3">دکمه‌ها (Radius: 4px — بدون Pill عمومی)</h3>
            <div className="cluster">
              <Button variant="primary">اقدام اصلی</Button>
              <Button variant="secondary">اقدام ثانویه</Button>
              <Button variant="green">تأکید سبز برند</Button>
              <Button variant="ghost">دکمه متنی</Button>
              <Button variant="primary" disabled>غیرفعال</Button>
              <Button variant="primary" loading>در حال ارسال</Button>
            </div>
          </div>

          <div className="stack-3">
            <h3 className="type-h3">برچسب‌های معنایی (Semantic Tags)</h3>
            <div className="cluster">
              <Tag tone="blue">اطلاع‌رسانی</Tag>
              <Tag tone="success">در حال ثبت‌نام</Tag>
              <Tag tone="warning">شروع به‌زودی</Tag>
              <Tag tone="orange">فراخوان</Tag>
              <Tag tone="neutral">تکمیل ظرفیت</Tag>
            </div>
          </div>

          <div className="grid-12" style={{ gap: 'var(--space-6)' }}>
            <div className="col-span-4">
              <TextInput label="ورودی استاندارد" placeholder="متن نمونه..." hint="راهنمای کوتاه زیر فیلد" />
            </div>
            <div className="col-span-4">
              <TextInput
                label="ورودی دارای خطا"
                defaultValue="0912"
                error="شماره موبایل باید ۱۱ رقمی باشد."
              />
            </div>
            <div className="col-span-4">
              <TextInput label="ورودی غیرفعال" defaultValue="قابل ویرایش نیست" disabled />
            </div>
          </div>

          <div className="grid-12" style={{ gap: 'var(--space-6)' }}>
            <div className="col-span-4">
              <LoadingState rows={2} />
            </div>
            <div className="col-span-4">
              <EmptyState
                title="وضعیت خالی (Empty)"
                description="نمایش پیام واضح و دکمه اقدام زمانی که نتیجه‌ای یافت نشود."
              />
            </div>
            <div className="col-span-4">
              <ErrorState
                title="وضعیت خطا (Error)"
                message="نمایش خطای انسانی به همراه دکمه تلاش مجدد بدون افشای خطای خام سرور."
                onRetry={() => undefined}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Geometry & Pattern */}
      <section className="section surface-elevated">
        <div className="container">
          <h2 className="type-h2" style={{ marginBlockEnd: 'var(--space-6)' }}>
            ۳. زبان هندسی و پترن اختصاصی برند
          </h2>
          <div className="grid-12" style={{ alignItems: 'center' }}>
            <div className="col-span-6">
              <BrandPattern variant="hero" />
            </div>
            <div className="col-span-6" style={{ display: 'flex', justifyContent: 'center' }}>
              <BrandFrame />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
