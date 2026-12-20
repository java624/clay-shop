import { Link } from 'react-router-dom';
import { motion, type Variants } from 'framer-motion';
import Layout from '../components/Layout';
import { artists } from '../data/artists';

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.1, duration: 0.65, ease: [0.25, 0.1, 0.25, 1] },
  }),
};

const slideIn = (direction: 'left' | 'right'): Variants => ({
  hidden: { opacity: 0, x: direction === 'left' ? -40 : 40 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.75, ease: [0.25, 0.1, 0.25, 1] },
  },
});

const ArtistsPage = () => {
  return (
    <Layout>
      <div className="pt-24 sm:pt-28 md:pt-32 pb-12 sm:pb-16 md:pb-20 px-4 sm:px-8 md:px-16 max-w-7xl mx-auto overflow-hidden">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-8">
          <div>
            <motion.span
              custom={0}
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              className="text-[11px] uppercase tracking-[0.38em] text-stone-600 font-semibold block mb-4"
            >
              The minds behind the clay
            </motion.span>
            <motion.h1
              custom={1}
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              className="text-[36px] sm:text-5xl md:text-7xl font-light tracking-wide text-stone-900 uppercase leading-[1.02]"
              style={{ fontFamily: "'Cormorant Garamond', serif" }}
            >
              Artists &<br />Designers
            </motion.h1>
          </div>
          <motion.p
            custom={2}
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            className="text-stone-700 text-sm md:text-base font-light max-w-xs leading-relaxed md:pb-2"
          >
            Three voices. Three cities. One shared belief — that clay,
            shaped with intention, becomes something more than material.
          </motion.p>
        </div>
      </div>

      <motion.div
        initial={{ scaleX: 0, originX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ duration: 0.8, delay: 0.4, ease: [0.25, 0.1, 0.25, 1] }}
        className="max-w-7xl mx-auto px-5 sm:px-8 md:px-16"
      >
        <div className="w-full h-px bg-stone-200" />
      </motion.div>

      <div className="max-w-7xl mx-auto px-4 sm:px-8 md:px-16 py-8 sm:py-12 md:py-20 overflow-x-hidden">
        {artists.map((artist, i) => {
          const isEven = i % 2 === 0;
          return (
            <article
              key={artist.id}
              className={`flex flex-col ${isEven ? 'md:flex-row' : 'md:flex-row-reverse'} gap-0 border-b border-stone-200`}
            >
              <motion.div
                variants={slideIn(isEven ? 'left' : 'right')}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: '-80px' }}
                className="md:w-1/2 overflow-hidden relative group"
                style={{ aspectRatio: '4/3' }}
              >
                <motion.img
                  src={artist.img}
                  alt={artist.alt}
                  loading="lazy"
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700"
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 0.7, ease: [0.25, 0.1, 0.25, 1] }}
                />
                <span className="absolute bottom-5 left-5 bg-white/95 backdrop-blur-sm px-3 py-1.5 text-[10px] uppercase tracking-[0.26em] text-stone-800 font-semibold">
                  {artist.tag}
                </span>
              </motion.div>

              <motion.div
                variants={slideIn(isEven ? 'right' : 'left')}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: '-80px' }}
                className="md:w-1/2 flex flex-col justify-center py-8 px-1 sm:p-10 md:p-14 lg:p-16"
              >
                <motion.span
                  aria-hidden="true"
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, delay: 0.3 }}
                  className="text-[52px] sm:text-[72px] md:text-[80px] font-light text-stone-300 leading-none mb-3 sm:mb-4 select-none"
                  style={{ fontFamily: "'Cormorant Garamond', serif" }}
                >
                  0{artist.id}
                </motion.span>

                <h2
                  className="text-3xl md:text-4xl font-light tracking-wide text-stone-900 uppercase leading-tight mb-2"
                  style={{ fontFamily: "'Cormorant Garamond', serif" }}
                >
                  {artist.name}
                </h2>
                <p className="text-[11px] uppercase tracking-[0.26em] text-stone-600 font-semibold mb-6">
                  {artist.role}
                </p>

                <div className="flex flex-wrap gap-6 mb-8">
                  <div>
                    <span className="text-[10px] uppercase tracking-[0.26em] text-stone-600 block mb-1">
                      Location
                    </span>
                    <span className="text-sm text-stone-800">{artist.location}</span>
                  </div>
                  <div>
                    <span className="text-[10px] uppercase tracking-[0.26em] text-stone-600 block mb-1">
                      Experience
                    </span>
                    <span className="text-sm text-stone-800">{artist.years}</span>
                  </div>
                </div>

                <p className="text-stone-700 text-sm md:text-base font-light leading-relaxed mb-6 max-w-md">
                  {artist.bio}
                </p>

                <motion.blockquote
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: 0.25 }}
                  className="text-stone-600 text-sm md:text-base italic font-light border-l-2 border-stone-300 pl-4 mb-8"
                >
                  {artist.quote}
                </motion.blockquote>

                <div className="flex gap-2 flex-wrap">
                  {artist.specialty.map((s, si) => (
                    <motion.span
                      key={s}
                      initial={{ opacity: 0, y: 8 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.4, delay: 0.1 * si }}
                      className="px-3 py-1.5 text-[10px] uppercase tracking-[0.22em] text-stone-700 border border-stone-300 font-semibold"
                    >
                      {s}
                    </motion.span>
                  ))}
                </div>
              </motion.div>
            </article>
          );
        })}
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="max-w-7xl mx-auto px-5 sm:px-8 md:px-16 pb-24 pt-6 text-center"
      >
        <p className="text-stone-600 text-sm md:text-base font-light mb-6">
          Explore their work in the collection
        </p>
        <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }} className="inline-block">
          <Link
            to="/collections"
            className="inline-block px-10 py-4 text-[11px] uppercase tracking-[0.28em] font-sans font-semibold bg-stone-900 text-stone-50 hover:bg-stone-700 transition-colors duration-300"
          >
            View Collections
          </Link>
        </motion.div>
      </motion.div>
    </Layout>
  );
};

export default ArtistsPage;
