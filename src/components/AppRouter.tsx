import { Suspense, lazy } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import ScrollToTop from './ScrollToTop';
import App from '../App.tsx';

const CollectionsPage = lazy(() => import('../pages/CollectionsPage.tsx'));
const ProductDetailPage = lazy(() => import('../pages/ProductDetailPage.tsx'));
const ArtistsPage = lazy(() => import('../pages/ArtistsPage.tsx'));
const PhilosophyPage = lazy(() => import('../pages/PhilosophyPage.tsx'));
const ContactPage = lazy(() => import('../pages/ContactPage.tsx'));
const LegalPage = lazy(() => import('../pages/LegalPage.tsx'));
const NotFoundPage = lazy(() => import('../pages/NotFoundPage.tsx'));

const PageLoader = () => (
  <div className="min-h-screen bg-[#faf9f7] flex items-center justify-center text-stone-700 text-xs uppercase tracking-[0.3em]">
    Loading Klei Works…
  </div>
);

export const AppRouter = () => (
  <BrowserRouter>
    <ScrollToTop />
    <Suspense fallback={<PageLoader />}>
      <Routes>
        <Route path="/" element={<App />} />
        <Route path="/collections" element={<CollectionsPage />} />
        <Route path="/collections/:slug" element={<ProductDetailPage />} />
        <Route path="/artists" element={<ArtistsPage />} />
        <Route path="/philosophy" element={<PhilosophyPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/legal" element={<LegalPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </Suspense>
  </BrowserRouter>
);
