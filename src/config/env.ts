export type DataMode = 'demo' | 'gas';

export interface AppEnv {
  dataMode: DataMode;
  gasWebAppUrl: string;
  brandLogoUrl: string;
  siteUrl: string;
}

function resolveDataMode(raw: string | undefined): DataMode {
  if (raw === 'gas') return 'gas';
  return 'demo';
}

export function loadEnv(): AppEnv {
  const dataMode = resolveDataMode(import.meta.env.VITE_DATA_MODE);
  const gasWebAppUrl = (import.meta.env.VITE_GAS_WEBAPP_URL ?? '').trim();
  const brandLogoUrl = (import.meta.env.VITE_BRAND_LOGO_URL ?? '').trim();
  const siteUrl = (import.meta.env.VITE_SITE_URL ?? '').trim();

  if (dataMode === 'gas' && !gasWebAppUrl) {
    throw new Error(
      'پیکربندی محیطی ناقص است: در حالت VITE_DATA_MODE=gas تعریف متغیر VITE_GAS_WEBAPP_URL (آدرس Web App گوگل اپس اسکریپت) الزامی است.'
    );
  }

  return {
    dataMode,
    gasWebAppUrl,
    brandLogoUrl,
    siteUrl,
  };
}

export const appEnv: AppEnv = loadEnv();
