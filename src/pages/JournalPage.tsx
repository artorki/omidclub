import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { EditorialCallout } from '../components/brand/EditorialCallout';
import { EmptyState, ErrorState, LoadingState } from '../components/ui/FeedbackStates';
import { TextInput } from '../components/ui/FormFields';
import { FilterTabs } from '../components/ui/Tabs';
import { Tag } from '../components/ui/Tag';
import { omidApi } from '../services/omidApi';
import type { ArticleCategory, ArticleItem } from '../types/domain';
import { ARTICLE_CATEGORY_LABELS } from '../utils/persian';

type JournalFilter = 'all' | ArticleCategory;

export function JournalPage() {
  const [articles, setArticles] = useState<ArticleItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [category, setCategory] = useState<JournalFilter>('all');
  const [query, setQuery] = useState('');

  const loadArticles = async () => {
    setLoading(true);
    setError(null);
    try {
      setArticles(await omidApi.getArticles());
    } catch (err) {
      setError(err instanceof Error ? err.message : 'خطا در دریافت مطالب مجله.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void loadArticles();
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return articles.filter((item) => {
      if (category !== 'all' && item.category !== category) return false;
      if (q && !`${item.title} ${item.excerpt}`.toLowerCase().includes(q)) return false;
      return true;
    });
  }, [articles, category, query]);

  return (
    <>
      <section className="section-compact surface-canvas border-bottom-hairline">
        <div className="container stack-4">
          <EditorialCallout label="مجله، اخبار و فراخوان‌ها (محتوای نمونه)" tone="orange" />
          <h1 className="type-display">نشریه و اطلاعیه‌های باشگاه امید</h1>
          <p className="type-lead">
            فراخوان‌های استانی، گزارش کارگاه‌ها و یادداشت‌های تحلیلی درباره هنر نوجوانان استان فارس.
          </p>
        </div>
      </section>

      <section className="section-compact surface-elevated border-bottom-hairline">
        <div className="container stack-5">
          <FilterTabs<JournalFilter>
            ariaLabel="فیلتر دسته‌بندی مطالب مجله"
            value={category}
            onChange={setCategory}
            items={[
              { value: 'all', label: 'همه مطالب', count: articles.length },
              ...(Object.entries(ARTICLE_CATEGORY_LABELS) as [ArticleCategory, string][]).map(
                ([cat, label]) => ({
                  value: cat,
                  label,
                  count: articles.filter((a) => a.category === cat).length,
                })
              ),
            ]}
          />
          <div style={{ maxWidth: '420px' }}>
            <TextInput
              label="جستجو در مطالب"
              placeholder="عبارت موردنظر را وارد کنید..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </div>
        </div>
      </section>

      <section className="section surface-canvas">
        <div className="container">
          {error ? (
            <ErrorState message={error} onRetry={loadArticles} />
          ) : loading ? (
            <LoadingState rows={3} />
          ) : filtered.length === 0 ? (
            <EmptyState
              title="مطلبی با این مشخصات یافت نشد"
              description="دسته‌بندی یا کلیدواژه جستجو را تغییر دهید."
              actionLabel="نمایش همه مطالب"
              onAction={() => {
                setCategory('all');
                setQuery('');
              }}
            />
          ) : (
            <div className="editorial-list">
              {filtered.map((item) => (
                <article
                  key={item.slug}
                  className="editorial-row"
                  style={{ alignItems: 'start', paddingBlock: 'var(--space-6)' }}
                >
                  <div className="col-span-3 stack-2">
                    <Tag tone={item.category === 'call' ? 'orange' : 'blue'}>
                      {ARTICLE_CATEGORY_LABELS[item.category]}
                    </Tag>
                    <span className="type-sm">{item.publishedLabel}</span>
                    <span className="type-sm">{item.readingTimeLabel}</span>
                  </div>

                  <div className="col-span-7 stack-3">
                    <h2 className="type-h2">
                      <Link to={`/journal/${item.slug}`}>{item.title}</Link>
                    </h2>
                    <p className="type-body">{item.excerpt}</p>
                    <span className="type-sm">نویسنده: {item.authorLabel}</span>
                  </div>

                  <div className="col-span-2" style={{ display: 'flex', justifyContent: 'flex-end' }}>
                    <Link to={`/journal/${item.slug}`} className="btn btn--secondary btn--sm">
                      <span>مطالعه</span>
                      <ArrowLeft size={14} strokeWidth={1.75} aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
