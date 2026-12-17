import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';

export default defineConfig({
  // مسیر نسبی './' باعث می‌شود سایت هم روی زیرمسیر ریپازیتوری GitHub Pages
  // (مثل https://user.github.io/omid-club/) و هم روی دامنه اختصاصی بدون خطای مسیر فایل‌ها اجرا شود.
  base: process.env.VITE_BASE_PATH || './',
  plugins: [react()],
  server: {
    port: 5173,
    host: true,
  },
  build: {
    target: 'es2020',
    sourcemap: false,
    cssCodeSplit: true,
  },
  test: {
    environment: 'jsdom',
    globals: true,
    setupFiles: ['./src/tests/setup.ts'],
  },
});
