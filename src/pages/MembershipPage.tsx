import { useEffect, useState } from 'react';
import type { FormEvent } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { EditorialCallout } from '../components/brand/EditorialCallout';
import { Accordion } from '../components/ui/Accordion';
import { Button } from '../components/ui/Button';
import { SelectInput, TextareaInput, TextInput } from '../components/ui/FormFields';
import { Tag } from '../components/ui/Tag';
import { useToast } from '../components/ui/Toast';
import { SITE_CONFIG } from '../config/site';
import { omidApi } from '../services/omidApi';
import type {
  DisciplineId,
  FaqItem,
  MembershipPayload,
  SubmissionReceipt,
} from '../types/domain';
import { DISCIPLINE_LABELS } from '../utils/persian';
import { validateMembership, type ValidationErrors } from '../utils/validation';

export function MembershipPage() {
  const { notify } = useToast();
  const [faqs, setFaqs] = useState<FaqItem[]>([]);

  const [fullName, setFullName] = useState('');
  const [age, setAge] = useState('15');
  const [phone, setPhone] = useState('');
  const [guardianPhone, setGuardianPhone] = useState('');
  const [city, setCity] = useState('شیراز');
  const [disciplines, setDisciplines] = useState<DisciplineId[]>([]);
  const [experienceLevel, setExperienceLevel] =
    useState<MembershipPayload['experienceLevel']>('beginner');
  const [motivation, setMotivation] = useState('');

  const [errors, setErrors] = useState<ValidationErrors<MembershipPayload>>({});
  const [submitting, setSubmitting] = useState(false);
  const [receipt, setReceipt] = useState<SubmissionReceipt | null>(null);

  useEffect(() => {
    void omidApi.getFaqs().then(setFaqs);
  }, []);

  const toggleDiscipline = (id: DisciplineId) => {
    setDisciplines((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    if (submitting) return;

    const payload: MembershipPayload = {
      fullName: fullName.trim(),
      age: Number(age),
      phone: phone.trim(),
      guardianPhone: guardianPhone.trim(),
      city: city.trim(),
      disciplines,
      experienceLevel,
      motivation: motivation.trim(),
    };

    const nextErrors = validateMembership(payload);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      notify('لطفاً فیلدهای مشخص‌شده را بررسی و تکمیل کنید.', 'error');
      return;
    }

    setSubmitting(true);
    try {
      const result = await omidApi.submitMembership(payload);
      setReceipt(result);
      notify(`درخواست عضویت با کد پیگیری ${result.trackingCode} ثبت شد.`, 'success');
    } catch (err) {
      notify(
        err instanceof Error ? err.message : 'در ثبت درخواست عضویت خطایی رخ داد.',
        'error'
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <section className="section-compact surface-canvas border-bottom-hairline">
        <div className="container stack-4">
          <EditorialCallout label="عضویت نوجوانان، پرسش‌های متداول و تماس" tone="blue" />
          <h1 className="type-display">به باشگاه امید بپیوندید</h1>
          <p className="type-lead">
            فرم زیر برای آشنایی اولیه با علایق هنری نوجوانان ۱۲ تا ۱۸ سال استان فارس و هدایت به
            کارگاه متناسب طراحی شده است.
          </p>
        </div>
      </section>

      <section className="section surface-elevated border-bottom-hairline">
        <div className="container">
          <div className="grid-12" style={{ alignItems: 'start', gap: 'var(--space-10)' }}>
            {/* Form Column */}
            <div className="col-span-7">
              {receipt ? (
                <div className="state-box">
                  <div className="cluster">
                    <CheckCircle2
                      size={26}
                      color="var(--color-brand-green-ink)"
                      aria-hidden="true"
                    />
                    <h2 className="type-h2">فرم عضویت شما ثبت شد</h2>
                    <Tag tone="warning">
                      {receipt.mode === 'demo' ? 'حالت نمایشی' : 'ثبت سیستمی'}
                    </Tag>
                  </div>
                  <p className="type-body">{receipt.message}</p>
                  <div
                    style={{
                      width: '100%',
                      padding: 'var(--space-4)',
                      backgroundColor: 'var(--color-surface-canvas)',
                      borderInlineStart: '3px solid var(--color-brand-blue)',
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                    }}
                  >
                    <span className="type-sm">کد پیگیری عضویت:</span>
                    <strong className="type-mono" style={{ fontSize: '1.125rem' }}>
                      {receipt.trackingCode}
                    </strong>
                  </div>
                  <Button
                    variant="secondary"
                    onClick={() => {
                      setReceipt(null);
                      setFullName('');
                      setPhone('');
                      setGuardianPhone('');
                      setDisciplines([]);
                      setMotivation('');
                    }}
                  >
                    ثبت درخواست جدید
                  </Button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="stack-6">
                  <div className="stack-2">
                    <h2 className="type-h2">فرم درخواست عضویت نوجوانان</h2>
                    <p className="type-sm">
                      فیلدهای ستاره‌دار الزامی هستند. اطلاعات تماس صرفاً برای هماهنگی آموزشی استفاده
                      می‌شود.
                    </p>
                  </div>

                  <div className="grid-12" style={{ gap: 'var(--space-4)' }}>
                    <div className="col-span-8">
                      <TextInput
                        label="نام و نام خانوادگی"
                        required
                        placeholder="مثال: آرش کریمی"
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        error={errors.fullName}
                      />
                    </div>
                    <div className="col-span-4">
                      <TextInput
                        label="سن (سال)"
                        type="number"
                        min={10}
                        max={20}
                        required
                        value={age}
                        onChange={(e) => setAge(e.target.value)}
                        error={errors.age}
                      />
                    </div>
                    <div className="col-span-6">
                      <TextInput
                        label="شماره موبایل نوجوان"
                        type="tel"
                        dir="ltr"
                        required
                        placeholder="09170000000"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        error={errors.phone}
                      />
                    </div>
                    <div className="col-span-6">
                      <TextInput
                        label="شماره تماس ولی یا سرپرست"
                        type="tel"
                        dir="ltr"
                        required
                        placeholder="09170000000"
                        value={guardianPhone}
                        onChange={(e) => setGuardianPhone(e.target.value)}
                        error={errors.guardianPhone}
                      />
                    </div>
                    <div className="col-span-6">
                      <TextInput
                        label="شهر محل سکونت در استان فارس"
                        required
                        value={city}
                        onChange={(e) => setCity(e.target.value)}
                        error={errors.city}
                      />
                    </div>
                    <div className="col-span-6">
                      <SelectInput
                        label="سطح تجربه فعلی"
                        value={experienceLevel}
                        onChange={(e) =>
                          setExperienceLevel(
                            e.target.value as MembershipPayload['experienceLevel']
                          )
                        }
                        options={[
                          { value: 'beginner', label: 'تازه‌کار (علاقه‌مند به شروع)' },
                          { value: 'intermediate', label: 'متوسط (تجربه کارگاه یا تمرین شخصی)' },
                          { value: 'advanced', label: 'پیشرفته (دارای نمونه‌کار و تولید اثر)' },
                        ]}
                      />
                    </div>
                  </div>

                  {/* Discipline Multi-Select */}
                  <fieldset
                    style={{
                      border: 0,
                      padding: 0,
                      margin: 0,
                      display: 'flex',
                      flexDirection: 'column',
                      gap: 'var(--space-3)',
                    }}
                  >
                    <legend className="field__label">
                      رشته‌های هنری موردعلاقه
                      <span className="field__required" aria-hidden="true">
                        *
                      </span>
                    </legend>
                    <div className="cluster" style={{ gap: 'var(--space-2)' }}>
                      {(Object.entries(DISCIPLINE_LABELS) as [DisciplineId, string][]).map(
                        ([id, label]) => {
                          const checked = disciplines.includes(id);
                          return (
                            <label
                              key={id}
                              style={{
                                display: 'inline-flex',
                                alignItems: 'center',
                                gap: '8px',
                                padding: '8px 12px',
                                border: `1px solid ${
                                  checked
                                    ? 'var(--color-brand-blue)'
                                    : 'var(--color-border-strong)'
                                }`,
                                backgroundColor: checked
                                  ? 'var(--color-brand-blue-soft)'
                                  : 'var(--color-surface-pure)',
                                borderRadius: 'var(--radius-sm)',
                                fontSize: 'var(--text-sm)',
                                fontWeight: checked ? 700 : 500,
                                cursor: 'pointer',
                              }}
                            >
                              <input
                                type="checkbox"
                                checked={checked}
                                onChange={() => toggleDiscipline(id)}
                              />
                              <span>{label}</span>
                            </label>
                          );
                        }
                      )}
                    </div>
                    {errors.disciplines ? (
                      <span className="field__error" role="alert">
                        {errors.disciplines}
                      </span>
                    ) : null}
                  </fieldset>

                  <TextareaInput
                    label="کوتاه درباره علاقه و هدف هنری خود بنویسید"
                    required
                    placeholder="دوست دارید در کدام حوزه تجربه کسب کنید یا چه ایده‌ای برای ساخت اثر دارید؟"
                    value={motivation}
                    onChange={(e) => setMotivation(e.target.value)}
                    error={errors.motivation}
                  />

                  <div>
                    <Button type="submit" variant="primary" size="lg" loading={submitting}>
                      ارسال درخواست عضویت
                    </Button>
                  </div>
                </form>
              )}
            </div>

            {/* Contact Info Column */}
            <aside className="col-span-5 stack-6">
              <div
                className="stack-4"
                style={{
                  padding: 'var(--space-6)',
                  backgroundColor: 'var(--color-surface-canvas)',
                  borderBlockStart: '3px solid var(--color-ink-primary)',
                }}
              >
                <div className="cluster" style={{ justifyContent: 'space-between' }}>
                  <h2 className="type-h3">راه‌های ارتباطی و نشانی</h2>
                  <Tag tone="warning">جایگاه اطلاعات واقعی</Tag>
                </div>

                <dl style={{ margin: 0, display: 'grid', gap: 'var(--space-4)', fontSize: 'var(--text-sm)' }}>
                  <div>
                    <dt style={{ color: 'var(--color-ink-muted)', marginBlockEnd: '4px' }}>نشانی حضوری</dt>
                    <dd style={{ margin: 0, fontWeight: 600 }}>{SITE_CONFIG.contact.address}</dd>
                  </div>
                  <div>
                    <dt style={{ color: 'var(--color-ink-muted)', marginBlockEnd: '4px' }}>تلفن تماس</dt>
                    <dd style={{ margin: 0, fontWeight: 600 }}>{SITE_CONFIG.contact.phone}</dd>
                  </div>
                  <div>
                    <dt style={{ color: 'var(--color-ink-muted)', marginBlockEnd: '4px' }}>ساعات پاسخگویی</dt>
                    <dd style={{ margin: 0, fontWeight: 600 }}>{SITE_CONFIG.contact.hours}</dd>
                  </div>
                  <div>
                    <dt style={{ color: 'var(--color-ink-muted)', marginBlockEnd: '4px' }}>ایمیل</dt>
                    <dd style={{ margin: 0, fontWeight: 600 }}>{SITE_CONFIG.contact.email}</dd>
                  </div>
                  <div>
                    <dt style={{ color: 'var(--color-ink-muted)', marginBlockEnd: '4px' }}>کانال اطلاع‌رسانی</dt>
                    <dd style={{ margin: 0, fontWeight: 700, color: 'var(--color-brand-blue)' }}>
                      <span className="type-mono">{SITE_CONFIG.contact.channelHandle}</span>
                    </dd>
                  </div>
                </dl>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="section surface-canvas" aria-labelledby="faq-heading">
        <div className="container">
          <div className="grid-12" style={{ alignItems: 'start' }}>
            <div className="col-span-4 stack-3">
              <span className="type-label">پاسخ به ابهامات رایج</span>
              <h2 id="faq-heading" className="type-h1">
                پرسش‌های متداول
              </h2>
              <p className="type-sm">
                پرسش‌های نمونه درباره شرایط عضویت، رده سنی و روند شرکت در کارگاه‌های باشگاه امید.
              </p>
            </div>
            <div className="col-span-8">
              <Accordion items={faqs} />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
