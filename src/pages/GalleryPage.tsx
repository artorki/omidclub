import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { ArtworkPlate } from '../components/brand/ArtworkPlate';
import { EditorialCallout } from '../components/brand/EditorialCallout';
import { Dialog } from '../components/ui/Dialog';
import { EmptyState, ErrorState, LoadingState } from '../components/ui/FeedbackStates';
import { FilterTabs } from '../components/ui/Tabs';
import { Tag } from '../components/ui/Tag';
import { omidApi } from '../services/omidApi';
import type { ArtworkItem, DisciplineId } from '../types/domain';
import { DISCIPLINE_LABELS } from '../utils/persian';

type GalleryFilter = 'all' | DisciplineId;

export function GalleryPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [artworks, setArtworks] = useState<ArtworkItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [discipline, setDiscipline] = useState<GalleryFilter>('all');
  const [activeArtwork, setActiveArtwork] = useState<ArtworkItem | null>(null);

  const loadArtworks = async () => {
    setLoading(true);
    setError(null);
    try {
      const items = await omidApi.getArtworks();
      setArtworks(items);
      const requestedId = searchParams.get('artwork');
      if (requestedId) {
        const found = items.find((i) => i.id === requestedId);
        if (found) setActiveArtwork(found);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'خطا در دریافت آثار نمایشگاه.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void loadArtworks();
  }, []);

  const filtered = useMemo(() => {
    if (discipline === 'all') return artworks;
    return artworks.filter((item) => item.disciplineId === discipline);
  }, [artworks, discipline]);

  const openArtwork = (art: ArtworkItem) => {
    setActiveArtwork(art);
    setSearchParams({ artwork: art.id });
  };

  const closeArtwork = () => {
    setActiveArtwork(null);
    setSearchParams({});
  };

  return (
    <>
      <section className="section-compact surface-canvas border-bottom-hairline">
        <div className="container stack-4">
          <EditorialCallout label="نمایشگاه آنلاین آثار نوجوانان (نمونه نمایشی)" tone="green" />
          <h1 className="type-display">گالری آثار هنرجویان</h1>
          <p className="type-lead">
            بستر نمایش آثار تجسمی، عکاسی، گرافیک، طراحی صحنه و اتودهای خلاقانه نوجوانان فارس.
            تصاویر هندسی فعلی صرفاً نمونه نمایشی برای معرفی ساختار نمایشگاه هستند.
          </p>
        </div>
      </section>

      <section className="section-compact surface-elevated border-bottom-hairline">
        <div className="container">
          <FilterTabs<GalleryFilter>
            ariaLabel="فیلتر آثار بر اساس رشته هنری"
            value={discipline}
            onChange={setDiscipline}
            items={[
              { value: 'all', label: 'همه آثار', count: artworks.length },
              ...(Object.entries(DISCIPLINE_LABELS) as [DisciplineId, string][]).map(
                ([id, label]) => ({
                  value: id,
                  label,
                  count: artworks.filter((a) => a.disciplineId === id).length,
                })
              ),
            ]}
          />
        </div>
      </section>

      <section className="section surface-canvas">
        <div className="container">
          {error ? (
            <ErrorState message={error} onRetry={loadArtworks} />
          ) : loading ? (
            <LoadingState rows={3} />
          ) : filtered.length === 0 ? (
            <EmptyState
              title="اثری در این رشته ثبت نشده است"
              description="رشته دیگری را انتخاب کنید یا به نمایش همه آثار بازگردید."
              actionLabel="نمایش همه آثار"
              onAction={() => setDiscipline('all')}
            />
          ) : (
            <div className="gallery-spread">
              {filtered.map((art, index) => {
                const layoutClass =
                  index % 5 === 0
                    ? 'gallery-item--featured'
                    : index % 5 === 1
                      ? 'gallery-item--secondary'
                      : 'gallery-item--third';

                return (
                  <button
                    key={art.id}
                    type="button"
                    className={`gallery-item ${layoutClass}`}
                    onClick={() => openArtwork(art)}
                    aria-label={`مشاهده جزئیات اثر ${art.title}`}
                  >
                    <div className="gallery-item__frame">
                      <ArtworkPlate
                        variant={art.plateVariant}
                        title={art.title}
                        aspect={index % 5 === 0 ? 'wide' : 'square'}
                      />
                    </div>
                    <div className="gallery-item__meta">
                      <div className="stack-2">
                        <h2 className="type-h3">{art.title}</h2>
                        <span className="type-sm">
                          {art.artistDisplay} ({art.ageLabel}) — {art.medium}
                        </span>
                      </div>
                      <Tag tone="blue">{DISCIPLINE_LABELS[art.disciplineId]}</Tag>
                    </div>
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </section>

      <Dialog
        open={Boolean(activeArtwork)}
        title={activeArtwork?.title ?? ''}
        subtitle={
          activeArtwork
            ? `${activeArtwork.artistDisplay} (${activeArtwork.ageLabel}) — ${activeArtwork.yearLabel}`
            : undefined
        }
        wide
        onClose={closeArtwork}
      >
        {activeArtwork ? (
          <div className="grid-12" style={{ gap: 'var(--space-6)', alignItems: 'start' }}>
            <div className="col-span-7">
              <div className="gallery-item__frame">
                <ArtworkPlate
                  variant={activeArtwork.plateVariant}
                  title={activeArtwork.title}
                  aspect="square"
                />
              </div>
            </div>
            <div className="col-span-5 stack-4">
              <div className="cluster">
                <Tag tone="blue">{DISCIPLINE_LABELS[activeArtwork.disciplineId]}</Tag>
                <Tag tone="warning">اثر نمونه نمایشی</Tag>
              </div>
              <dl style={{ margin: 0, display: 'grid', gap: 'var(--space-2)', fontSize: 'var(--text-sm)' }}>
                <div>
                  <dt style={{ color: 'var(--color-ink-muted)' }}>تکنیک و مدیوم</dt>
                  <dd style={{ margin: 0, fontWeight: 700 }}>{activeArtwork.medium}</dd>
                </div>
                <div>
                  <dt style={{ color: 'var(--color-ink-muted)' }}>سال خلق</dt>
                  <dd style={{ margin: 0, fontWeight: 700 }}>{activeArtwork.yearLabel}</dd>
                </div>
              </dl>
              <div className="border-top-hairline" style={{ paddingBlockStart: 'var(--space-4)' }}>
                <h3 className="type-label" style={{ marginBlockEnd: 'var(--space-2)' }}>
                  توضیح اثر
                </h3>
                <p className="type-body">{activeArtwork.statement}</p>
              </div>
            </div>
          </div>
        ) : null}
      </Dialog>
    </>
  );
}
