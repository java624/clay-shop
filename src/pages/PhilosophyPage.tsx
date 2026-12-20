import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import Layout from '../components/Layout';
import potteryImage from '../assets/pottery-kiln.jpg';
import wheelImage from '../assets/pottery-wheel.png';

const elements = [
  {
    number: '01',
    title: 'Earth',
    description:
      'Local stoneware, terracotta, and raw porcelain sourced in small batches. Each mineral vein shapes the tone and speckle of the finished vessel.',
  },
  {
    number: '02',
    title: 'Water',
    description:
      'River-softened water transforms dry mineral dust into plastic clay, allowing the wheel and our hands to coax form without force.',
  },
  {
    number: '03',
    title: 'Air',
    description:
      'Slow ambient drying over five to ten days lets moisture leave evenly, preventing cracks and teaching patience before the kiln.',
  },
  {
    number: '04',
    title: 'Fire',
    description:
      'Fired up to 1300 °C in reduction, oxidation, or raku kilns. Flame leaves irreversible marks that no factory mould can replicate.',
  },
  {
    number: '05',
    title: 'Human Touch',
    description:
      'Every rim thickness, thumb impression, and glaze dip is guided by the hand of the maker—making each piece singular.',
  },
];

const faqs = [
  {
    question: 'Are Klei Works ceramics safe for everyday dining?',
    answer:
      'All tableware marked stoneware, earthenware, or porcelain is fired with food-safe, lead-free glazes. Decorative raku vessels are intended for dry botanicals only.',
  },
  {
    question: 'Can I commission a custom tableware set for a restaurant or home?',
    answer:
      'Yes. We collaborate with chefs, architects, and private collectors on bespoke tableware runs starting from 12 pieces. Lead time is typically 4 to 6 weeks.',
  },
  {
    question: 'Why do two pieces from the same collection look slightly different?',
    answer:
      'Hand-throwing and kiln placement naturally introduce subtle variations in height, rim curve, and glaze pooling. We celebrate these differences as proof of craft.',
  },
  {
    question: 'How do you package fragile ceramics for international shipping?',
    answer:
      'Every piece is double-boxed in molded recycled pulp and biodegradable honeycomb cushioning, fully insured against transit damage.',
  },
];

const PhilosophyPage = () => {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <Layout>
      <section className="pt-24 sm:pt-28 md:pt-36 pb-12 sm:pb-16 px-4 sm:px-8 md:px-16 max-w-7xl mx-auto">
        <motion.p
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-[11px] uppercase tracking-[0.38em] text-stone-600 font-semibold mb-4"
        >
          Craft & Origin
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-[36px] sm:text-5xl md:text-7xl font-light tracking-wide text-stone-900 uppercase leading-[1.02] mb-6 sm:mb-8"
          style={{ fontFamily: "'Cormorant Garamond', serif" }}
        >
          Our Studio<br />Philosophy
        </motion.h1>
        <p className="text-stone-700 text-base md:text-lg font-light max-w-2xl leading-relaxed">
          Klei Works began as an answer to disposable objects. We believe the vessels you hold each morning should carry weight, warmth, and the quiet trace of the hands that formed them.
        </p>
      </section>

      <div className="max-w-7xl mx-auto px-5 sm:px-8 md:px-16">
        <div className="w-full h-px bg-stone-200" />
      </div>

      <section className="py-14 md:py-24 px-4 sm:px-8 md:px-16 max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 items-center">
        <div className="md:col-span-6">
          <div className="aspect-[4/3] bg-[#ece8e1] overflow-hidden">
            <img
              src={potteryImage}
              alt="Handcrafted ceramic vessels stacked inside the Klei Works studio kiln"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
        <div className="md:col-span-6 space-y-6">
          <h2
            className="text-3xl md:text-5xl font-light text-stone-900 uppercase leading-tight"
            style={{ fontFamily: "'Cormorant Garamond', serif" }}
          >
            Five elements in slow dialogue
          </h2>
          <p className="text-stone-700 text-sm md:text-base font-light leading-relaxed">
            From raw mineral clay to the final cooling of the kiln, each batch spends up to three weeks passing through our studio tables. Nothing is rushed, because clay remembers impatience.
          </p>
          <p className="text-stone-700 text-sm md:text-base font-light leading-relaxed">
            Our makers work across Kyiv, Lviv, and Odesa—sharing mineral recipes while preserving distinct personal silhouettes.
          </p>
        </div>
      </section>

      <section className="bg-[#f2ede4] py-16 md:py-20 px-4 sm:px-8 md:px-16">
        <div className="max-w-7xl mx-auto">
          <h2
            className="text-3xl md:text-5xl font-light text-stone-900 uppercase mb-12"
            style={{ fontFamily: "'Cormorant Garamond', serif" }}
          >
            The Five Elements
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8">
            {elements.map((el) => (
              <article key={el.number} className="border-t border-stone-400/50 pt-6">
                <span className="text-xs tracking-[0.3em] text-stone-600 font-semibold block mb-3">
                  {el.number}
                </span>
                <h3
                  className="text-2xl font-light uppercase text-stone-900 mb-3"
                  style={{ fontFamily: "'Cormorant Garamond', serif" }}
                >
                  {el.title}
                </h3>
                <p className="text-sm text-stone-700 font-light leading-relaxed">
                  {el.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="care" className="py-16 md:py-24 px-4 sm:px-8 md:px-16 max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-12 items-center">
        <div className="md:col-span-6 space-y-6 order-2 md:order-1">
          <p className="text-[11px] uppercase tracking-[0.35em] text-stone-600 font-semibold">
            Longevity
          </p>
          <h2
            className="text-3xl md:text-5xl font-light text-stone-900 uppercase leading-tight"
            style={{ fontFamily: "'Cormorant Garamond', serif" }}
          >
            Care Guide
          </h2>
          <ul className="space-y-4 text-sm md:text-base text-stone-700 font-light leading-relaxed list-disc pl-5">
            <li>Wash stoneware and glazed tableware gently with warm water and mild soap.</li>
            <li>Avoid moving vessels directly from refrigerator to oven or boiling water.</li>
            <li>Dry unglazed raw bases thoroughly before stacking to allow the clay to breathe.</li>
            <li>Keep raku and pit-fired decorative vessels away from standing water.</li>
          </ul>
        </div>
        <div className="md:col-span-6 order-1 md:order-2 flex justify-center">
          <div className="w-full max-w-md aspect-square bg-[#7c654b]/10 rounded-full flex items-center justify-center p-8">
            <img
              src={wheelImage}
              alt="Artisan hands shaping a stoneware vessel on a spinning pottery wheel"
              loading="lazy"
              className="w-full h-full object-contain"
            />
          </div>
        </div>
      </section>

      <section id="faq" className="py-14 pb-20 md:pb-28 px-4 sm:px-8 md:px-16 max-w-4xl mx-auto">
        <h2
          className="text-3xl md:text-5xl font-light text-stone-900 uppercase mb-10 text-center"
          style={{ fontFamily: "'Cormorant Garamond', serif" }}
        >
          Frequently Asked Questions
        </h2>

        <div className="divide-y divide-stone-200 border-y border-stone-200">
          {faqs.map((item, idx) => {
            const isOpen = openFaq === idx;
            const panelId = `faq-panel-${idx}`;
            const buttonId = `faq-button-${idx}`;
            return (
              <div key={item.question}>
                <h3>
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full py-6 flex items-center justify-between gap-6 text-left text-stone-900 hover:text-stone-600 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-stone-900"
                  >
                    <span className="text-base md:text-lg font-normal">{item.question}</span>
                    <span aria-hidden="true" className="text-xl font-light shrink-0">
                      {isOpen ? '−' : '+'}
                    </span>
                  </button>
                </h3>
                {isOpen && (
                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={buttonId}
                    className="pb-6 text-sm md:text-base text-stone-700 font-light leading-relaxed"
                  >
                    {item.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div className="mt-14 text-center">
          <Link
            to="/collections"
            className="inline-block px-10 py-4 text-[11px] uppercase tracking-[0.28em] font-semibold bg-stone-900 text-stone-50 hover:bg-stone-700 transition-colors"
          >
            Explore the Collections
          </Link>
        </div>
      </section>
    </Layout>
  );
};

export default PhilosophyPage;
