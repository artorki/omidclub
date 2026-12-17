import { describe, expect, it } from 'vitest';
import { omidApi } from '../services/omidApi';

describe('omidApi in demo mode', () => {
  it('returns sample disciplines, programs, artworks, and articles flagged as isSample', async () => {
    const [disciplines, programs, artworks, articles] = await Promise.all([
      omidApi.getDisciplines(),
      omidApi.getPrograms(),
      omidApi.getArtworks(),
      omidApi.getArticles(),
    ]);

    expect(disciplines.length).toBeGreaterThanOrEqual(6);
    expect(disciplines.every((d) => d.isSample)).toBe(true);
    expect(programs.length).toBeGreaterThanOrEqual(4);
    expect(artworks.length).toBeGreaterThanOrEqual(6);
    expect(articles.length).toBeGreaterThanOrEqual(3);
  });

  it('issues a tracking code when submitting pre-registration in demo mode', async () => {
    const receipt = await omidApi.submitPreRegistration({
      programId: 'prg-poster-01',
      programTitle: 'کارگاه طراحی پوستر',
      fullName: 'نیما حسینی',
      age: 15,
      phone: '09171112233',
      guardianPhone: '09174445566',
      city: 'شیراز',
    });

    expect(receipt.mode).toBe('demo');
    expect(receipt.trackingCode).toMatch(/^OMD-PRG-\d{6}$/);
  });
});
