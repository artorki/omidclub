import { describe, expect, it } from 'vitest';
import {
  isValidIranMobile,
  validateMembership,
  validatePreRegistration,
} from '../utils/validation';

describe('validation utilities', () => {
  it('validates Iranian mobile numbers in both Latin and Persian digits', () => {
    expect(isValidIranMobile('09171234567')).toBe(true);
    expect(isValidIranMobile('۰۹۱۷۱۲۳۴۵۶۷')).toBe(true);
    expect(isValidIranMobile('0917-123-4567')).toBe(true);
    expect(isValidIranMobile('09171234')).toBe(false);
    expect(isValidIranMobile('08171234567')).toBe(false);
  });

  it('returns clear Persian errors for invalid pre-registration input', () => {
    const errors = validatePreRegistration({
      fullName: 'آ',
      age: 7,
      phone: '123',
      guardianPhone: '',
      city: '',
    });

    expect(errors.fullName).toBeDefined();
    expect(errors.age).toBeDefined();
    expect(errors.phone).toBeDefined();
    expect(errors.guardianPhone).toBeDefined();
    expect(errors.city).toBeDefined();
  });

  it('accepts a valid membership application', () => {
    const errors = validateMembership({
      fullName: 'سارا محمدی',
      age: 16,
      phone: '۰۹۱۷۱۲۳۴۵۶۷',
      guardianPhone: '09177654321',
      city: 'شیراز',
      disciplines: ['graphic-design', 'cinema-photo'],
      experienceLevel: 'beginner',
      motivation: 'به طراحی پوستر و عکاسی مستند شهری علاقه‌مند هستم و می‌خواهم به‌صورت کارگاهی یاد بگیرم.',
    });

    expect(Object.keys(errors)).toHaveLength(0);
  });
});
