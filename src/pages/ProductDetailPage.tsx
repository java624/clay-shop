import { Link, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import Layout from '../components/Layout';
import { getProductBySlug, products } from '../data/products';
import { getArtistBySlug } from '../data/artists';

const ProductDetailPage = () => {
  const { slug = '' } = useParams<{ slug: string }>();
  const product = getProductBySlug(slug);

  if (!product) {
    return (
      <Layout>
        <section className="pt-36 pb-28 px-6 md:px-16 max-w-4xl mx-auto text-center">
          <p className="text-[11px] uppercase tracking-[0.35em] text-stone-500 font-semibold mb-4">
            Collection Piece
          </p>
          <h1
            className="text-4xl md:text-6xl font-light tracking-wide text-stone-900 uppercase mb-6"
            style={{ fontFamily: "'Cormorant Garamond', serif" }}
          >
            Piece not found
          </h1>
          <p className="text-stone-600 text-sm md:text-base font-light mb-10 max-w-md mx-auto">
            This ceramic piece may have been archived or claimed by a collector. Explore our current editions below.
          </p>
          <Link
            to="/collections"
            className="inline-block px-8 py-4 text-[11px] uppercase tracking-[0.28em] font-semibold bg-stone-900 text-stone-50 hover:bg-stone-700 transition-colors"
          >
            Browse Collections
          </Link>
        </section>
      </Layout>
    );
  }

  const artist = getArtistBySlug(product.artistSlug);
  const related = products
    .filter((item) => item.slug !== product.slug)
    .sort((a, b) => (a.category === product.category ? -1 : b.category === product.category ? 1 : 0))
    .slice(0, 3);

  return (
    <Layout>
      <div className="pt-24 sm:pt-28 md:pt-32 pb-20 md:pb-24 px-4 sm:px-8 md:px-16 max-w-7xl mx-auto">
        <nav aria-label="Breadcrumb" className="mb-8 sm:mb-10 text-[11px] uppercase tracking-[0.22em] text-stone-600 flex flex-wrap items-center gap-2">
          <Link to="/" className="hover:text-stone-900 transition-colors">
            Home
          </Link>
          <span aria-hidden="true">/</span>
          <Link to="/collections" className="hover:text-stone-900 transition-colors">
            Collections
          </Link>
          <span aria-hidden="true">/</span>
          <span className="text-stone-900 font-medium">{product.name}</span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-6 relative bg-stone-100 overflow-hidden aspect-[4/5]"
          >
            <img
              src={product.img}
              alt={product.alt}
              className="w-full h-full object-cover"
            />
            {product.tag && (
              <span className="absolute top-4 left-4 bg-white/95 backdrop-blur-sm px-3 py-1.5 text-[10px] uppercase tracking-[0.28em] text-stone-800 font-semibold">
                {product.tag}
              </span>
            )}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="lg:col-span-6 flex flex-col"
          >
            <p className="text-[11px] uppercase tracking-[0.35em] text-stone-600 font-semibold mb-3">
              {product.category} • {product.material}
            </p>

            <h1
              className="text-[34px] sm:text-5xl md:text-6xl font-light tracking-wide text-stone-900 uppercase leading-[1.04] mb-4"
              style={{ fontFamily: "'Cormorant Garamond', serif" }}
            >
              {product.name}
            </h1>

            <div className="flex items-center gap-4 mb-8 pb-6 border-b border-stone-200">
              <span className="text-2xl font-light text-stone-900">{product.price}</span>
              <span className="text-[11px] uppercase tracking-[0.24em] px-3 py-1 bg-[#ece8e1] text-stone-800 font-medium">
                {product.inStock ? 'Made to order / Available' : 'Archived'}
              </span>
            </div>

            <p className="text-stone-700 text-sm md:text-base font-light leading-relaxed mb-8">
              {product.description}
            </p>

            <dl className="grid grid-cols-1 sm:grid-cols-2 gap-6 py-6 border-y border-stone-200 mb-8 text-sm">
              <div>
                <dt className="text-[10px] uppercase tracking-[0.3em] text-stone-600 font-semibold mb-1">
                  Clay Body
                </dt>
                <dd className="text-stone-900 font-light">{product.material}</dd>
              </div>
              <div>
                <dt className="text-[10px] uppercase tracking-[0.3em] text-stone-600 font-semibold mb-1">
                  Dimensions
                </dt>
                <dd className="text-stone-900 font-light">{product.dimensions}</dd>
              </div>
              <div>
                <dt className="text-[10px] uppercase tracking-[0.3em] text-stone-600 font-semibold mb-1">
                  Kiln Firing
                </dt>
                <dd className="text-stone-900 font-light">{product.firing}</dd>
              </div>
              {artist && (
                <div>
                  <dt className="text-[10px] uppercase tracking-[0.3em] text-stone-600 font-semibold mb-1">
                    Ceramicist
                  </dt>
                  <dd className="text-stone-900 font-light">
                    <Link to="/artists" className="underline underline-offset-4 hover:text-stone-600 transition-colors">
                      {artist.name}
                    </Link>
                  </dd>
                </div>
              )}
            </dl>

            <div className="mb-8">
              <h2 className="text-[11px] uppercase tracking-[0.3em] text-stone-700 font-semibold mb-2">
                Care Instructions
              </h2>
              <p className="text-sm text-stone-600 font-light leading-relaxed">
                {product.care}
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                to={`/contact?product=${encodeURIComponent(product.name)}`}
                className="px-8 py-4 text-center text-[11px] uppercase tracking-[0.28em] font-semibold bg-stone-900 text-stone-50 hover:bg-stone-700 transition-colors"
              >
                Inquire / Order Piece
              </Link>
              <Link
                to="/collections"
                className="px-8 py-4 text-center text-[11px] uppercase tracking-[0.28em] font-semibold border border-stone-300 text-stone-800 hover:border-stone-900 transition-colors"
              >
                Back to Collections
              </Link>
            </div>
          </motion.div>
        </div>

        <section className="mt-24 pt-16 border-t border-stone-200">
          <div className="flex items-end justify-between mb-10 gap-4">
            <h2
              className="text-3xl md:text-4xl font-light tracking-wide text-stone-900 uppercase"
              style={{ fontFamily: "'Cormorant Garamond', serif" }}
            >
              More from the studio
            </h2>
            <Link
              to="/collections"
              className="text-[11px] uppercase tracking-[0.28em] text-stone-700 hover:text-stone-900 underline underline-offset-4"
            >
              View all
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
            {related.map((item) => (
              <Link key={item.id} to={`/collections/${item.slug}`} className="group block">
                <div className="overflow-hidden bg-stone-100 aspect-[4/5] mb-4">
                  <img
                    src={item.img}
                    alt={item.alt}
                    loading="lazy"
                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-500"
                  />
                </div>
                <div className="flex items-baseline justify-between gap-2">
                  <h3
                    className="text-lg font-light tracking-wide text-stone-900 uppercase"
                    style={{ fontFamily: "'Cormorant Garamond', serif" }}
                  >
                    {item.name}
                  </h3>
                  <span className="text-sm font-light text-stone-700">{item.price}</span>
                </div>
                <p className="text-[11px] uppercase tracking-[0.22em] text-stone-600 mt-1">
                  {item.material}
                </p>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </Layout>
  );
};

export default ProductDetailPage;
