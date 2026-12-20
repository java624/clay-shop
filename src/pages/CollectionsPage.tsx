import { useMemo } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { motion, AnimatePresence, type Variants } from 'framer-motion';
import Layout from '../components/Layout';
import { PRODUCT_CATEGORIES, products, type ProductCategory } from '../data/products';

const headerVariants: Variants = {
  hidden: { opacity: 0, y: -20 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.12, duration: 0.6, ease: [0.25, 0.1, 0.25, 1] },
  }),
};

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 40 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.06, duration: 0.5, ease: [0.25, 0.1, 0.25, 1] },
  }),
  exit: { opacity: 0, scale: 0.96, transition: { duration: 0.25 } },
};

const validCategories = new Set<string>(PRODUCT_CATEGORIES.map((c) => c.id));

const CollectionsPage = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const categoryParam = searchParams.get('category') || 'all';
  const active: 'all' | ProductCategory = validCategories.has(categoryParam)
    ? (categoryParam as 'all' | ProductCategory)
    : 'all';

  const filtered = useMemo(
    () => (active === 'all' ? products : products.filter((p) => p.category === active)),
    [active]
  );

  const handleFilterClick = (category: 'all' | ProductCategory) => {
    if (category === 'all') {
      setSearchParams({});
    } else {
      setSearchParams({ category });
    }
  };

  return (
    <Layout>
      <div className="pt-24 sm:pt-28 md:pt-32 pb-10 sm:pb-14 px-4 sm:px-8 md:px-16 max-w-7xl mx-auto overflow-hidden">
        <motion.span
          custom={0}
          variants={headerVariants}
          initial="hidden"
          animate="visible"
          className="text-[11px] uppercase tracking-[0.38em] text-stone-600 font-semibold block mb-4"
        >
          Handcrafted ceramics
        </motion.span>

        <motion.h1
          custom={1}
          variants={headerVariants}
          initial="hidden"
          animate="visible"
          className="text-[36px] sm:text-5xl md:text-7xl font-light tracking-wide text-stone-900 uppercase leading-[1.02] mb-5 sm:mb-6"
          style={{ fontFamily: "'Cormorant Garamond', serif" }}
        >
          Our<br />Collections
        </motion.h1>

        <motion.p
          custom={2}
          variants={headerVariants}
          initial="hidden"
          animate="visible"
          className="text-stone-700 text-sm md:text-base font-light max-w-md leading-relaxed"
        >
          Each piece is shaped by hand, fired with intention, and finished with care —
          a small universe of earth and fire brought to your table.
        </motion.p>
      </div>

      <motion.div
        initial={{ scaleX: 0, originX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ duration: 0.8, delay: 0.35, ease: [0.25, 0.1, 0.25, 1] }}
        className="max-w-7xl mx-auto px-5 sm:px-8 md:px-16"
      >
        <div className="w-full h-px bg-stone-200" />
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.45 }}
        className="max-w-7xl mx-auto px-4 sm:px-8 md:px-16 py-6 sm:py-8 flex items-center gap-2 flex-wrap"
      >
        {PRODUCT_CATEGORIES.map((category) => {
          const isSelected = active === category.id;
          return (
            <motion.button
              key={category.id}
              type="button"
              aria-pressed={isSelected}
              onClick={() => handleFilterClick(category.id)}
              whileTap={{ scale: 0.96 }}
              whileHover={{ scale: 1.02 }}
              className={`px-4 py-2 sm:px-5 sm:py-2.5 text-[10px] sm:text-[11px] uppercase tracking-[0.22em] sm:tracking-[0.26em] font-sans font-semibold transition-all duration-300 border focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-stone-900 ${
                isSelected
                  ? 'bg-stone-900 text-stone-50 border-stone-900'
                  : 'bg-transparent text-stone-700 border-stone-300 hover:border-stone-500 hover:text-stone-900'
              }`}
            >
              {category.label}
            </motion.button>
          );
        })}
        <motion.span
          key={filtered.length}
          aria-live="polite"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="w-full sm:w-auto sm:ml-auto pt-2 sm:pt-0 text-[11px] uppercase tracking-[0.26em] text-stone-600 font-sans"
        >
          {filtered.length} {filtered.length === 1 ? 'piece' : 'pieces'}
        </motion.span>
      </motion.div>

      <div className="max-w-7xl mx-auto px-4 sm:px-8 md:px-16 pb-20 sm:pb-28">
        <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 sm:gap-x-8 gap-y-10 sm:gap-y-12">
          <AnimatePresence mode="popLayout">
            {filtered.map((product, i) => (
              <motion.article
                key={product.id}
                custom={i}
                variants={cardVariants}
                initial="hidden"
                animate="visible"
                exit="exit"
                layout
              >
                <Link
                  to={`/collections/${product.slug}`}
                  className="group block focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-stone-900"
                >
                  <div className="relative overflow-hidden bg-stone-100 mb-5" style={{ aspectRatio: '4/5' }}>
                    <motion.img
                      src={product.img}
                      alt={product.alt}
                      loading="lazy"
                      className="w-full h-full object-cover grayscale group-hover:grayscale-0"
                      whileHover={{ scale: 1.06 }}
                      transition={{ duration: 0.6, ease: [0.25, 0.1, 0.25, 1] }}
                    />
                    {product.tag && (
                      <span className="absolute top-3 left-3 bg-white/95 backdrop-blur-sm px-2.5 py-1 text-[10px] uppercase tracking-[0.24em] text-stone-800 font-semibold">
                        {product.tag}
                      </span>
                    )}
                    <div className="absolute inset-0 bg-stone-900/0 group-hover:bg-stone-900/10 transition-all duration-500" />
                    <div className="absolute bottom-0 left-0 w-0 h-[2px] bg-stone-800 group-hover:w-full transition-all duration-500" />
                  </div>

                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <h2
                        className="text-lg font-light tracking-wide text-stone-900 uppercase"
                        style={{ fontFamily: "'Cormorant Garamond', serif" }}
                      >
                        {product.name}
                      </h2>
                      <p className="text-[11px] text-stone-600 uppercase tracking-[0.2em] mt-1 font-medium">
                        {product.material}
                      </p>
                    </div>
                    <span className="text-sm font-light text-stone-800 mt-1 shrink-0">{product.price}</span>
                  </div>
                </Link>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </Layout>
  );
};

export default CollectionsPage;
