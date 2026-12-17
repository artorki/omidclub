import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search } from 'lucide-react';
import { EditorialCallout } from '../components/brand/EditorialCallout';
import { PreRegistrationDialog } from '../components/features/PreRegistrationDialog';
import { Button } from '../components/ui/Button';
import { EmptyState, ErrorState, LoadingState } from '../components/ui/FeedbackStates';
import { SelectInput, TextInput } from '../components/ui/FormFields';
import { FilterTabs } from '../components/ui/Tabs';
import { Tag } from '../components/ui/Tag';
import { omidApi } from '../services/omidApi';
import type { DisciplineId, ProgramItem, ProgramType } from '../types/domain';
import {
  DISCIPLINE_LABELS,
  PROGRAM_STATUS_LABELS,
  PROGRAM_TYPE_LABELS,
  toPersianDigits,
} from '../utils/persian';

type TypeFilter = 'all' | ProgramType;
type DisciplineFilter = 'all' | DisciplineId;

export function ProgramsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialDiscipline = (searchParams.get('discipline') as DisciplineFilter) || 'all';

  const [programs, setPrograms] = useState<ProgramItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [typeFilter, setTypeFilter] = useState<TypeFilter>('all');
  const [disciplineFilter, setDisciplineFilter] = useState<DisciplineFilter>(initialDiscipline);
  const [query, setQuery] = useState('');
  const [selectedProgram, setSelectedProgram] = useState<ProgramItem | null>(null);

  const loadPrograms = async () => {
    setLoading(true);
    setError(null);
    try {
      setPrograms(await omidApi.getPrograms());
    } catch (err) {
      setError(err instanceof Error ? err.message : 'خطا در دریافت لیست دوره‌ها و رویدادها.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void loadPrograms();
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return programs.filter((item) => {
      if (typeFilter !== 'all' && item.type !== typeFilter) return false;
      if (disciplineFilter !== 'all' && item.disciplineId !== disciplineFilter) return false;
      if (q) {
        const hay = `${item.title} ${item.summary} ${DISCIPLINE_LABELS[item.disciplineId]}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [programs, typeFilter, disciplineFilter, query]);

  const resetFilters = () => {
    setTypeFilter('all');
    setDisciplineFilter('all');
    setQuery('');
    setSearchParams({});
  };

  const handleDisciplineChange = (val: DisciplineFilter) => {
    setDisciplineFilter(val);
    if (val === 'all') {
      setSearchParams({});
    } else {
      setSearchParams({ discipline: val });
    }
  };

  return (
    <>
      <section className="section-compact surface-canvas border-bottom-hairline">
        <div className="container stack-4">
          <EditorialCallout label="تقویم آموزشی و فراخوان‌ها (داده‌های نمونه)" tone="blue" />
          <h1 className="type-display">دوره‌ها، کارگاه‌ها و رویدادهای باشگاه امید</h1>
          <p className="type-lead">
            برنامه‌های آموزشی و فرهنگی را بر اساس رشته هنری یا نوع رویداد فیلتر کنید و فرم
            پیش‌ثبت‌نام آنلاین را تکمیل نمایید.
          </p>
        </div>
      </section>

      <section className="section-compact surface-elevated border-bottom-hairline">
        <div className="container stack-6">
          <FilterTabs<TypeFilter>
            ariaLabel="فیلتر نوع برنامه"
            value={typeFilter}
            onChange={setTypeFilter}
            items={[
              { value: 'all', label: 'همه برنامه‌ها', count: programs.length },
              {
                value: 'course',
                label: PROGRAM_TYPE_LABELS.course,
                count: programs.filter((p) => p.type === 'course').length,
              },
              {
                value: 'workshop',
                label: PROGRAM_TYPE_LABELS.workshop,
                count: programs.filter((p) => p.type === 'workshop').length,
              },
              {
                value: 'event',
                label: PROGRAM_TYPE_LABELS.event,
                count: programs.filter((p) => p.type === 'event').length,
              },
              {
                value: 'call',
                label: PROGRAM_TYPE_LABELS.call,
                count: programs.filter((p) => p.type === 'call').length,
              },
            ]}
          />

          <div className="grid-12" style={{ alignItems: 'end' }}>
            <div className="col-span-5">
              <TextInput
                label="جستجو در عنوان یا توضیحات"
                placeholder="مثال: پوستر، فیلم کوتاه، تئاتر..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
            </div>
            <div className="col-span-4">
              <SelectInput
                label="رشته هنری"
                value={disciplineFilter}
                onChange={(e) => handleDisciplineChange(e.target.value as DisciplineFilter)}
                options={[
                  { value: 'all', label: 'همه رشته‌های هنری' },
                  ...Object.entries(DISCIPLINE_LABELS).map(([value, label]) => ({
                    value,
                    label,
                  })),
                ]}
              />
            </div>
            <div className="col-span-3" style={{ display: 'flex', justifyContent: 'flex-end' }}>
              <span className="type-sm" style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
                <Search size={15} aria-hidden="true" />
                {toPersianDigits(filtered.length)} مورد یافت شد
              </span>
            </div>
          </div>
        </div>
      </section>

      <section className="section surface-canvas">
        <div className="container">
          {error ? (
            <ErrorState message={error} onRetry={loadPrograms} />
          ) : loading ? (
            <LoadingState rows={4} />
          ) : filtered.length === 0 ? (
            <EmptyState
              title="برنامه‌ای با این فیلترها پیدا نشد"
              description="فیلتر رشته، نوع برنامه یا عبارت جستجو را تغییر دهید تا همه دوره‌ها و کارگاه‌ها نمایش داده شوند."
              actionLabel="پاک‌سازی همه فیلترها"
              onAction={resetFilters}
            />
          ) : (
            <div className="editorial-list">
              {filtered.map((prg) => (
                <article
                  key={prg.id}
                  className="editorial-row"
                  style={{ alignItems: 'start', paddingBlock: 'var(--space-6)' }}
                >
                  <div className="col-span-6 stack-3">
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
                      <Tag tone="neutral">{DISCIPLINE_LABELS[prg.disciplineId]}</Tag>
                    </div>
                    <h2 className="type-h2">{prg.title}</h2>
                    <p className="type-body">{prg.summary}</p>
                    <ul
                      style={{
                        paddingInlineStart: 'var(--space-5)',
                        display: 'grid',
                        gap: '4px',
                        fontSize: 'var(--text-sm)',
                        color: 'var(--color-ink-muted)',
                      }}
                    >
                      {prg.outcomes.map((out) => (
                        <li key={out}>{out}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="col-span-3 stack-2" style={{ fontSize: 'var(--text-sm)' }}>
                    <div>
                      <span style={{ color: 'var(--color-ink-muted)' }}>زمان‌بندی: </span>
                      <strong>{prg.scheduleLabel}</strong>
                    </div>
                    <div>
                      <span style={{ color: 'var(--color-ink-muted)' }}>رده سنی: </span>
                      <strong>{prg.ageRange}</strong>
                    </div>
                    <div>
                      <span style={{ color: 'var(--color-ink-muted)' }}>ساختار: </span>
                      <strong>{prg.sessionsCount}</strong>
                    </div>
                    <div>
                      <span style={{ color: 'var(--color-ink-muted)' }}>مکان: </span>
                      <strong>{prg.locationLabel}</strong>
                    </div>
                    {typeof prg.capacityRemaining === 'number' && prg.capacityRemaining > 0 ? (
                      <div style={{ color: 'var(--color-brand-green-ink)', fontWeight: 700 }}>
                        ظرفیت باقی‌مانده نمونه: {toPersianDigits(prg.capacityRemaining)} نفر
                      </div>
                    ) : null}
                  </div>

                  <div className="col-span-3" style={{ display: 'flex', justifyContent: 'flex-end' }}>
                    {prg.status === 'full' ? (
                      <Button variant="secondary" disabled>
                        تکمیل ظرفیت
                      </Button>
                    ) : (
                      <Button variant="primary" onClick={() => setSelectedProgram(prg)}>
                        ثبت پیش‌ثبت‌نام
                      </Button>
                    )}
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      <PreRegistrationDialog
        program={selectedProgram}
        onClose={() => setSelectedProgram(null)}
      />
    </>
  );
}
