import type { ReactNode } from 'react';
import Header from './Header';
import Footer from './Footer';

interface LayoutProps {
  children: ReactNode;
  showFooterWave?: boolean;
}

const Layout = ({ children, showFooterWave = false }: LayoutProps) => {
  return (
    <div className="min-h-screen bg-[#faf9f7] text-stone-900 flex flex-col overflow-x-clip selection:bg-stone-800 selection:text-stone-100">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:px-5 focus:py-3 focus:bg-stone-900 focus:text-stone-50 focus:text-xs focus:uppercase focus:tracking-[0.2em] focus:shadow-lg"
      >
        Skip to main content
      </a>

      <Header />

      <main id="main-content" className="w-full flex-1">
        {children}
      </main>

      <Footer showWave={showFooterWave} />
    </div>
  );
};

export default Layout;
