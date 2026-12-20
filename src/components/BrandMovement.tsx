import React, { useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import leftHand from '../assets/left-hand.png';
import rightHand from '../assets/right-hand.png';

const BrandMovement = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });

  const leftY = useTransform(scrollYProgress, [0, 1], [60, -180]);
  const rightY = useTransform(scrollYProgress, [0, 1], [-220, 120]);
  const leftX = useTransform(scrollYProgress, [0, 0.5, 1], [-40, 20, -40]);
  const rightX = useTransform(scrollYProgress, [0, 0.5, 1], [40, -20, 40]);
  const clayRotate = useTransform(scrollYProgress, [0, 1], [0, 180]);
  const textRotate = useTransform(clayRotate, (r) => -r);

  const borderRadius = useTransform(
    scrollYProgress,
    [0, 0.5, 1],
    [
      '42% 58% 52% 48% / 45% 45% 55% 55%',
      '60% 40% 68% 32% / 50% 60% 40% 50%',
      '48% 52% 42% 58% / 55% 45% 55% 45%',
    ]
  );

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail('');
  };

  return (
    <section
      ref={containerRef}
      id="movement"
      className="relative z-20 w-full bg-[#f4f3f0] text-stone-900 md:min-h-screen flex flex-col justify-between py-12 md:py-20 overflow-hidden"
    >
      <div aria-hidden="true" className="w-full absolute top-0 left-0 z-30 transform -translate-y-[99%] pointer-events-none">
        <svg
          viewBox="0 0 1440 160"
          preserveAspectRatio="none"
          className="w-full block text-[#f4f3f0] h-[80px] sm:h-[110px] md:h-[140px]"
        >
          <path d="M0,135 C400,155 900,170 1440,45 L1440,160 L0,160 Z" fill="currentColor" />
        </svg>
      </div>

      <div className="flex-grow flex items-center justify-center relative w-full max-w-[1400px] mx-auto px-4 md:px-12 min-h-[340px] sm:min-h-[520px] md:min-h-[760px]">
        <div className="relative w-[270px] h-[270px] sm:w-[360px] sm:h-[360px] md:w-[680px] md:h-[680px] lg:w-[760px] lg:h-[760px] flex items-center justify-center">
          <motion.div
            style={{ y: leftY, x: leftX }}
            className="absolute left-[-18%] sm:left-[-22%] md:left-[-26%] w-[48%] sm:w-[52%] h-[92%] z-20 pointer-events-none"
          >
            <img
              src={leftHand}
              alt="Artisan left hand shaping clay"
              loading="lazy"
              className="w-full h-full object-contain mix-blend-multiply"
            />
          </motion.div>

          <motion.div
            style={{ borderRadius, rotate: clayRotate }}
            className="w-[185px] h-[185px] sm:w-[240px] sm:h-[240px] md:w-[440px] md:h-[440px] lg:w-[480px] lg:h-[480px] bg-[#7b654e] flex items-center justify-center p-6 sm:p-8 md:p-16 text-center shadow-inner relative z-10 select-none"
          >
            <motion.div
              style={{ borderRadius }}
              className="absolute inset-[-12px] md:inset-[-20px] border border-stone-800/10 pointer-events-none scale-105"
            />

            <motion.div
              style={{ rotate: textRotate }}
              className="w-full h-full flex items-center justify-center"
            >
              <p className="font-sans font-medium text-lg sm:text-xl md:text-[38px] lg:text-[40px] tracking-tight text-[#f4f3f0] leading-[1.1] max-w-[160px] sm:max-w-[200px] md:max-w-[380px]">
                A movement, <br />
                not a brand.
              </p>
            </motion.div>
          </motion.div>

          <motion.div
            style={{ y: rightY, x: rightX }}
            className="absolute right-[-18%] sm:right-[-22%] md:right-[-26%] w-[48%] sm:w-[52%] h-[92%] z-20 pointer-events-none"
          >
            <img
              src={rightHand}
              alt="Artisan right hand shaping clay"
              loading="lazy"
              className="w-full h-full object-contain mix-blend-multiply"
            />
          </motion.div>
        </div>
      </div>

      <div className="w-full flex flex-col items-center text-center px-6 mt-6 md:mt-12 pb-16 relative z-20">
        <p className="font-sans text-xs md:text-sm uppercase tracking-[0.2em] text-[#5e4a37] mb-3 font-semibold">
          Never miss a new collection
        </p>
        <form onSubmit={handleSubscribe} className="w-full max-w-sm flex flex-col items-center space-y-4">
          <label htmlFor="newsletter-email" className="sr-only">
            Email address for newsletter
          </label>
          <input
            id="newsletter-email"
            type="email"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              if (subscribed) setSubscribed(false);
            }}
            placeholder="Email address..."
            className="w-full bg-transparent border-b border-stone-800/35 py-2 text-center text-stone-900 placeholder-stone-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-stone-900 focus:border-stone-900 text-xs md:text-sm font-light transition-colors"
            required
          />
          <button
            type="submit"
            className="group flex items-center space-x-2 text-[11px] md:text-xs font-bold uppercase tracking-[0.24em] text-stone-900 hover:text-stone-700 transition-colors pt-2 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-stone-900"
          >
            <span>Sign up to our newsletter</span>
            <svg
              aria-hidden="true"
              className="w-4 h-4 transform group-hover:translate-x-1 transition-transform duration-300"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
            </svg>
          </button>

          {subscribed && (
            <p role="status" aria-live="polite" className="text-xs text-stone-800 font-medium pt-1">
              You are subscribed to Klei Works studio updates.
            </p>
          )}
        </form>
      </div>
    </section>
  );
};

export default BrandMovement;
