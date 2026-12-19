import { Link } from 'react-router-dom';
import Layout from '../components/Layout';

const LegalPage = () => {
  return (
    <Layout>
      <div className="pt-28 md:pt-36 pb-24 px-5 sm:px-8 md:px-16 max-w-4xl mx-auto space-y-16">
        <header className="border-b border-stone-200 pb-8">
          <p className="text-[11px] uppercase tracking-[0.35em] text-stone-600 font-semibold mb-4">
            Studio Information
          </p>
          <h1
            className="text-4xl md:text-6xl font-light uppercase text-stone-900"
            style={{ fontFamily: "'Cormorant Garamond', serif" }}
          >
            Policies & Shipping
          </h1>
        </header>

        <section id="privacy" className="space-y-4">
          <h2
            className="text-2xl md:text-3xl font-light uppercase text-stone-900"
            style={{ fontFamily: "'Cormorant Garamond', serif" }}
          >
            Privacy Policy
          </h2>
          <p className="text-sm md:text-base text-stone-700 font-light leading-relaxed">
            Klei Works collects only the contact details you voluntarily provide when inquiring about pieces, bespoke commissions, or subscribing to studio dispatches. We never sell or share personal information with third-party advertisers.
          </p>
        </section>

        <section id="terms" className="space-y-4">
          <h2
            className="text-2xl md:text-3xl font-light uppercase text-stone-900"
            style={{ fontFamily: "'Cormorant Garamond', serif" }}
          >
            Terms of Use
          </h2>
          <p className="text-sm md:text-base text-stone-700 font-light leading-relaxed">
            Because every vessel is thrown and glazed by hand, slight variations in dimensions, colour speckle, and surface texture are inherent to the craft and are not considered defects.
          </p>
        </section>

        <section id="shipping" className="space-y-4">
          <h2
            className="text-2xl md:text-3xl font-light uppercase text-stone-900"
            style={{ fontFamily: "'Cormorant Garamond', serif" }}
          >
            Shipping & Returns
          </h2>
          <p className="text-sm md:text-base text-stone-700 font-light leading-relaxed">
            In-stock pieces ship within 3–5 business days in eco-friendly protective packaging. If a piece arrives damaged, notify us within 48 hours with photos for a complimentary replacement or full refund.
          </p>
        </section>

        <div className="pt-4">
          <Link
            to="/collections"
            className="inline-block px-8 py-4 text-[11px] uppercase tracking-[0.28em] font-semibold bg-stone-900 text-stone-50 hover:bg-stone-700 transition-colors"
          >
            Return to Collections
          </Link>
        </div>
      </div>
    </Layout>
  );
};

export default LegalPage;
