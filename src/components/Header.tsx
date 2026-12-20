import { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { LogoMark } from './Logo';

const navLinks = [
  { to: '/collections', label: 'Collections' },
  { to: '/artists', label: 'Artists & Designers' },
  { to: '/philosophy', label: 'Philosophy' },
];

const Header = () => {
  const { pathname } = useLocation();
  const isHome = pathname === '/';
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!mobileOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileOpen]);

  const useTransparentOverlay = isHome && !isScrolled && !mobileOpen;

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ease-in-out ${
        isHome && isScrolled && !mobileOpen
          ? 'h-24 sm:h-28 md:h-36 text-stone-900'
          : useTransparentOverlay
            ? 'h-16 sm:h-20 md:h-24 text-white bg-gradient-to-b from-black/55 to-transparent'
            : 'h-16 md:h-20 text-stone-900 bg-[#faf9f7]/95 backdrop-blur-md border-b border-stone-200/70'
      }`}
    >
      {isHome && !mobileOpen && (
        <div
          aria-hidden="true"
          className={`absolute inset-0 w-full h-full transition-all duration-500 ease-in-out pointer-events-none z-0 ${
            isScrolled ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-6'
          }`}
        >
          <div className="absolute inset-0 bg-[#f2ede4] h-[68%] shadow-sm" />
          <svg
            viewBox="0 0 1440 120"
            preserveAspectRatio="none"
            className="absolute left-0 w-full block text-[#f2ede4] h-[30px] sm:h-[40px] md:h-[55px]"
            style={{ top: '67%' }}
          >
            <path d="M0,0 L1440,0 L1440,20 C1050,140 450,15 0,55 Z" fill="currentColor" />
          </svg>
        </div>
      )}

      <div
        className={`relative z-10 max-w-7xl mx-auto px-4 sm:px-8 md:px-16 flex items-center justify-between transition-all duration-300 ${
          isHome && !mobileOpen ? 'pt-3 sm:pt-5 md:pt-7 pb-2' : 'h-full'
        }`}
      >
        <Link
          to="/"
          aria-label="Klei Works — Home"
          className="flex items-center gap-2.5 sm:gap-3 shrink-0 opacity-95 hover:opacity-75 transition-opacity focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-current rounded-sm"
        >
          <LogoMark size={32} className="shrink-0 sm:w-[34px] sm:h-[34px]" />
          <span className="font-sans text-[11px] tracking-[0.24em] sm:tracking-[0.28em] uppercase font-medium whitespace-nowrap">
            Klei Works
          </span>
        </Link>

        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-8 lg:gap-12 font-sans text-[11px] tracking-[0.28em] uppercase font-medium"
        >
          {navLinks.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `whitespace-nowrap transition-opacity duration-300 pb-0.5 border-b focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-current ${
                  isActive ? 'border-current opacity-100' : 'border-transparent hover:opacity-65'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="hidden md:flex items-center font-sans text-[11px] tracking-[0.28em] uppercase font-medium">
          <NavLink
            to="/contact"
            className={({ isActive }) =>
              `whitespace-nowrap transition-opacity duration-300 pb-0.5 border-b focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-current ${
                isActive ? 'border-current opacity-100' : 'border-transparent hover:opacity-65'
              }`
            }
          >
            Contact
          </NavLink>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-navigation-drawer"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="md:hidden w-11 h-11 -mr-1.5 flex flex-col items-center justify-center gap-1.5 shrink-0 rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current"
        >
          <span
            className={`w-6 h-[1.5px] bg-current transition-transform duration-300 ${
              mobileOpen ? 'translate-y-[4.5px] rotate-45' : ''
            }`}
          />
          <span
            className={`w-6 h-[1.5px] bg-current transition-opacity duration-200 ${
              mobileOpen ? 'opacity-0' : ''
            }`}
          />
          <span
            className={`w-6 h-[1.5px] bg-current transition-transform duration-300 ${
              mobileOpen ? '-translate-y-[7.5px] -rotate-45' : ''
            }`}
          />
        </button>
      </div>

      {mobileOpen && (
        <>
          <div
            aria-hidden="true"
            onClick={() => setMobileOpen(false)}
            className="md:hidden fixed inset-0 top-16 bg-stone-950/35 backdrop-blur-[2px] z-30"
          />
          <div
            id="mobile-navigation-drawer"
            className="md:hidden fixed inset-x-0 top-16 max-h-[calc(100vh-4rem)] overflow-y-auto bg-[#faf9f7] text-stone-900 border-b border-stone-200 shadow-lg z-40 px-6 py-6"
          >
            <nav aria-label="Mobile navigation" className="flex flex-col gap-3">
              <NavLink
                to="/"
                end
                className={({ isActive }) =>
                  `text-xs uppercase tracking-[0.26em] py-3 border-b border-stone-200/70 ${
                    isActive ? 'font-semibold text-stone-900' : 'text-stone-700'
                  }`
                }
              >
                Home
              </NavLink>
              {navLinks.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  className={({ isActive }) =>
                    `text-xs uppercase tracking-[0.26em] py-3 border-b border-stone-200/70 ${
                      isActive ? 'font-semibold text-stone-900' : 'text-stone-700'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              ))}
              <NavLink
                to="/contact"
                className={({ isActive }) =>
                  `text-xs uppercase tracking-[0.26em] py-3 ${
                    isActive ? 'font-semibold text-stone-900' : 'text-stone-700'
                  }`
                }
              >
                Contact & Commissions
              </NavLink>
            </nav>
          </div>
        </>
      )}
    </header>
  );
};

export default Header;
