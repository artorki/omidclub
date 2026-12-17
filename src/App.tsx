import { HashRouter, Route, Routes } from 'react-router-dom';
import { PageLayout } from './components/layout/PageLayout';
import { ToastProvider } from './components/ui/Toast';
import { AboutPage } from './pages/AboutPage';
import { ArticleDetailPage } from './pages/ArticleDetailPage';
import { DesignSystemPage } from './pages/DesignSystemPage';
import { GalleryPage } from './pages/GalleryPage';
import { HomePage } from './pages/HomePage';
import { JournalPage } from './pages/JournalPage';
import { MembershipPage } from './pages/MembershipPage';
import { NotFoundPage } from './pages/NotFoundPage';
import { ProgramsPage } from './pages/ProgramsPage';

/**
 * استفاده از HashRouter باعث می‌شود تمام مسیرهای داخلی سایت روی GitHub Pages
 * بدون نیاز به تنظیمات سرور و بدون خطای ۴۰۴ هنگام رفرش صفحه به‌درستی کار کنند.
 */
export function App() {
  return (
    <HashRouter
      future={{
        v7_startTransition: true,
        v7_relativeSplatPath: true,
      }}
    >
      <ToastProvider>
        <PageLayout>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/programs" element={<ProgramsPage />} />
            <Route path="/gallery" element={<GalleryPage />} />
            <Route path="/journal" element={<JournalPage />} />
            <Route path="/journal/:slug" element={<ArticleDetailPage />} />
            <Route path="/membership" element={<MembershipPage />} />
            <Route path="/design-system" element={<DesignSystemPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </PageLayout>
      </ToastProvider>
    </HashRouter>
  );
}
