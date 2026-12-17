import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { BrandPattern } from '../components/brand/BrandPattern';
import { EditorialCallout } from '../components/brand/EditorialCallout';
import { ErrorState, LoadingState } from '../components/ui/FeedbackStates';
import { Tag } from '../components/ui/Tag';
import { omidApi } from '../services/omidApi';
import type { Discipline } from '../types/domain';

const PILLARS = [
  {
    code: 'اصل اول',
    title: 'آموزش کارگاهی و تجربه‌محور',
    desc: 'تمرکز بر ساخت، آزمون، نقد جمعی و تجربه واقعی متریال و ابزار؛ فراتر از آموزش‌های تئوریک و کلیشه‌ای.',
  },
  {
    code: 'اصل دوم',
    title: 'احترام به شخصیت و نگاه نوجوان',
    desc: 'نه فضای کودکانه و نه فضای خشک اداری؛ محیطی حرفه‌ای که صدای مستقل و خلاقیت نوجوان را جدی می‌گیرد.',
  },
  {
    code: 'اصل سوم',
    title: 'از اتود اولیه تا ارائه عمومی',
    desc: 'هر فصل آموزشی به خروجی واقعی مانند نمایشگاه آثار، اکران فیلم کوتاه، نمایشنامه‌خوانی یا انتشار دفتر داستان می‌رسد.',
  },
];

export function AboutPage() {
  const [disciplines, setDisciplines] = useState<Discipline[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const load = async () => {
    setLoading(true);
    setError(null);
    try {
      setDisciplines(await omidApi.getDisciplines());
    } catch (err) {
      setError(err instanceof Error ? err.message : 'خطا در بارگذاری اطلاعات رشته‌ها.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void load();
  }, []);

  return (
    <>
      <section className="section surface-canvas border-bottom-hairline">
        <div className="container">
          <div className="grid-12" style={{ alignItems: 'end' }}>
            <div className="col-span-8 stack-4">
              <EditorialCallout label="درباره باشگاه امید ـ خانه هنر نوجوان فارس" tone="blue" />
              <h1 className="type-display">
                خانه هنر نوجوان فارس؛ پیوند خلاقیت، نظم و بیان معاصر
              </h1>
              <p className="type-lead">
                باشگاه امید بستری فرهنگی و هنری برای نوجوانان استان فارس است که با هدف پرورش نگاه
                زیبایی‌شناختی، کار گروهی و تولید آثار مستقل در رشته‌های گوناگون هنر طراحی شده است.
              </p>
            </div>
            <div className="col-span-4">
              <div
                style={{
                  padding: 'var(--space-5)',
                  backgroundColor: 'var(--color-surface-elevated)',
                  borderInlineStart: '3px solid var(--color-brand-green)',
                }}
              >
                <p className="type-sm">
                  توضیحات رسالت و ساختار رشته‌ها در این صفحه بر پایه محتوای نمونه نمایشی تنظیم شده و
                  آماده جایگذاری با اساسنامه و معرفی رسمی مجموعه است.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section surface-elevated border-bottom-hairline">
        <div className="container">
          <div className="section-header">
            <div className="section-header__main">
              <span className="type-label">رویکرد و ارزش‌های پایه</span>
              <h2 className="type-h1">چگونه در باشگاه امید کار می‌کنیم؟</h2>
            </div>
          </div>

          <div className="grid-12">
            {PILLARS.map((pillar) => (
              <div
                key={pillar.code}
                className="col-span-4 stack-3"
                style={{
                  paddingBlockStart: 'var(--space-5)',
                  borderBlockStart: '2px solid var(--color-brand-blue)',
                }}
              >
                <span className="type-label">{pillar.code}</span>
                <h3 className="type-h3">{pillar.title}</h3>
                <p className="type-body">{pillar.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section surface-canvas border-bottom-hairline" aria-labelledby="about-disc-heading">
        <div className="container">
          <div className="section-header">
            <div className="section-header__main">
              <span className="type-label">گروه‌های تخصصی (ساختار نمونه)</span>
              <h2 id="about-disc-heading" className="type-h1">
                رشته‌های هنری فعال و محورهای تمرینی
              </h2>
            </div>
            <div className="section-header__action">
              <Link to="/programs" className="btn btn--primary btn--sm">
                مشاهده برنامه دوره‌ها
              </Link>
            </div>
          </div>

          {error ? (
            <ErrorState message={error} onRetry={load} />
          ) : loading ? (
            <LoadingState rows={4} />
          ) : (
            <div className="editorial-list">
              {disciplines.map((disc) => (
                <article key={disc.id} className="editorial-row" style={{ alignItems: 'start' }}>
                  <div className="col-span-4 stack-2">
                    <div className="cluster">
                      <span className="type-label">{disc.code}</span>
                      <Tag tone="neutral">محتوای نمونه</Tag>
                    </div>
                    <h3 className="type-h2">{disc.title}</h3>
                    <span className="type-sm">{disc.formatNote}</span>
                  </div>

                  <div className="col-span-5 stack-3">
                    <p className="type-body">{disc.shortDesc}</p>
                    <div className="cluster" style={{ gap: '8px' }}>
                      {disc.focusAreas.map((area) => (
                        <Tag key={area} tone="blue">
                          {area}
                        </Tag>
                      ))}
                    </div>
                  </div>

                  <div className="col-span-3" style={{ display: 'flex', justifyContent: 'flex-end' }}>
                    <Link
                      to={`/programs?discipline=${disc.id}`}
                      className="btn btn--secondary btn--sm"
                    >
                      <span>کارگاه‌های این رشته</span>
                      <ArrowLeft size={14} strokeWidth={1.75} aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      <section className="section-compact surface-elevated">
        <div className="container">
          <div style={{ maxWidth: '520px', opacity: 0.75 }}>
            <BrandPattern variant="divider" />
          </div>
        </div>
      </section>
    </>
  );
}
