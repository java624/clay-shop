import { Link } from 'react-router-dom';
import platesImage from '../assets/ceramic-plates.jpg';

const Collections = () => {
  return (
    <section
      id="collections"
      className="relative z-20 w-full bg-[#dbdeda] text-stone-900 md:min-h-screen flex flex-col pb-20 md:pb-24 overflow-visible"
    >
      <div aria-hidden="true" className="w-full absolute top-0 left-0 z-30 transform -translate-y-[99%] pointer-events-none">
        <svg
          viewBox="0 0 1440 160"
          preserveAspectRatio="none"
          className="w-full block text-[#dbdeda] h-[80px] sm:h-[110px] md:h-[140px]"
        >
          <path d="M0,135 C400,155 900,170 1440,45 L1440,160 L0,160 Z" fill="currentColor" />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto w-full px-5 sm:px-6 md:px-16 pt-12 md:pt-28 grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-16 items-center flex-grow relative z-20">
        <div className="md:col-span-5 flex flex-col space-y-6 md:pr-4">
          <h2 className="font-sans font-medium text-[34px] sm:text-[42px] md:text-[56px] tracking-tight leading-[1.05] text-stone-900">
            Each piece a <br />
            unique story.
          </h2>
          <div className="space-y-4 font-sans text-sm md:text-base text-stone-800 font-light leading-relaxed max-w-sm tracking-wide">
            <p>
              For a clay product to be moulded into existence, it requires the unity of five elements: earth,
              water, fire, air, and the creative human touch.
            </p>
            <p>
              Klei Works celebrates each product's natural origin and its creative journey, presenting each
              work as a true art form.
            </p>
          </div>
          <div className="pt-2">
            <Link
              to="/collections"
              className="inline-flex items-center gap-3 text-xs uppercase tracking-[0.25em] font-semibold text-stone-900 border-b border-stone-900 pb-1 hover:opacity-70 transition-opacity focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-stone-900"
            >
              <span>Explore Collections</span>
              <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>

        <div className="md:col-span-7 flex justify-center items-center w-full">
          <div className="relative w-full max-w-xl aspect-square flex items-center justify-center">
            <img
              src={platesImage}
              alt="Stack of handcrafted Klei Works ceramic plates in matte earthy glazes"
              loading="lazy"
              className="w-full h-full object-contain mix-blend-multiply opacity-95 selection:bg-transparent"
            />
          </div>
        </div>
      </div>

      <div aria-hidden="true" className="w-full absolute bottom-0 left-0 z-30 transform translate-y-[99%] pointer-events-none">
        <svg
          viewBox="0 0 1440 160"
          preserveAspectRatio="none"
          className="w-full block text-[#dbdeda] rotate-180 h-[80px] sm:h-[110px] md:h-[140px]"
        >
          <path d="M0,135 C400,155 900,170 1440,45 L1440,160 L0,160 Z" fill="currentColor" />
        </svg>
      </div>
    </section>
  );
};

export default Collections;
