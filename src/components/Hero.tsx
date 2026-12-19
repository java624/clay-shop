import bgImage from '../assets/hero-bg.jpg';
import { LogoMark } from './Logo';

const CircularText = () => (
  <svg viewBox="0 0 400 400" className="absolute inset-0 w-full h-full" aria-hidden="true">
    <defs>
      <path id="cw-circle" d="M200,200 m-155,0 a155,155 0 1,1 310,0 a155,155 0 1,1 -310,0" />
    </defs>
    <text
      fill="rgba(255,255,255,0.88)"
      fontSize="14"
      fontFamily="'Cormorant Garamond', serif"
      letterSpacing="6.5"
      fontWeight="400"
    >
      <textPath href="#cw-circle" startOffset="0%">
        • KLEI WORKS • ARTISAN TABLEWARE • HANDCRAFTED PIECES •
      </textPath>
    </text>
  </svg>
);

const Hero = () => {
  return (
    <section
      id="hero"
      aria-label="Klei Works introduction"
      className="fixed top-0 left-0 w-full h-screen bg-stone-950 text-stone-100 flex flex-col justify-center items-center overflow-hidden z-0"
    >
      <h1 className="sr-only">
        Klei Works — Handcrafted Artisan Ceramics and Tableware
      </h1>

      <div
        aria-hidden="true"
        className="absolute inset-0 bg-cover bg-center z-0 scale-[1.08] md:translate-x-[-110px] md:translate-y-[15px] transition-all duration-300"
        style={{ backgroundImage: `url(${bgImage})` }}
      />

      <div
        aria-hidden="true"
        className="absolute inset-0 z-10"
        style={{
          background:
            'linear-gradient(160deg, rgba(25,18,14,0.55) 0%, rgba(15,10,8,0.4) 50%, rgba(25,18,14,0.6) 100%)',
        }}
      />

      <div className="relative z-20 px-4 md:translate-x-[1.5%] md:translate-y-[1%]">
        <div className="relative w-[250px] h-[250px] sm:w-[300px] sm:h-[300px] md:w-[390px] md:h-[390px] group animate-[fadeInScale_1.2s_ease-out_both]">
          <div className="absolute inset-0 rounded-full backdrop-blur-[5px] bg-white/[0.03] border border-white/10 shadow-[0_0_60px_rgba(0,0,0,0.4)]" />
          <div className="absolute inset-[6px] rounded-full border border-white/5 opacity-60" />

          <div
            className="hero-spin absolute inset-[12px] sm:inset-[14px] md:inset-[16px]"
            style={{ animation: 'slowRotate 70s linear infinite' }}
          >
            <CircularText />
          </div>

          <div className="absolute inset-0 flex items-center justify-center transition-transform duration-700 group-hover:scale-[1.02]">
            <LogoMark size={120} className="text-white/90 sm:w-[135px] sm:h-[135px] md:w-[145px] md:h-[145px]" />
          </div>
        </div>
      </div>

      <style>{`
        @keyframes fadeInScale {
          from { opacity: 0; transform: scale(0.96); }
          to   { opacity: 1; transform: scale(1); }
        }
        @keyframes slowRotate {
          from { transform: rotate(0deg); }
          to   { transform: rotate(360deg); }
        }
        @media (prefers-reduced-motion: reduce) {
          .hero-spin {
            animation: none !important;
          }
        }
      `}</style>
    </section>
  );
};

export default Hero;
