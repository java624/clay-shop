import bgImage from '../assets/hero-bg.jpg';
import { LogoMark } from './Logo';

const HERO_IMG_WIDTH = 4427;
const HERO_IMG_HEIGHT = 2951;
const BOWL_CENTER_X = 56.2;
const BOWL_CENTER_Y = 48.4;
const MEDALLION_WIDTH_PCT = 25;

const heroBoxStyle = {
  width: 'max(116%, 158vh)',
  aspectRatio: `${HERO_IMG_WIDTH} / ${HERO_IMG_HEIGHT}`,
  left: '50%',
  top: '50%',
  transform: `translate(-${BOWL_CENTER_X}%, -${BOWL_CENTER_Y}%)`,
} as const;

const CircularText = () => (
  <svg viewBox="0 0 400 400" className="absolute inset-0 w-full h-full" aria-hidden="true">
    <defs>
      <path id="cw-circle" d="M200,200 m-155,0 a155,155 0 1,1 310,0 a155,155 0 1,1 -310,0" />
    </defs>
    <text
      fill="rgba(255,255,255,0.9)"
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
      className="fixed top-0 left-0 w-full h-screen bg-stone-950 text-stone-100 overflow-hidden z-0"
    >
      <h1 className="sr-only">
        Klei Works — Handcrafted Artisan Ceramics and Tableware
      </h1>

      <div aria-hidden="true" className="absolute z-0 pointer-events-none" style={heroBoxStyle}>
        <img
          src={bgImage}
          alt=""
          width={HERO_IMG_WIDTH}
          height={HERO_IMG_HEIGHT}
          fetchPriority="high"
          className="w-full h-full object-cover select-none"
        />
      </div>

      <div
        aria-hidden="true"
        className="absolute inset-0 z-10 pointer-events-none"
        style={{
          background:
            'linear-gradient(160deg, rgba(25,18,14,0.55) 0%, rgba(15,10,8,0.4) 50%, rgba(25,18,14,0.6) 100%)',
        }}
      />

      <div className="absolute z-20 pointer-events-none" style={heroBoxStyle}>
        <div
          className="absolute aspect-square -translate-x-1/2 -translate-y-1/2"
          style={{
            left: `${BOWL_CENTER_X}%`,
            top: `${BOWL_CENTER_Y}%`,
            width: `${MEDALLION_WIDTH_PCT}%`,
          }}
        >
          <div className="relative w-full h-full group animate-[fadeInScale_1.2s_ease-out_both]">
            <div className="absolute inset-0 rounded-full backdrop-blur-[5px] bg-white/[0.03] border border-white/10 shadow-[0_0_60px_rgba(0,0,0,0.4)]" />
            <div className="absolute inset-[1.5%] rounded-full border border-white/5 opacity-60" />

            <div
              className="hero-spin absolute inset-[4%]"
              style={{ animation: 'slowRotate 70s linear infinite' }}
            >
              <CircularText />
            </div>

            <div className="absolute inset-0 flex items-center justify-center transition-transform duration-700 group-hover:scale-[1.02]">
              <LogoMark className="w-[37%] h-[37%] text-white/90" />
            </div>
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
