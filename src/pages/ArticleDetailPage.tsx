import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowRight, Link2 } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { EmptyState, ErrorState, LoadingState } from '../components/ui/FeedbackStates';
import { Tag } from '../components/ui/Tag';
import { useToast } from '../components/ui/Toast';
import { omidApi } from '../services/omidApi';
import type { ArticleItem } from '../types/domain';
import { ARTICLE_CATEGORY_LABELS } from '../utils/persian';

export function ArticleDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const { notify } = useToast();
  const [article, setArticle] = useState<ArticleItem | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const load = async () => {
    if (!slug) return;
    setLoading(true);
    setError(null);
    try {
      setArticle(await omidApi.getArticleBySlug(slug));
    } catch (err) {
      setError(err instanceof Error ? err.message : 'در دریافت متن مطلب خطایی رخ داد.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void load();
  }, [slug]);

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      notify('نشانی این مطلب در حافظه کپی شد.', 'success');
    } catch {
      notify('امکان کپی خودکار وجود ندارد؛ نشانی را از نوار مرورگر کپی کنید.', 'error');
    }
  };

  return (
    <section className="section surface-canvas">
      <div className="container">
        <div style={{ marginBlockEnd: 'var(--space-6)' }}>
          <Link to="/journal" className="btn btn--ghost btn--sm">
            <ArrowRight size={15} strokeWidth={1.75} aria-hidden="true" />
            <span>بازگشت به مجله و فراخوان‌ها</span>
          </Link>
        </div>

        {error ? (
          <ErrorState message={error} onRetry={load} />
        ) : loading ? (
          <LoadingState rows={4} />
        ) : !article ? (
          <EmptyState
            title="مطلب موردنظر یافت نشد"
            description="ممکن است نشانی این مطلب تغییر کرده باشد یا حذف شده باشد."
          />
        ) : (
          <article className="grid-12" style={{ alignItems: 'start' }}>
            <header className="col-span-4 stack-4">
              <div className="cluster">
                <Tag tone={article.category === 'call' ? 'orange' : 'blue'}>
                  {ARTICLE_CATEGORY_LABELS[article.category]}
                </Tag>
                {article.isSample ? <Tag tone="warning">محتوای نمونه</Tag> : null}
              </div>

              <dl
                style={{
                  margin: 0,
                  display: 'grid',
                  gap: 'var(--space-3)',
                  paddingBlock: 'var(--space-4)',
                  borderBlock: '1px solid var(--color-border-subtle)',
                  fontSize: 'var(--text-sm)',
                }}
              >
                <div>
                  <dt style={{ color: 'var(--color-ink-muted)' }}>تاریخ انتشار</dt>
                  <dd style={{ margin: 0, fontWeight: 700 }}>{article.publishedLabel}</dd>
                </div>
                <div>
                  <dt style={{ color: 'var(--color-ink-muted)' }}>زمان مطالعه</dt>
                  <dd style={{ margin: 0, fontWeight: 700 }}>{article.readingTimeLabel}</dd>
                </div>
                <div>
                  <dt style={{ color: 'var(--color-ink-muted)' }}>نویسنده</dt>
                  <dd style={{ margin: 0, fontWeight: 700 }}>{article.authorLabel}</dd>
                </div>
              </dl>

              <Button variant="secondary" size="sm" onClick={handleCopyLink}>
                <Link2 size={15} strokeWidth={1.75} aria-hidden="true" />
                <span>کپی لینک مطلب</span>
              </Button>
            </header>

            <div className="col-span-8 stack-6">
              <h1 className="type-h1">{article.title}</h1>
              <p className="type-lead">{article.excerpt}</p>

              <div className="prose-editorial border-top-hairline" style={{ paddingBlockStart: 'var(--space-6)' }}>
                {article.bodyParagraphs.map((para, idx) => (
                  <p key={idx}>{para}</p>
                ))}
                {article.pullQuote ? <blockquote>{article.pullQuote}</blockquote> : null}
              </div>
            </div>
          </article>
        )}
      </div>
    </section>
  );
}
