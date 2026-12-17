import { normalizeDigitsToLatin } from './persian';
import type { MembershipPayload, PreRegistrationPayload } from '../types/domain';

export type ValidationErrors<T> = Partial<Record<keyof T, string>>;

const IRAN_MOBILE_REGEX = /^09\d{9}$/;

export function isValidIranMobile(value: string): boolean {
  const normalized = normalizeDigitsToLatin(value).replace(/[\s-]/g, '');
  return IRAN_MOBILE_REGEX.test(normalized);
}

export function validatePreRegistration(
  values: Partial<PreRegistrationPayload>
): ValidationErrors<PreRegistrationPayload> {
  const errors: ValidationErrors<PreRegistrationPayload> = {};

  if (!values.fullName || values.fullName.trim().length < 3) {
    errors.fullName = 'لطفاً نام و نام خانوادگی هنرجو را کامل وارد کنید (حداقل ۳ حرف).';
  }

  const ageNum = Number(values.age);
  if (!Number.isFinite(ageNum) || ageNum < 10 || ageNum > 20) {
    errors.age = 'سن مجاز برای پیش‌ثبت‌نام در بخش نوجوانان بین ۱۰ تا ۲۰ سال است.';
  }

  if (!values.phone || !isValidIranMobile(values.phone)) {
    errors.phone = 'شماره موبایل معتبر وارد کنید (مثال: ۰۹۱۲۳۴۵۶۷۸۹).';
  }

  if (!values.guardianPhone || !isValidIranMobile(values.guardianPhone)) {
    errors.guardianPhone = 'شماره تماس ولی یا سرپرست باید ۱۱ رقمی و با ۰۹ شروع شود.';
  }

  if (!values.city || values.city.trim().length < 2) {
    errors.city = 'نام شهر محل سکونت را وارد کنید.';
  }

  return errors;
}

export function validateMembership(
  values: Partial<MembershipPayload>
): ValidationErrors<MembershipPayload> {
  const errors: ValidationErrors<MembershipPayload> = {};

  if (!values.fullName || values.fullName.trim().length < 3) {
    errors.fullName = 'نام و نام خانوادگی را کامل وارد کنید.';
  }

  const ageNum = Number(values.age);
  if (!Number.isFinite(ageNum) || ageNum < 10 || ageNum > 20) {
    errors.age = 'عضویت در خانه هنر نوجوان مخصوص بازه سنی ۱۰ تا ۲۰ سال است.';
  }

  if (!values.phone || !isValidIranMobile(values.phone)) {
    errors.phone = 'شماره موبایل نوجوان معتبر نیست (فرمت ۰۹xxxxxxxxx).';
  }

  if (!values.guardianPhone || !isValidIranMobile(values.guardianPhone)) {
    errors.guardianPhone = 'شماره موبایل ولی یا سرپرست معتبر نیست.';
  }

  if (!values.city || values.city.trim().length < 2) {
    errors.city = 'لطفاً شهر محل سکونت خود در استان فارس را مشخص کنید.';
  }

  if (!values.disciplines || values.disciplines.length === 0) {
    errors.disciplines = 'حداقل یک رشته هنری موردعلاقه را انتخاب کنید.';
  }

  if (!values.motivation || values.motivation.trim().length < 15) {
    errors.motivation = 'چند خط کوتاه درباره علاقه و هدف هنری خود بنویسید (حداقل ۱۵ حرف).';
  }

  return errors;
}
