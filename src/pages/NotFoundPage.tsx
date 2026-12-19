import { Link } from 'react-router-dom';
import Layout from '../components/Layout';

const NotFoundPage = () => {
  return (
    <Layout>
      <section className="pt-36 pb-28 px-6 md:px-16 max-w-4xl mx-auto text-center">
        <p className="text-[11px] uppercase tracking-[0.35em] text-stone-600 font-semibold mb-4">
          Error 404
        </p>
        <h1
          className="text-5xl md:text-7xl font-light tracking-wide text-stone-900 uppercase mb-6"
          style={{ fontFamily: "'Cormorant Garamond', serif" }}
        >
          Page not found
        </h1>
        <p className="text-stone-700 text-sm md:text-base font-light max-w-md mx-auto mb-10 leading-relaxed">
          The page you are looking for has moved or does not exist. Continue exploring our ceramic collections or return to the studio home page.
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          <Link
            to="/"
            className="px-8 py-4 text-[11px] uppercase tracking-[0.28em] font-semibold bg-stone-900 text-stone-50 hover:bg-stone-700 transition-colors"
          >
            Back to Home
          </Link>
          <Link
            to="/collections"
            className="px-8 py-4 text-[11px] uppercase tracking-[0.28em] font-semibold border border-stone-300 text-stone-800 hover:border-stone-900 transition-colors"
          >
            Browse Collections
          </Link>
        </div>
      </section>
    </Layout>
  );
};

export default NotFoundPage;
