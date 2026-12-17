import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowUpLeft } from 'lucide-react';
import { ArtworkPlate } from '../components/brand/ArtworkPlate';
import { BrandFrame } from '../components/brand/BrandFrame';
import { BrandPattern } from '../components/brand/BrandPattern';
import { EditorialCallout } from '../components/brand/EditorialCallout';
import { PreRegistrationDialog } from '../components/features/PreRegistrationDialog';
import { Button } from '../components/ui/Button';
import { ErrorState, LoadingState } from '../components/ui/FeedbackStates';
import { Tag } from '../components/ui/Tag';
import { SITE_CONFIG } from '../config/site';
import { omidApi } from '../services/omidApi';
import type {
  ArticleItem,
  ArtworkItem,
  Discipline,
  ProgramItem,
} from '../types/domain';
import {
  ARTICLE_CATEGORY_LABELS,
  DISCIPLINE_LABELS,
  PROGRAM_STATUS_LABELS,
  PROGRAM_TYPE_LABELS,
} from '../utils/persian';

export function HomePage() {
  const [disciplines, setDisciplines] = useState<Discipline[]>([]);
  const [programs, setPrograms] = useState<ProgramItem[]>([]);
  const [artworks, setArtworks] = useState<ArtworkItem[]>([]);
  const [articles, setArticles] = useState<ArticleItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedProgram, setSelectedProgram] = useState<ProgramItem | null>(null);

  const loadData = async () => {
    setLoading(true);
    setError(null);
    try {
      const [d, p, a, j] = await Promise.all([
        omidApi.getDisciplines(),
        omidApi.getPrograms(),
        omidApi.getArtworks(),
        omidApi.getArticles(),
      ]);
      setDisciplines(d);
      setPrograms(p);
      setArtworks(a);
      setArticles(j);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : 'در دریافت اطلاعات صفحه نخست خطایی رخ داد.'
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void loadData();
  }, []);

  return (
    <>
      {/* 1. Asymmetric Editorial Hero */}
      <section className="hero" aria-labelledby="hero-heading">
        <div className="hero__pattern-wrap">
          <BrandPattern variant="hero" />
        </div>
        <div className="container">
          <div className="hero__grid">
            <div className="hero__content">
              <EditorialCallout
                label={SITE_CONFIG.brandSubtitle}
                code="FARS YOUTH ART HOUSE"
                tone="blue"
              />

              <h1 id="hero-heading" className="type-display">
                جایی برای تجربه جدی هنر، گفت‌وگو و خلق آثار معاصر نوجوانان
              </h1>

              <p className="type-lead">
                باشگاه امید فضای کارگاهی، نمایشگاهی و تحریریه‌ای برای نوجوانان استان فارس است تا
                در کنار مربیان تخصصی، از نخستین اتود تا ارائه اثر در گالری و صحنه را به‌صورت منظم
                تجربه کنند.
              </p>

              <div className="cluster">
                <Link to="/membership" className="btn btn--primary btn--lg">
                  <span>درخواست عضویت نوجوانان</span>
                  <ArrowUpLeft size={18} strokeWidth={1.75} aria-hidden="true" />
                </Link>
                <Link to="/programs" className="btn btn--secondary btn--lg">
                  مشاهده دوره‌ها و رویدادها
                </Link>
              </div>

              <div className="hero__meta-strip">
                <div className="hero__meta-item">
                  <span className="hero__meta-label">مخاطبان اصلی</span>
                  <span className="hero__meta-value">{SITE_CONFIG.ageRangeLabel}</span>
                </div>
                <div className="hero__meta-item">
                  <span className="hero__meta-label">محدوده فعالیت</span>
                  <span className="hero__meta-value">{SITE_CONFIG.province}</span>
                </div>
                <div className="hero__meta-item">
                  <span className="hero__meta-label">رویکرد آموزشی</span>
                  <span className="hero__meta-value">کارگاهی، پروژه‌محور و جمعی</span>
                </div>
              </div>
            </div>

            <div className="hero__visual">
              <BrandFrame />
            </div>
          </div>
        </div>
      </section>

      {error ? (
        <section className="section surface-elevated">
          <div className="container">
            <ErrorState message={error} onRetry={loadData} />
          </div>
        </section>
      ) : loading ? (
        <section className="section surface-elevated">
          <div className="container">
            <LoadingState rows={4} />
          </div>
        </section>
      ) : (
        <>
          {/* 2. Disciplines Swiss Editorial Index */}
          <section className="section surface-elevated border-bottom-hairline" aria-labelledby="disciplines-heading">
            <div className="container">
              <div className="section-header">
                <div className="section-header__main">
                  <span className="type-label">رشته‌های هنری و کارگاه‌ها</span>
                  <h2 id="disciplines-heading" className="type-h1">
                    شش مسیر برای کشف بیان شخصی
                  </h2>
                </div>
                <div className="section-header__action">
                  <Link to="/about" className="btn btn--ghost">
                    <span>معرفی کامل رشته‌ها و رویکرد باشگاه</span>
                    <ArrowLeft size={16} strokeWidth={1.75} aria-hidden="true" />
                  </Link>
                </div>
              </div>

              <div className="editorial-list">
                {disciplines.map((disc) => (
                  <article key={disc.id} className="editorial-row">
                    <div className="col-span-1">
                      <span
                        className="type-h3"
                        style={{
                          color:
                            disc.accentColor === 'orange'
                              ? 'var(--color-accent-orange-ink)'
                              : disc.accentColor === 'green'
                                ? 'var(--color-brand-green-ink)'
                                : 'var(--color-brand-blue)',
                        }}
                      >
                        {disc.code}
                      </span>
                    </div>
                    <div className="col-span-4">
                      <h3 className="type-h3">{disc.title}</h3>
                    </div>
                    <div className="col-span-5">
                      <p className="type-sm">{disc.shortDesc}</p>
                    </div>
                    <div className="col-span-2" style={{ display: 'flex', justifyContent: 'flex-end' }}>
                      <Link
                        to={`/programs?discipline=${disc.id}`}
                        className="btn btn--ghost btn--sm"
                      >
                        <span>دوره‌ها</span>
                        <ArrowLeft size={14} strokeWidth={1.75} aria-hidden="true" />
                      </Link>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </section>

          {/* 3. Active Programs & Workshops */}
          <section className="section surface-canvas border-bottom-hairline" aria-labelledby="programs-heading">
            <div className="container">
              <div className="section-header">
                <div className="section-header__main">
                  <span className="type-label">تقویم آموزشی و رویدادها (نمونه)</span>
                  <h2 id="programs-heading" className="type-h1">
                    دوره‌ها، کارگاه‌ها و فراخوان‌های پیش‌رو
                  </h2>
                </div>
                <div className="section-header__action">
                  <Link to="/programs" className="btn btn--secondary btn--sm">
                    همه دوره‌ها و فیلتر پیشرفته
                  </Link>
                </div>
              </div>

              <div className="editorial-list">
                {programs.slice(0, 4).map((prg) => (
                  <article key={prg.id} className="editorial-row">
                    <div className="col-span-5 stack-2">
                      <div className="cluster" style={{ gap: '8px' }}>
                        <Tag tone="blue">{PROGRAM_TYPE_LABELS[prg.type]}</Tag>
                        <Tag
                          tone={
                            prg.status === 'open'
                              ? 'success'
                              : prg.status === 'upcoming'
                                ? 'warning'
                                : 'neutral'
                          }
                        >
                          {PROGRAM_STATUS_LABELS[prg.status]}
                        </Tag>
                      </div>
                      <h3 className="type-h3">{prg.title}</h3>
                      <p className="type-sm">{prg.summary}</p>
                    </div>

                    <div className="col-span-4 stack-2">
                      <span className="type-sm" style={{ color: 'var(--color-ink-primary)', fontWeight: 600 }}>
                        {DISCIPLINE_LABELS[prg.disciplineId]}
                      </span>
                      <span className="type-sm">{prg.scheduleLabel}</span>
                      <span className="type-sm">{prg.ageRange} — {prg.sessionsCount}</span>
                    </div>

                    <div className="col-span-3" style={{ display: 'flex', justifyContent: 'flex-end' }}>
                      {prg.status === 'full' ? (
                        <Button variant="secondary" size="sm" disabled>
                          تکمیل ظرفیت
                        </Button>
                      ) : (
                        <Button
                          variant="primary"
                          size="sm"
                          onClick={() => setSelectedProgram(prg)}
                        >
                          پیش‌ثبت‌نام
                        </Button>
                      )}
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </section>

          {/* 4. Asymmetric Editorial Gallery Spread */}
          <section className="section surface-elevated border-bottom-hairline" aria-labelledby="gallery-heading">
            <div className="container">
              <div className="section-header">
                <div className="section-header__main">
                  <span className="type-label">نمایشگاه آنلاین آثار (نمونه گرافیکی)</span>
                  <h2 id="gallery-heading" className="type-h1">
                    گزیده‌ای از فضای گالری آثار نوجوانان
                  </h2>
                </div>
                <div className="section-header__action">
                  <Link to="/gallery" className="btn btn--ghost">
                    <span>ورود به گالری کامل</span>
                    <ArrowLeft size={16} strokeWidth={1.75} aria-hidden="true" />
                  </Link>
                </div>
              </div>

              <div className="gallery-spread">
                {artworks.slice(0, 3).map((art, index) => (
                  <Link
                    key={art.id}
                    to={`/gallery?artwork=${art.id}`}
                    className={`gallery-item ${
                      index === 0
                        ? 'gallery-item--featured'
                        : index === 1
                          ? 'gallery-item--secondary'
                          : 'gallery-item--third'
                    }`}
                  >
                    <div className="gallery-item__frame">
                      <ArtworkPlate
                        variant={art.plateVariant}
                        title={art.title}
                        aspect={index === 0 ? 'wide' : 'square'}
                      />
                    </div>
                    <div className="gallery-item__meta">
                      <div>
                        <h3 className="type-h3">{art.title}</h3>
                        <p className="type-sm">{art.artistDisplay} — {art.medium}</p>
                      </div>
                      <Tag tone="neutral">{DISCIPLINE_LABELS[art.disciplineId]}</Tag>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </section>

          {/* 5. Journal & Calls Editorial List */}
          <section className="section surface-canvas" aria-labelledby="journal-heading">
            <div className="container">
              <div className="section-header">
                <div className="section-header__main">
                  <span className="type-label">مجله، اخبار و فراخوان‌ها</span>
                  <h2 id="journal-heading" className="type-h1">
                    تازه‌ترین یادداشت‌ها و اطلاعیه‌ها
                  </h2>
                </div>
                <div className="section-header__action">
                  <Link to="/journal" className="btn btn--ghost">
                    <span>آرشیو کامل مجله</span>
                    <ArrowLeft size={16} strokeWidth={1.75} aria-hidden="true" />
                  </Link>
                </div>
              </div>

              <div className="grid-12">
                {articles.slice(0, 3).map((article) => (
                  <article
                    key={article.slug}
                    className="col-span-4 stack-3"
                    style={{
                      paddingBlockStart: 'var(--space-5)',
                      borderBlockStart: '2px solid var(--color-ink-primary)',
                    }}
                  >
                    <div className="cluster" style={{ justifyContent: 'space-between' }}>
                      <Tag tone={article.category === 'call' ? 'orange' : 'blue'}>
                        {ARTICLE_CATEGORY_LABELS[article.category]}
                      </Tag>
                      <span className="type-sm">{article.publishedLabel}</span>
                    </div>
                    <h3 className="type-h3">
                      <Link to={`/journal/${article.slug}`}>{article.title}</Link>
                    </h3>
                    <p className="type-sm">{article.excerpt}</p>
                    <Link to={`/journal/${article.slug}`} className="btn btn--ghost btn--sm">
                      <span>مطالعه متن</span>
                      <ArrowLeft size={14} strokeWidth={1.75} aria-hidden="true" />
                    </Link>
                  </article>
                ))}
              </div>
            </div>
          </section>

          {/* 6. Deep Ink Navy Membership Invitation Band */}
          <section
            className="section surface-ink"
            aria-labelledby="join-heading"
            style={{ overflow: 'hidden' }}
          >
            <div className="container">
              <div className="grid-12" style={{ alignItems: 'center' }}>
                <div className="col-span-7 stack-5">
                  <EditorialCallout
                    label="عضویت در خانه هنر نوجوان فارس"
                    tone="lime"
                  />
                  <h2
                    id="join-heading"
                    className="type-h1"
                    style={{ color: 'var(--color-ink-inverse)' }}
                  >
                    آماده‌ای مسیر هنری خودت را به‌صورت منظم شروع کنی؟
                  </h2>
                  <p
                    style={{
                      color: 'var(--color-ink-inverse-muted)',
                      maxInlineSize: '56ch',
                    }}
                  >
                    اگر بین ۱۲ تا ۱۸ سال سن داری و به یکی از رشته‌های تجسمی، سینما، تئاتر، گرافیک،
                    ادبیات یا موسیقی علاقه‌مندی، فرم عضویت را تکمیل کن تا در گروه‌های کارگاهی و
                    فراخوان‌های فصل جدید همراه شوی.
                  </p>
                  <div className="cluster">
                    <Link to="/membership" className="btn btn--lime btn--lg">
                      <span>شروع فرم عضویت</span>
                      <ArrowUpLeft size={18} strokeWidth={1.75} aria-hidden="true" />
                    </Link>
                    <Link to="/design-system" className="btn btn--inverse btn--lg">
                      بررسی سیستم طراحی وب‌سایت
                    </Link>
                  </div>
                </div>

                <div className="col-span-5" style={{ opacity: 0.9 }}>
                  <BrandPattern variant="divider" />
                </div>
              </div>
            </div>
          </section>
        </>
      )}

      <PreRegistrationDialog
        program={selectedProgram}
        onClose={() => setSelectedProgram(null)}
      />
    </>
  );
}
