import { useState } from 'react';
import type { FormEvent } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { omidApi } from '../../services/omidApi';
import type {
  PreRegistrationPayload,
  ProgramItem,
  SubmissionReceipt,
} from '../../types/domain';
import {
  validatePreRegistration,
  type ValidationErrors,
} from '../../utils/validation';
import { Button } from '../ui/Button';
import { Dialog } from '../ui/Dialog';
import { TextareaInput, TextInput } from '../ui/FormFields';
import { Tag } from '../ui/Tag';
import { useToast } from '../ui/Toast';

interface PreRegistrationDialogProps {
  program: ProgramItem | null;
  onClose: () => void;
}

export function PreRegistrationDialog({
  program,
  onClose,
}: PreRegistrationDialogProps) {
  const { notify } = useToast();
  const [fullName, setFullName] = useState('');
  const [age, setAge] = useState('15');
  const [phone, setPhone] = useState('');
  const [guardianPhone, setGuardianPhone] = useState('');
  const [city, setCity] = useState('شیراز');
  const [note, setNote] = useState('');
  const [errors, setErrors] = useState<ValidationErrors<PreRegistrationPayload>>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [receipt, setReceipt] = useState<SubmissionReceipt | null>(null);

  const resetAndClose = () => {
    setFullName('');
    setAge('15');
    setPhone('');
    setGuardianPhone('');
    setCity('شیراز');
    setNote('');
    setErrors({});
    setSubmitError(null);
    setReceipt(null);
    onClose();
  };

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    if (!program || submitting) return;

    const payload: PreRegistrationPayload = {
      programId: program.id,
      programTitle: program.title,
      fullName: fullName.trim(),
      age: Number(age),
      phone: phone.trim(),
      guardianPhone: guardianPhone.trim(),
      city: city.trim(),
      note: note.trim() || undefined,
    };

    const nextErrors = validatePreRegistration(payload);
    setErrors(nextErrors);
    setSubmitError(null);

    if (Object.keys(nextErrors).length > 0) {
      return;
    }

    setSubmitting(true);
    try {
      const result = await omidApi.submitPreRegistration(payload);
      setReceipt(result);
      notify(`پیش‌ثبت‌نام با کد پیگیری ${result.trackingCode} ثبت شد.`, 'success');
    } catch (err) {
      const msg =
        err instanceof Error
          ? err.message
          : 'در ثبت درخواست خطایی رخ داد. لطفاً دوباره تلاش کنید.';
      setSubmitError(msg);
      notify(msg, 'error');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Dialog
      open={Boolean(program)}
      title={program ? `پیش‌ثبت‌نام: ${program.title}` : 'پیش‌ثبت‌نام'}
      subtitle={program ? `${program.scheduleLabel} — ${program.ageRange}` : undefined}
      onClose={resetAndClose}
    >
      {receipt ? (
        <div className="stack-6">
          <div className="cluster">
            <CheckCircle2 size={24} color="var(--color-brand-green-ink)" aria-hidden="true" />
            <h3 className="type-h3">درخواست پیش‌ثبت‌نام ثبت شد</h3>
            <Tag tone="warning">
              {receipt.mode === 'demo' ? 'حالت نمایشی' : 'ثبت سیستمی'}
            </Tag>
          </div>
          <p className="type-body">{receipt.message}</p>
          <div
            style={{
              padding: 'var(--space-4)',
              backgroundColor: 'var(--color-surface-canvas)',
              borderInlineStart: '3px solid var(--color-brand-blue)',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              flexWrap: 'wrap',
              gap: 'var(--space-3)',
            }}
          >
            <span className="type-sm">کد پیگیری شما:</span>
            <strong className="type-mono" style={{ fontSize: '1.125rem' }}>
              {receipt.trackingCode}
            </strong>
          </div>
          <div className="cluster">
            <Button variant="primary" onClick={resetAndClose}>
              بازگشت به لیست دوره‌ها
            </Button>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} noValidate className="stack-4">
          <div className="grid-12" style={{ gap: 'var(--space-4)' }}>
            <div className="col-span-8">
              <TextInput
                label="نام و نام خانوادگی هنرجو"
                required
                placeholder="مثال: سارا رضایی"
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
            <div className="col-span-12">
              <TextInput
                label="شهر محل سکونت"
                required
                value={city}
                onChange={(e) => setCity(e.target.value)}
                error={errors.city}
              />
            </div>
            <div className="col-span-12">
              <TextareaInput
                label="توضیح یا پرسش (اختیاری)"
                placeholder="اگر پیش‌زمینه‌ای در این رشته دارید یا نکته‌ای لازم است بنویسید..."
                value={note}
                onChange={(e) => setNote(e.target.value)}
              />
            </div>
          </div>

          {submitError ? (
            <p className="field__error" role="alert">
              {submitError}
            </p>
          ) : null}

          <div
            className="cluster"
            style={{
              justifyContent: 'flex-end',
              paddingBlockStart: 'var(--space-3)',
              borderBlockStart: '1px solid var(--color-border-subtle)',
            }}
          >
            <Button variant="secondary" onClick={resetAndClose} disabled={submitting}>
              انصراف
            </Button>
            <Button type="submit" variant="primary" loading={submitting}>
              ثبت نهایی پیش‌ثبت‌نام
            </Button>
          </div>
        </form>
      )}
    </Dialog>
  );
}
