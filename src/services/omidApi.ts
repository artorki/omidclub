import { appEnv } from '../config/env';
import {
  SAMPLE_ARTICLES,
  SAMPLE_ARTWORKS,
  SAMPLE_DISCIPLINES,
  SAMPLE_FAQS,
  SAMPLE_PROGRAMS,
} from '../data/sampleData';
import type {
  ArticleItem,
  ArtworkItem,
  Discipline,
  FaqItem,
  MembershipPayload,
  PreRegistrationPayload,
  ProgramItem,
  SubmissionReceipt,
} from '../types/domain';

interface GasResponseEnvelope<T> {
  ok: boolean;
  data?: T;
  error?: string;
}

export class GasApiError extends Error {
  readonly status: number;

  constructor(message: string, status = 500) {
    super(message);
    this.name = 'GasApiError';
    this.status = status;
  }
}

async function gasGet<T>(action: string, params?: Record<string, string>): Promise<T> {
  const url = new URL(appEnv.gasWebAppUrl);
  url.searchParams.set('action', action);
  if (params) {
    Object.entries(params).forEach(([key, value]) => {
      url.searchParams.set(key, value);
    });
  }

  const response = await fetch(url.toString(), {
    method: 'GET',
    redirect: 'follow',
  });

  if (!response.ok) {
    throw new GasApiError(
      'ارتباط با سرویس گوگل اپس اسکریپت با خطا مواجه شد. لطفاً دوباره تلاش کنید.',
      response.status
    );
  }

  const envelope = (await response.json()) as GasResponseEnvelope<T>;
  if (!envelope.ok || typeof envelope.data === 'undefined') {
    throw new GasApiError(
      envelope.error || 'پاسخ معتبری از سرویس گوگل شیت دریافت نشد.',
      400
    );
  }

  return envelope.data;
}

/**
 * ارسال POST بدون CORS Preflight (استفاده از text/plain;charset=utf-8)
 * گوگل اپس اسکریپت به درخواست‌های OPTIONS پاسخ CORS نمی‌دهد؛ بنابراین ارسال بدنه JSON
 * با هدر text/plain;charset=utf-8 و پارس کردن آن در doPost(e) مطمئن‌ترین روش در GitHub Pages است.
 */
async function gasPost<T>(action: string, payload: unknown): Promise<T> {
  const response = await fetch(appEnv.gasWebAppUrl, {
    method: 'POST',
    redirect: 'follow',
    headers: {
      'Content-Type': 'text/plain;charset=utf-8',
    },
    body: JSON.stringify({ action, payload }),
  });

  if (!response.ok) {
    throw new GasApiError(
      'ثبت اطلاعات در سرویس گوگل اپس اسکریپت ناموفق بود. لطفاً لحظاتی دیگر تلاش کنید.',
      response.status
    );
  }

  const envelope = (await response.json()) as GasResponseEnvelope<T>;
  if (!envelope.ok || typeof envelope.data === 'undefined') {
    throw new GasApiError(
      envelope.error || 'در ثبت اطلاعات خطایی رخ داد.',
      400
    );
  }

  return envelope.data;
}

function generateDemoTrackingCode(prefix: string): string {
  const randomPart = Math.floor(100000 + Math.random() * 900000);
  return `${prefix}-${randomPart}`;
}

function delay(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export const omidApi = {
  async getDisciplines(): Promise<Discipline[]> {
    if (appEnv.dataMode === 'gas') {
      return gasGet<Discipline[]>('disciplines');
    }
    await delay(100);
    return SAMPLE_DISCIPLINES;
  },

  async getPrograms(): Promise<ProgramItem[]> {
    if (appEnv.dataMode === 'gas') {
      return gasGet<ProgramItem[]>('programs');
    }
    await delay(120);
    return SAMPLE_PROGRAMS;
  },

  async getArtworks(): Promise<ArtworkItem[]> {
    if (appEnv.dataMode === 'gas') {
      return gasGet<ArtworkItem[]>('artworks');
    }
    await delay(120);
    return SAMPLE_ARTWORKS;
  },

  async getArticles(): Promise<ArticleItem[]> {
    if (appEnv.dataMode === 'gas') {
      return gasGet<ArticleItem[]>('articles');
    }
    await delay(100);
    return SAMPLE_ARTICLES;
  },

  async getArticleBySlug(slug: string): Promise<ArticleItem | null> {
    if (appEnv.dataMode === 'gas') {
      return gasGet<ArticleItem | null>('article', { slug });
    }
    await delay(80);
    return SAMPLE_ARTICLES.find((item) => item.slug === slug) ?? null;
  },

  async getFaqs(): Promise<FaqItem[]> {
    if (appEnv.dataMode === 'gas') {
      return gasGet<FaqItem[]>('faqs');
    }
    return SAMPLE_FAQS;
  },

  async submitPreRegistration(
    payload: PreRegistrationPayload
  ): Promise<SubmissionReceipt> {
    if (appEnv.dataMode === 'gas') {
      return gasPost<SubmissionReceipt>('pre_registration', payload);
    }

    await delay(350);
    const receipt: SubmissionReceipt = {
      trackingCode: generateDemoTrackingCode('OMD-PRG'),
      submittedAtIso: new Date().toISOString(),
      mode: 'demo',
      message:
        'درخواست پیش‌ثبت‌نام در حالت نمایشی ثبت شد. پس از تنظیم VITE_DATA_MODE=gas و آدرس Google Apps Script، اطلاعات مستقیماً در Google Sheets ذخیره می‌شود.',
    };

    try {
      const key = 'omid_demo_preregistrations';
      const existing = JSON.parse(localStorage.getItem(key) ?? '[]') as unknown[];
      existing.unshift({ ...payload, trackingCode: receipt.trackingCode, submittedAt: receipt.submittedAtIso });
      localStorage.setItem(key, JSON.stringify(existing.slice(0, 20)));
    } catch {
      // ignore storage errors
    }

    return receipt;
  },

  async submitMembership(payload: MembershipPayload): Promise<SubmissionReceipt> {
    if (appEnv.dataMode === 'gas') {
      return gasPost<SubmissionReceipt>('membership', payload);
    }

    await delay(380);
    const receipt: SubmissionReceipt = {
      trackingCode: generateDemoTrackingCode('OMD-MEM'),
      submittedAtIso: new Date().toISOString(),
      mode: 'demo',
      message:
        'درخواست عضویت در حالت نمایشی ثبت شد. با اتصال به Google Apps Script، رکورد جدید در برگه Memberships گوگل شیت ذخیره می‌شود.',
    };

    try {
      const key = 'omid_demo_memberships';
      const existing = JSON.parse(localStorage.getItem(key) ?? '[]') as unknown[];
      existing.unshift({ ...payload, trackingCode: receipt.trackingCode, submittedAt: receipt.submittedAtIso });
      localStorage.setItem(key, JSON.stringify(existing.slice(0, 20)));
    } catch {
      // ignore storage errors
    }

    return receipt;
  },
};
